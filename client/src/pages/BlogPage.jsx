import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEOHead from '../components/common/SEOHead';
import { generateBreadcrumbSchema } from '../utils/seoData';
import api from '../services/api';
import { STATIC_BLOGS, getBlogImage } from '../data/blogsData';

const FILTER_TABS = [
  'All',
  'Bond Cleaning',
  'Post Construction',
  'Pre Sale',
  'Interior',
  'Brisbane',
  'Gold Coast',
  'Sunshine Coast',
];

const isFocusedBlog = (blog) => {
  const text = `${blog.title || ''} ${(blog.tags || []).join(' ')}`.toLowerCase();
  const offTopic = /(roof|gutter|solar|pressure|exterior house|spring cleaning|pre-construction)/i;
  return !offTopic.test(text);
};

const BlogPage = () => {
  const [blogs, setBlogs] = useState(STATIC_BLOGS);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await api.get('/blogs?limit=50');
        const focusedApiBlogs = (data.data || []).filter(isFocusedBlog);
        if (focusedApiBlogs.length > 0) {
          // Merge API focused blogs with static blogs (deduping by slug)
          const seen = new Set(focusedApiBlogs.map((b) => b.slug));
          const merged = [
            ...focusedApiBlogs,
            ...STATIC_BLOGS.filter((b) => !seen.has(b.slug)),
          ];
          setBlogs(merged);
        } else {
          setBlogs(STATIC_BLOGS);
        }
      } catch {
        setBlogs(STATIC_BLOGS);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const filteredBlogs = activeFilter === 'All'
    ? blogs
    : blogs.filter((b) => {
        const haystack = `${b.category || ''} ${b.region || ''} ${(b.tags || []).join(' ')} ${b.title || ''}`.toLowerCase();
        return haystack.includes(activeFilter.toLowerCase());
      });

  return (
    <>
      <SEOHead
        title="Bond Cleaning, Post Construction & Pre Sale Guides | Brisbane, Gold Coast & Sunshine Coast"
        description="Read expert guides on Bond Cleaning (100% Bond-Back Guarantee), Post Construction Cleaning, Pre Sale Cleaning, and Interior Carpet & Upholstery Cleaning across Brisbane, Gold Coast & Sunshine Coast."
        keywords={[
          'bond cleaning blog Brisbane',
          'end of lease guide Gold Coast',
          'bond cleaning Sunshine Coast suburbs',
          'pre sale cleaning guide',
          'post construction cleaning checklist',
        ]}
        canonical="/blog"
        structuredData={[breadcrumb]}
      />

      {/* Hero Section */}
      <section className="bg-primary pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-10" />
        <div className="container-custom relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-orange-200 text-xs font-semibold mb-4"
          >
            📍 Brisbane · Gold Coast · Sunshine Coast Guides
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Bond, Post Construction &amp; Pre Sale Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/85 max-w-2xl mx-auto text-lg"
          >
            Suburb-by-suburb guides on getting your bond back, post-construction builder cleans, pre-sale presentation, and interior carpet &amp; upholstery care across Brisbane, Gold Coast &amp; Sunshine Coast.
          </motion.p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section bg-neutral-50 min-h-screen">
        <div className="container-custom">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeFilter === tab
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold text-neutral-800">No posts found</h2>
              <p className="text-neutral-500 mt-2">Try another filter category or view all articles.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog, idx) => (
                <motion.div
                  key={blog._id || blog.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(idx * 0.06, 0.4) }}
                  className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-lg transition-shadow border border-neutral-100 flex flex-col h-full"
                >
                  <Link to={`/blog/${blog.slug}`} className="block relative h-48 overflow-hidden group">
                    <img
                      src={getBlogImage(blog)}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                    {(blog.category || blog.tags?.[0]) && (
                      <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                        {blog.category || blog.tags[0]}
                      </span>
                    )}
                    {blog.region && (
                      <span className="absolute top-4 right-4 bg-black/60 text-white text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm">
                        📍 {blog.region}
                      </span>
                    )}
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-xs text-neutral-400 font-medium mb-3 flex items-center gap-2">
                      <span>{new Date(blog.createdAt).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <span>•</span>
                      <span>{blog.readTime || 5} min read</span>
                    </div>
                    <Link to={`/blog/${blog.slug}`}>
                      <h2 className="text-xl font-bold text-neutral-800 mb-3 hover:text-orange-600 transition-colors line-clamp-2">
                        {blog.title}
                      </h2>
                    </Link>
                    <p className="text-neutral-500 text-sm mb-5 line-clamp-3 flex-1">
                      {blog.excerpt || (blog.content || '').replace(/<[^>]*>?/gm, '').substring(0, 120) + '...'}
                    </p>
                    <Link
                      to={`/blog/${blog.slug}`}
                      className="inline-flex items-center gap-1.5 text-orange-500 text-sm font-bold group hover:text-orange-600 transition-colors"
                    >
                      Read Article
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogPage;
