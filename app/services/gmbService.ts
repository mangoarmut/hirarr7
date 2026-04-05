export interface GMBEnv {
  GMB_ACCOUNT_ID: string;
  GMB_LOCATION_ID: string;
  GMB_ACCESS_TOKEN: string; // Not: Gerçek senaryoda OAuth2 refresh token mekanizması kurulmalıdır
}

export interface LocalPost {
  summary: string;
  callToAction?: {
    actionType: 'LEARN_MORE' | 'CALL' | 'ORDER';
    url?: string;
  };
  media?: {
    mediaFormat: 'PHOTO';
    sourceUrl: string;
  }[];
}

export class GMBService {
  private accountId: string;
  private locationId: string;
  private accessToken: string;
  
  // Google Business Profile API Base URLs
  private myBusinessBaseUrl = 'https://mybusiness.googleapis.com/v4';
  private businessInformationUrl = 'https://mybusinessbusinessinformation.googleapis.com/v1';

  constructor(env: GMBEnv) {
    this.accountId = env.GMB_ACCOUNT_ID;
    this.locationId = env.GMB_LOCATION_ID;
    this.accessToken = env.GMB_ACCESS_TOKEN;
  }

  /**
   * Ortak API İstek Fonksiyonu
   */
  private async fetchAPI(url: string, options: RequestInit = {}) {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.text();
      console.error(`GMB API Hatası (${url}):`, error);
      throw new Error(`GMB API Error: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * 1. Yorumları Getir (Dashboard'da listelemek için)
   */
  async getReviews() {
    const url = `${this.myBusinessBaseUrl}/accounts/${this.accountId}/locations/${this.locationId}/reviews`;
    return this.fetchAPI(url);
  }

  /**
   * 2. Yoruma Cevap Ver (Dashboard üzerinden)
   */
  async replyToReview(reviewId: string, replyText: string) {
    const url = `${this.myBusinessBaseUrl}/accounts/${this.accountId}/locations/${this.locationId}/reviews/${reviewId}/reply`;
    return this.fetchAPI(url, {
      method: 'PUT',
      body: JSON.stringify({ comment: replyText }),
    });
  }

  /**
   * 3. Medya Yükle (R2'ye yüklenen resmi GMB Photos'a gönderir)
   */
  async uploadPhoto(sourceUrl: string, category: 'PRODUCT' | 'EXTERIOR' | 'INTERIOR' = 'PRODUCT') {
    const url = `${this.myBusinessBaseUrl}/accounts/${this.accountId}/locations/${this.locationId}/media`;
    return this.fetchAPI(url, {
      method: 'POST',
      body: JSON.stringify({
        mediaFormat: 'PHOTO',
        locationAssociation: { category },
        sourceUrl: sourceUrl, // R2 public URL'si buraya gelecek
      }),
    });
  }

  /**
   * 4. Yayın (Local Post) Oluştur (Kampanya ve Teklifler için)
   */
  async createLocalPost(post: LocalPost) {
    const url = `${this.myBusinessBaseUrl}/accounts/${this.accountId}/locations/${this.locationId}/localPosts`;
    return this.fetchAPI(url, {
      method: 'POST',
      body: JSON.stringify({
        languageCode: 'tr',
        summary: post.summary,
        callToAction: post.callToAction,
        media: post.media,
      }),
    });
  }

  /**
   * 5. Çalışma Saatlerini Getir (Footer için dinamik KV cache ile kullanılacak)
   */
  async getBusinessHours() {
    const url = `${this.businessInformationUrl}/locations/${this.locationId}`;
    const data = await this.fetchAPI(`${url}?readMask=regularHours`);
    return data.regularHours;
  }
}
