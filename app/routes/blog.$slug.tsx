import React from 'react';
import { Link, useLoaderData } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Home, ChevronRight, Tag, Calendar, Phone, Facebook, Twitter, MessageCircle, Link as LinkIcon } from 'lucide-react';
import { db } from '../services/db.server';

export async function loader({ params }: { params: { slug: string } }) {
  const { slug } = params;

  // Fetch current post
  const post = db.prepare(`
    SELECT id, slug, title, excerpt, content, type, cover_image, images, published_at
    FROM posts
    WHERE slug = ?
  `).get(slug) as any;

  if (!post) {
    throw new Response("Not Found", { status: 404 });
  }

  // Fetch recent posts (excluding current)
  const recentPosts = db.prepare(`
    SELECT id, slug, title, cover_image, published_at
    FROM posts
    WHERE slug != ?
    ORDER BY published_at DESC
    LIMIT 5
  `).all(slug) as any[];

  // Format data
  let parsedImages = [];
  try {
    parsedImages = JSON.parse(post.images || '[]');
  } catch (e) {}

  const formattedPost = {
    title: post.title,
    category: post.type === 'update' ? 'Güncelleme' : post.type === 'offer' ? 'Kampanya' : post.type === 'event' ? 'Etkinlik' : post.type,
    date: new Date(post.published_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
    images: parsedImages.length > 0 ? parsedImages : (post.cover_image ? [post.cover_image] : []),
    content: post.content || post.excerpt
  };

  const formattedRecent = recentPosts.map(rp => {
    return {
      id: rp.id,
      slug: rp.slug,
      title: rp.title,
      date: new Date(rp.published_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }),
      image: rp.cover_image || 'https://picsum.photos/seed/placeholder/100/100'
    };
  });

  return { post: formattedPost, recentPosts: formattedRecent };
}

export default function BlogDetail() {
  const { post, recentPosts } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-brand-blue transition-colors flex items-center gap-1">
            <Home size={14} />
          </Link>
          <ChevronRight size={14} />
          <Link to="/blog" className="hover:text-brand-blue transition-colors">Blog</Link>
          <ChevronRight size={14} />
          <span className="text-slate-900 font-medium">{post.category}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Content */}
          <motion.article 
            className="lg:col-span-8 bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Image Gallery */}
            {post.images && post.images.length > 0 && (
              <div className="w-full">
                {post.images.length === 1 ? (
                  <div className="w-full aspect-[2/1] overflow-hidden">
                    <img 
                      src={post.images[0]} 
                      alt={post.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-1 bg-slate-100">
                    <div className="md:col-span-2 w-full aspect-[2/1] overflow-hidden">
                      <img 
                        src={post.images[0]} 
                        alt={post.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {post.images.slice(1).map((img: string, idx: number) => (
                      <div key={idx} className="w-full aspect-[16/9] overflow-hidden">
                        <img 
                          src={img} 
                          alt={`${post.title} - Fotoğraf ${idx + 2}`} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-4 text-sm font-medium text-slate-500 mb-6">
                <span className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full text-slate-700">
                  <Tag size={14} /> {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} /> {post.date}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
                {post.title}
              </h1>

              <div className="prose prose-slate max-w-none mb-12">
                <div 
                  className="text-slate-600 text-lg leading-relaxed whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </div>

              <div className="flex justify-center mb-16">
                <button className="bg-brand-dark hover:bg-slate-800 text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-105">
                  <Phone size={18} />
                  Hemen Ara
                </button>
              </div>

              {/* Share Section */}
              <div className="border-t border-slate-100 pt-8 text-center">
                <h3 className="text-sm font-bold text-slate-900 mb-4">Bu Yazıyı Paylaş</h3>
                <div className="flex justify-center gap-3">
                  <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors">
                    <Facebook size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-slate-800 transition-colors">
                    <Twitter size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition-colors">
                    <MessageCircle size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition-colors">
                    <LinkIcon size={18} />
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              <div className="mt-16">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Okuyucu Yorumları</h3>
                <p className="text-sm text-slate-500 mb-8">Henüz onaylı yorum yok. İlk yorumu siz bırakın.</p>
                
                <p className="text-sm text-slate-600 mb-6">Bu yazı için henüz yorum görünmüyor.</p>

                <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 flex items-start gap-3">
                  <div className="text-brand-blue mt-0.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-blue-900 mb-1">Giriş gerekli</h4>
                    <p className="text-sm text-blue-800">
                      Blog yorumuna katılmak için lütfen <Link to="/" className="underline font-medium hover:text-brand-blue">giriş yapın</Link>.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <button className="px-6 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors flex items-center gap-2">
                    Sonraki Yazı <ChevronRight size={16} />
                  </button>
                </div>
              </div>

            </div>
          </motion.article>

          {/* Sidebar */}
          <motion.aside 
            className="lg:col-span-4 space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Son Gönderiler</h3>
              
              <div className="space-y-6">
                {recentPosts.map((recentPost: any) => (
                  <Link key={recentPost.id} to={`/blog/${recentPost.slug}`} className="flex items-center gap-4 group">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img 
                        src={recentPost.image} 
                        alt={recentPost.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-brand-blue transition-colors line-clamp-2 mb-1">
                        {recentPost.title}
                      </h4>
                      <span className="text-xs text-slate-500">{recentPost.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.aside>

        </div>
      </main>

      <Footer />
    </div>
  );
}
