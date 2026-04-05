import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Home, ChevronRight, Tag, Calendar, ArrowRight } from 'lucide-react';
import { db } from '../services/db.server';

export async function loader() {
  // Fetch posts from SQLite (Simulating D1)
  const posts = db.prepare(`
    SELECT id, slug, title, excerpt, type, cover_image, published_at
    FROM posts
    ORDER BY published_at DESC
  `).all() as any[];

  // Format data for the frontend
  const formattedPosts = posts.map(post => {
    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.type === 'update' ? 'Güncelleme' : post.type === 'offer' ? 'Kampanya' : post.type === 'event' ? 'Etkinlik' : post.type,
      date: new Date(post.published_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
      image: post.cover_image || 'https://picsum.photos/seed/placeholder/400/300'
    };
  });

  return { posts: formattedPosts };
}

export default function BlogIndex() {
  const { posts } = useLoaderData<typeof loader>();
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const CATEGORIES = ['Tümü', ...Array.from(new Set(posts.map((p: any) => p.category)))];

  const filteredPosts = activeCategory === 'Tümü' 
    ? posts 
    : posts.filter((post: any) => post.category === activeCategory);

  const featuredPost = filteredPosts.length > 0 ? filteredPosts[0] : null;
  const gridPosts = filteredPosts.length > 0 ? filteredPosts.slice(1) : [];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      {/* Page Header */}
      <div className="bg-brand-dark pt-40 pb-20 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Hira İletişim Blog
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-300 text-lg max-w-2xl mx-auto"
        >
          Sektörden Haberler, Teknik İpuçları, Teklifler ve Kampanyalar.
        </motion.p>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-brand-blue transition-colors flex items-center gap-1">
            <Home size={14} />
          </Link>
          <ChevronRight size={14} />
          <span className="text-slate-900 font-medium">Blog</span>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((category: any) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category 
                  ? 'bg-brand-dark text-white shadow-md' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            Henüz hiç yayın bulunmuyor. Admin panelinden yeni bir yayın oluşturabilirsiniz.
          </div>
        )}

        {/* Featured Post */}
        {featuredPost && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 mb-12 group"
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="overflow-hidden">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title} 
                  className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-4">
                  <span className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full text-slate-700">
                    <Tag size={12} /> {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {featuredPost.date}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 group-hover:text-brand-blue transition-colors">
                  <Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                </h2>
                <p className="text-slate-600 mb-8 line-clamp-3 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <Link 
                  to={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 text-brand-blue font-bold hover:text-blue-700 transition-colors"
                >
                  Devamını Oku <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Posts Grid */}
        {gridPosts.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {gridPosts.map((post: any, index: number) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 group flex flex-col"
              >
                <Link to={`/blog/${post.slug}`} className="block overflow-hidden aspect-[4/3]">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Tag size={12} /> {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {post.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-brand-blue transition-colors line-clamp-2">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {posts.length > 0 && (
          <div className="flex justify-center items-center gap-2">
            <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-brand-blue transition-colors flex items-center gap-1 disabled:opacity-50" disabled>
              Previous
            </button>
            <button className="w-10 h-10 rounded-xl bg-brand-dark text-white font-bold flex items-center justify-center shadow-sm">1</button>
            <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-brand-blue transition-colors flex items-center gap-1 disabled:opacity-50" disabled>
              Next
            </button>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
