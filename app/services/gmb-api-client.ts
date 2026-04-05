export interface CloudflareEnv {
  DB: any; // D1Database
  KV: any; // KVNamespace
  R2: any; // R2Bucket
  GMB_ACCOUNT_ID: string;
  GMB_LOCATION_ID: string;
  GMB_CLIENT_ID: string;
  GMB_CLIENT_SECRET: string;
}

export class GMBApiClient {
  private env: CloudflareEnv;
  private accountId: string;
  private locationId: string;
  private baseUrl = 'https://mybusiness.googleapis.com/v4';
  private businessInfoUrl = 'https://mybusinessbusinessinformation.googleapis.com/v1';

  constructor(env: CloudflareEnv) {
    this.env = env;
    this.accountId = env.GMB_ACCOUNT_ID;
    this.locationId = env.GMB_LOCATION_ID;
  }

  // ==========================================
  // 1. OAuth2 Flow & KV Token Management
  // ==========================================
  private async getAccessToken(): Promise<string> {
    let token = await this.env.KV.get('gmb_access_token');
    if (!token) {
      token = await this.refreshAccessToken();
    }
    return token;
  }

  private async refreshAccessToken(): Promise<string> {
    const refreshToken = await this.env.KV.get('gmb_refresh_token');
    if (!refreshToken) throw new Error('No refresh token found in KV');

    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: this.env.GMB_CLIENT_ID,
        client_secret: this.env.GMB_CLIENT_SECRET,
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
      }),
    });

    if (!response.ok) throw new Error('Failed to refresh GMB token');

    const data = await response.json() as any;
    
    // KV'ye yeni token'ı kaydet (Süresi dolmadan 5 dk önce expire olacak şekilde)
    await this.env.KV.put('gmb_access_token', data.access_token, { 
      expirationTtl: data.expires_in - 300 
    });

    return data.access_token;
  }

  private async fetchAPI(url: string, options: RequestInit = {}) {
    const token = await this.getAccessToken();
    const response = await fetch(url, {
      ...options,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (response.status === 401) {
      // Token expired, refresh and retry
      await this.refreshAccessToken();
      return this.fetchAPI(url, options); // Retry once
    }

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`GMB API Error (${response.status}): ${errorText}`);
    }

    return response.json();
  }

  // ==========================================
  // 2. Reviews Sync (Yorum Senkronizasyonu)
  // ==========================================
  async syncReviews() {
    const url = `${this.baseUrl}/accounts/${this.accountId}/locations/${this.locationId}/reviews`;
    const data = await this.fetchAPI(url) as any;
    
    if (!data.reviews) return;

    // D1 veritabanına kaydet/güncelle
    const stmt = this.env.DB.prepare(`
      INSERT INTO reviews_cache (review_id, reviewer_name, reviewer_profile_photo, star_rating, comment, create_time, update_time, reply_comment, reply_time)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(review_id) DO UPDATE SET
        star_rating=excluded.star_rating,
        comment=excluded.comment,
        update_time=excluded.update_time,
        reply_comment=excluded.reply_comment,
        reply_time=excluded.reply_time
    `);

    const batch = data.reviews.map((r: any) => stmt.bind(
      r.reviewId,
      r.reviewer?.displayName || 'Anonim',
      r.reviewer?.profilePhotoUrl || '',
      r.starRating,
      r.comment || '',
      r.createTime,
      r.updateTime,
      r.reviewReply?.comment || null,
      r.reviewReply?.updateTime || null
    ));

    await this.env.DB.batch(batch);
    return data.reviews;
  }

  async replyToReview(reviewId: string, replyText: string) {
    const url = `${this.baseUrl}/accounts/${this.accountId}/locations/${this.locationId}/reviews/${reviewId}/reply`;
    const response = await this.fetchAPI(url, {
      method: 'PUT',
      body: JSON.stringify({ comment: replyText }),
    });

    // Cache'i güncelle
    await this.env.DB.prepare(
      `UPDATE reviews_cache SET reply_comment = ?, reply_time = CURRENT_TIMESTAMP WHERE review_id = ?`
    ).bind(replyText, reviewId).run();

    return response;
  }

  // ==========================================
  // 3. Media Bridge (Fotoğraf Yükleme)
  // ==========================================
  async uploadMedia(sourceUrl: string, category: 'PRODUCT' | 'EXTERIOR' | 'INTERIOR' = 'PRODUCT') {
    const url = `${this.baseUrl}/accounts/${this.accountId}/locations/${this.locationId}/media`;
    return this.fetchAPI(url, {
      method: 'POST',
      body: JSON.stringify({
        mediaFormat: 'PHOTO',
        locationAssociation: { category },
        sourceUrl: sourceUrl, // R2 public URL
      }),
    });
  }

  // ==========================================
  // 4. Post/Campaign Sync (Yayın Oluşturma)
  // ==========================================
  async createLocalPost(summary: string, actionUrl?: string, mediaUrl?: string, offerDetails?: any) {
    const url = `${this.baseUrl}/accounts/${this.accountId}/locations/${this.locationId}/localPosts`;
    
    const payload: any = {
      languageCode: 'tr',
      summary: summary,
      callToAction: actionUrl ? {
        actionType: 'LEARN_MORE',
        url: actionUrl
      } : undefined,
      media: mediaUrl ? [{
        mediaFormat: 'PHOTO',
        sourceUrl: mediaUrl
      }] : undefined,
    };

    if (offerDetails) {
      payload.topicType = 'OFFER';
      payload.offer = offerDetails;
    } else {
      payload.topicType = 'STANDARD';
    }

    const response = await this.fetchAPI(url, {
      method: 'POST',
      body: JSON.stringify(payload),
    }) as any;

    // D1'e logla
    await this.env.DB.prepare(
      `INSERT INTO gmb_posts (id, post_name, summary, post_type) VALUES (?, ?, ?, ?)`
    ).bind(crypto.randomUUID(), response.name, summary, payload.topicType).run();

    return response;
  }

  // ==========================================
  // 5. Business Hours (Çalışma Saatleri)
  // ==========================================
  async getBusinessHours() {
    // Önce KV'den cache'i kontrol et
    const cachedHours = await this.env.KV.get('gmb_business_hours', 'json');
    if (cachedHours) return cachedHours;

    const url = `${this.businessInfoUrl}/locations/${this.locationId}?readMask=regularHours`;
    const data = await this.fetchAPI(url) as any;
    
    // KV'ye kaydet (Örn: 24 saat cache)
    if (data.regularHours) {
      await this.env.KV.put('gmb_business_hours', JSON.stringify(data.regularHours), { expirationTtl: 86400 });
    }
    
    return data.regularHours;
  }
}
