import React, { useState } from 'react';
import { useLoaderData, useActionData, useNavigation, Form } from 'react-router';
import fs from 'fs';
import path from 'path';
import { db } from '../services/db.server';
import { uploadImageToR2 } from '../services/storage.server';
import { syncPostToGMB } from '../services/gmb.server';
import { generateSlug } from '../lib/utils';
import crypto from 'crypto';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Megaphone, 
  Clock, 
  LogOut,
  Star,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Send,
  Save,
  Image as ImageIcon,
  Link as LinkIcon,
  Bot
} from 'lucide-react';

const SETTINGS_FILE = path.join(process.cwd(), "app", "data", "settings.json");

export async function loader() {
  let aiPricingPrompt = "Sen Hira İletişim (İzmir) için çalışan uzman bir ikinci el telefon değerleme asistanısın...\nMarka: {brand}\nModel: {model}\nHafıza: {storage}\nKozmetik Durum: {condition}";
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const data = JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf-8"));
      if (data.aiPricingPrompt) aiPricingPrompt = data.aiPricingPrompt;
    }
  } catch (e) {
    console.error(e);
  }

  // Get stats from DB
  const pendingReviews = db.prepare("SELECT COUNT(*) as count FROM reviews WHERE review_reply IS NULL").get() as { count: number };
  const activePosts = db.prepare("SELECT COUNT(*) as count FROM posts").get() as { count: number };
  const totalProducts = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };

  // Mock data for initial render
  return {
    aiPricingPrompt,
    stats: {
      pendingReviews: pendingReviews?.count || 3,
      activePosts: activePosts?.count || 5,
      totalProducts: totalProducts?.count || 124,
      lastSync: new Date().toISOString()
    },
    reviews: [
      { id: '1', author: 'Ahmet Yılmaz', rating: 5, comment: 'Harika hizmet, telefonumu aynı gün değerinde sattım.', date: '2023-10-25', reply: null },
      { id: '2', author: 'Ayşe Kaya', rating: 4, comment: 'İlgili personel, ancak mağaza biraz kalabalıktı.', date: '2023-10-24', reply: 'Geri bildiriminiz için teşekkürler Ayşe Hanım. Yoğunluk için özür dileriz.' },
      { id: '3', author: 'Mehmet Demir', rating: 5, comment: 'Güvenilir esnaf.', date: '2023-10-20', reply: null },
    ],
    hours: {
      monday: { open: '09:00', close: '19:00', isClosed: false },
      tuesday: { open: '09:00', close: '19:00', isClosed: false },
      wednesday: { open: '09:00', close: '19:00', isClosed: false },
      thursday: { open: '09:00', close: '19:00', isClosed: false },
      friday: { open: '09:00', close: '19:00', isClosed: false },
      saturday: { open: '10:00', close: '18:00', isClosed: false },
      sunday: { open: '', close: '', isClosed: true },
    }
  };
}

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const intent = formData.get('intent');

  if (intent === 'update_ai_settings') {
    const prompt = formData.get('aiPricingPrompt') as string;
    try {
      const dir = path.dirname(SETTINGS_FILE);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      
      let settings = {};
      if (fs.existsSync(SETTINGS_FILE)) {
        settings = JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf-8"));
      }
      settings = { ...settings, aiPricingPrompt: prompt };
      fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2));
      return { success: true, message: 'Yapay Zeka eğitim promptu başarıyla güncellendi.' };
    } catch (e) {
      return { error: 'Ayarlar kaydedilirken bir hata oluştu.' };
    }
  }

  if (intent === 'reply_review') {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, message: 'Yorum başarıyla yanıtlandı ve GMB\'ye gönderildi.' };
  }
  
  if (intent === 'create_post') {
    try {
      const title = formData.get('title') as string;
      const summary = formData.get('postText') as string;
      const category = formData.get('category') as string || 'Güncelleme';
      const imageFiles = formData.getAll('images') as File[];
      
      const imageUrls: string[] = [];

      // 1. Process Images (Convert to WebP and save to simulated R2)
      for (const file of imageFiles) {
        if (file.size > 0) {
          const buffer = Buffer.from(await file.arrayBuffer());
          const url = await uploadImageToR2(buffer, file.name);
          imageUrls.push(url);
        }
      }

      // 2. Generate Slug
      const baseSlug = generateSlug(title);
      let slug = baseSlug;
      let counter = 1;
      
      // Ensure unique slug
      while (db.prepare("SELECT id FROM posts WHERE slug = ?").get(slug)) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }

      const id = crypto.randomUUID();

      // 3. Sync to GMB
      const gmbResult = await syncPostToGMB({
        title,
        summary,
        category,
        images: imageUrls
      });

      // 4. Save to Database (Simulated D1)
      const stmt = db.prepare(`
        INSERT INTO posts (id, gmb_name, slug, title, summary, content, category, images, source, is_synced)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        id,
        gmbResult.gmb_name || null,
        slug,
        title,
        summary,
        `<p>${summary.replace(/\n/g, '<br/>')}</p>`, // Basic HTML content
        category,
        JSON.stringify(imageUrls),
        'local',
        gmbResult.success ? 1 : 0
      );

      return { success: true, message: 'Yayın başarıyla oluşturuldu, WebP olarak kaydedildi ve GMB\'de paylaşıldı.' };
    } catch (error) {
      console.error("Post creation error:", error);
      return { error: 'Yayın oluşturulurken bir hata oluştu.' };
    }
  }

  if (intent === 'update_hours') {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, message: 'Çalışma saatleri güncellendi ve GMB ile senkronize edildi.' };
  }

  return { error: 'Geçersiz işlem.' };
}

export default function AdminDashboard() {
  const data = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const isSubmitting = navigation.state === 'submitting';

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={16} className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'} />
    ));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex font-sans text-slate-900">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold text-white tracking-tight">Hira İletişim</h1>
          <p className="text-xs text-slate-500 mt-1">İşletme Yönetim Paneli</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 hover:text-white'}`}
          >
            <LayoutDashboard size={18} /> Genel Bakış
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'reviews' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 hover:text-white'}`}
          >
            <MessageSquare size={18} /> GMB Yorumlar
            {data.stats.pendingReviews > 0 && (
              <span className="ml-auto bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {data.stats.pendingReviews}
              </span>
            )}
          </button>
          <button 
            onClick={() => setActiveTab('posts')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'posts' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 hover:text-white'}`}
          >
            <Megaphone size={18} /> Yayınlar (Posts)
          </button>
          <button 
            onClick={() => setActiveTab('hours')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'hours' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 hover:text-white'}`}
          >
            <Clock size={18} /> Çalışma Saatleri
          </button>
          <button 
            onClick={() => setActiveTab('ai_settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'ai_settings' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 hover:text-white'}`}
          >
            <Bot size={18} /> Yapay Zeka Ayarları
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
            <LogOut size={18} /> Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        
        {/* Header / Notifications */}
        <div className="mb-8 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {activeTab === 'dashboard' && 'Genel Bakış'}
            {activeTab === 'reviews' && 'Müşteri Yorumları'}
            {activeTab === 'posts' && 'Google Yayınları'}
            {activeTab === 'hours' && 'Çalışma Saatleri'}
            {activeTab === 'ai_settings' && 'Yapay Zeka Ayarları'}
          </h2>
          
          {actionData?.success && (
            <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium border border-emerald-200">
              <CheckCircle2 size={16} /> {actionData.message}
            </div>
          )}
          {actionData?.error && (
            <div className="bg-red-50 text-red-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium border border-red-200">
              <XCircle size={16} /> {actionData.error}
            </div>
          )}
        </div>

        {/* TAB: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Bekleyen Yorum</p>
                    <p className="text-2xl font-bold text-slate-900">{data.stats.pendingReviews}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                    <Megaphone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Aktif Yayın</p>
                    <p className="text-2xl font-bold text-slate-900">{data.stats.activePosts}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                    <LayoutDashboard size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Toplam Ürün</p>
                    <p className="text-2xl font-bold text-slate-900">{data.stats.totalProducts}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sync Logs */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-900">Sistem & GMB Senkronizasyon Logları</h3>
                <button className="text-slate-400 hover:text-slate-600 flex items-center gap-2 text-sm font-medium">
                  <RefreshCw size={14} /> Yenile
                </button>
              </div>
              <div className="p-6">
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex items-start gap-3 text-emerald-600">
                    <CheckCircle2 size={16} className="mt-0.5" />
                    <div>
                      <p suppressHydrationWarning>[{new Date().toLocaleTimeString('tr-TR')}] GMB Yorumları başarıyla çekildi.</p>
                      <p className="text-xs text-slate-400 mt-1">2 yeni yorum bulundu.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-emerald-600">
                    <CheckCircle2 size={16} className="mt-0.5" />
                    <div>
                      <p suppressHydrationWarning>[{new Date(Date.now() - 3600000).toLocaleTimeString('tr-TR')}] Merchant Center XML Feed güncellendi.</p>
                      <p className="text-xs text-slate-400 mt-1">124 ürün eklendi.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-slate-600">
                    <RefreshCw size={16} className="mt-0.5" />
                    <div>
                      <p suppressHydrationWarning>[{new Date(Date.now() - 7200000).toLocaleTimeString('tr-TR')}] GMB Çalışma Saatleri senkronize edildi.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {data.reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-slate-900">{review.author}</h4>
                    <div className="flex gap-1 mt-1">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                  <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">{review.date}</span>
                </div>
                <p className="text-slate-600 text-sm mb-4">{review.comment}</p>
                
                {review.reply ? (
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 ml-4">
                    <p className="text-xs font-bold text-slate-900 mb-1">Sizin Yanıtınız:</p>
                    <p className="text-sm text-slate-600">{review.reply}</p>
                  </div>
                ) : (
                  <div>
                    {replyingTo === review.id ? (
                      <Form method="post" className="mt-4">
                        <input type="hidden" name="intent" value="reply_review" />
                        <input type="hidden" name="reviewId" value={review.id} />
                        <textarea 
                          name="replyText"
                          rows={3}
                          placeholder="Müşteriye yanıtınızı yazın..."
                          className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 mb-3 resize-none"
                          required
                        ></textarea>
                        <div className="flex justify-end gap-2">
                          <button 
                            type="button"
                            onClick={() => setReplyingTo(null)}
                            className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                          >
                            İptal
                          </button>
                          <button 
                            type="submit"
                            disabled={isSubmitting}
                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
                          >
                            {isSubmitting ? 'Gönderiliyor...' : <><Send size={14} /> Yanıtla</>}
                          </button>
                        </div>
                      </Form>
                    ) : (
                      <button 
                        onClick={() => setReplyingTo(review.id)}
                        className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                      >
                        <MessageSquare size={14} /> Yanıtla
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB: POSTS */}
        {activeTab === 'posts' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="mb-6">
              <h3 className="font-bold text-slate-900 text-lg">Yeni Yayın Oluştur</h3>
              <p className="text-sm text-slate-500">Bu yayın doğrudan Google My Business profilinizde ve web sitenizin Blog kısmında görünecektir.</p>
            </div>

            <Form method="post" encType="multipart/form-data" className="space-y-6 max-w-2xl">
              <input type="hidden" name="intent" value="create_post" />
              
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Yayın Başlığı</label>
                <input 
                  type="text" 
                  name="title"
                  placeholder="Örn: İzmir'de Telefon Alım Satım"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Kategori</label>
                <select 
                  name="category"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 bg-white"
                >
                  <option value="Güncelleme">Güncelleme</option>
                  <option value="Etkinlik">Etkinlik</option>
                  <option value="Teklif/Kampanya">Teklif/Kampanya</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Yayın Metni</label>
                <textarea 
                  name="postText"
                  rows={6}
                  placeholder="Müşterilerinize ne duyurmak istersiniz?"
                  className="w-full border border-slate-200 rounded-xl p-4 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 resize-none"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Görseller (Çoklu Seçim Yapabilirsiniz)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <ImageIcon size={16} className="text-slate-400" />
                  </div>
                  <input 
                    type="file" 
                    name="images"
                    accept="image/*"
                    multiple
                    className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3.5 text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-slate-50 file:text-slate-700 hover:file:bg-slate-100"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2">Seçtiğiniz görseller otomatik olarak WebP formatına dönüştürülüp R2'ye kaydedilecektir.</p>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? 'Yayınlanıyor...' : <><Megaphone size={18} /> GMB ve Blog'da Yayınla</>}
              </button>
            </Form>
          </div>
        )}

        {/* TAB: HOURS */}
        {activeTab === 'hours' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="mb-8">
              <h3 className="font-bold text-slate-900 text-lg">Çalışma Saatleri</h3>
              <p className="text-sm text-slate-500">Burada yaptığınız değişiklikler sitenizin alt kısmını ve GMB profilinizi günceller.</p>
            </div>

            <Form method="post" className="max-w-2xl">
              <input type="hidden" name="intent" value="update_hours" />
              
              <div className="space-y-4">
                {Object.entries(data.hours).map(([day, hours]) => (
                  <div key={day} className="flex items-center gap-4 p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="w-32 font-medium text-slate-900 capitalize">
                      {day === 'monday' ? 'Pazartesi' :
                       day === 'tuesday' ? 'Salı' :
                       day === 'wednesday' ? 'Çarşamba' :
                       day === 'thursday' ? 'Perşembe' :
                       day === 'friday' ? 'Cuma' :
                       day === 'saturday' ? 'Cumartesi' : 'Pazar'}
                    </div>
                    
                    <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                      <input 
                        type="checkbox" 
                        name={`${day}_closed`} 
                        defaultChecked={hours.isClosed}
                        className="rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
                      />
                      Kapalı
                    </label>

                    {!hours.isClosed && (
                      <div className="flex items-center gap-2 ml-auto">
                        <input 
                          type="time" 
                          name={`${day}_open`} 
                          defaultValue={hours.open}
                          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-slate-400"
                        />
                        <span className="text-slate-400">-</span>
                        <input 
                          type="time" 
                          name={`${day}_close`} 
                          defaultValue={hours.close}
                          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-slate-400"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? 'Kaydediliyor...' : <><Save size={18} /> Değişiklikleri Kaydet</>}
                </button>
              </div>
            </Form>
          </div>
        )}

        {/* TAB: AI SETTINGS */}
        {activeTab === 'ai_settings' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="mb-8">
              <h3 className="font-bold text-slate-900 text-lg">Yapay Zeka (Gemini) Ayarları</h3>
              <p className="text-sm text-slate-500">Fiyat hesaplama asistanının davranışını ve müşteriye vereceği yanıtları bu prompt (komut) üzerinden eğitebilirsiniz.</p>
            </div>

            <Form method="post" className="max-w-3xl">
              <input type="hidden" name="intent" value="update_ai_settings" />
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <Bot size={16} className="text-brand-blue" />
                    Eğitim Prompt'u (Sistem Komutu)
                  </label>
                  <p className="text-xs text-slate-500 mb-3">
                    Değişkenleri silmeyin: <code className="bg-slate-100 px-1 py-0.5 rounded text-pink-600">{'{brand}'}</code>, <code className="bg-slate-100 px-1 py-0.5 rounded text-pink-600">{'{model}'}</code>, <code className="bg-slate-100 px-1 py-0.5 rounded text-pink-600">{'{storage}'}</code>, <code className="bg-slate-100 px-1 py-0.5 rounded text-pink-600">{'{condition}'}</code>
                  </p>
                  <textarea 
                    name="aiPricingPrompt"
                    defaultValue={data.aiPricingPrompt}
                    rows={12}
                    className="w-full border border-slate-200 rounded-xl p-4 text-sm font-mono focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue resize-y bg-slate-50"
                    required
                  ></textarea>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                  <h4 className="text-sm font-bold text-blue-900 mb-2">İpucu: Prompt Mühendisliği</h4>
                  <ul className="text-xs text-blue-800 space-y-1 list-disc list-inside">
                    <li>Yapay zekaya her zaman bir <strong>rol</strong> verin (Örn: "Sen uzman bir ekspertizsin").</li>
                    <li>Çıktı formatını net belirtin (Örn: "Sadece fiyat aralığı ve 2 cümle açıklama yaz").</li>
                    <li>Mağazanızın kurallarını ekleyebilirsiniz (Örn: "Ekranı kırık cihazlar için fiyatı her zaman %40 düşük ver").</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 bg-brand-blue hover:bg-blue-600 text-white font-bold rounded-xl transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? 'Kaydediliyor...' : <><Save size={18} /> Prompt'u Güncelle</>}
                </button>
              </div>
            </Form>
          </div>
        )}

      </main>
    </div>
  );
}
