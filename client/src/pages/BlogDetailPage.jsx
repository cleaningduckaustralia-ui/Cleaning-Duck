import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEOHead from '../components/common/SEOHead';
import { generateBreadcrumbSchema, generateBlogPostingSchema, generateFAQSchema } from '../utils/seoData';
import api from '../services/api';
import { BRAND, ESTIMATE_PATH } from '../utils/constants';
import { STATIC_BLOGS, getBlogImage } from '../data/blogsData';
import NotFoundPage from './NotFoundPage';

const findStatic = (slug) => STATIC_BLOGS.find((b) => b.slug === slug) || null;

// Same-topic articles first, then the newest.
const relatedTo = (slug) => {
  const current = findStatic(slug);
  const others = STATIC_BLOGS.filter((b) => b.slug !== slug);
  return [...others.filter((b) => b.category === current?.category), ...others.filter((b) => b.category !== current?.category)].slice(0, 3);
};

const BlogDetailPage = () => {
  const { slug } = useParams();
  const local = findStatic(slug);
  const [remote, setRemote] = useState(null); // posts added through the admin
  const [failed, setFailed] = useState('');

  useEffect(() => {
    if (local) return;
    api.get(`/blogs/${slug}`)
      .then(({ data }) => (data.data ? setRemote(data.data) : setFailed(slug)))
      .catch(() => setFailed(slug));
  }, [slug, local]);

  const blog = local || (remote?.slug === slug ? remote : null);
  const loading = !blog && failed !== slug;
  const recentBlogs = relatedTo(slug);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!blog) return <NotFoundPage />;

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: blog.title, path: `/blog/${blog.slug}` },
  ]);

  const blogImage = getBlogImage(blog);
  const blogPosting = generateBlogPostingSchema(blog, blogImage);
  const pageUrl = `https://cleaningduckaustralia.com.au/blog/${blog.slug}`;
  const seoTitle = blog.seo?.title || blog.title;
  const seoDescription = blog.seo?.description || blog.excerpt || blog.title;
  const seoKeywords = blog.seo?.keywords || blog.tags || [];

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        ogImage={blogImage}
        canonical={`/blog/${blog.slug}`}
        publishedTime={blog.createdAt}
        modifiedTime={blog.updatedAt || blog.createdAt}
        structuredData={[breadcrumb, blogPosting, ...(blog.faqs?.length ? [generateFAQSchema(blog.faqs)] : [])]}
        type="article"
        speakableSelectors={['h1', '.prose h2', '.prose p']}
      />

      {/* Hero Section */}
      <div className="relative min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={blogImage}
            alt={blog.title}
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25" />

        <div className="container-custom relative z-10 pb-16 pt-24">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 text-sm text-white/60">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li className="text-white/30">/</li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li className="text-white/30">/</li>
              <li className="text-orange-300 line-clamp-1">{blog.title}</li>
            </ol>
          </nav>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {blog.tags?.length > 0 && (
              <div className="flex gap-2 flex-wrap mb-4">
                {blog.tags.map((tag) => (
                  <span key={tag} className="bg-orange-500/20 text-orange-300 border border-orange-500/30 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight max-w-4xl">
              {blog.title}
            </h1>
            <div className="flex items-center gap-4 text-white/70 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
                  {blog.author?.name?.charAt(0) || 'C'}
                </span>
                <span>{blog.author?.name || 'Cleaning Duck Australia'}</span>
              </div>
              <span>•</span>
              <span>{new Date(blog.createdAt).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Australia/Brisbane' })}</span>
              <span>•</span>
              <span>{blog.readTime || 5} min read</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Area */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">

            {/* Left - Article */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-6 md:p-10 shadow-soft border border-neutral-100">
                <div
                  className="prose prose-lg md:prose-xl max-w-none prose-headings:text-neutral-800 prose-a:text-orange-600 hover:prose-a:text-orange-500 prose-img:rounded-2xl"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />

                {blog.faqs?.length > 0 && (
                  <div className="prose mt-10">
                    <h2>Common questions</h2>
                    {blog.faqs.map((f) => (
                      <div key={f.question}>
                        <h3>{f.question}</h3>
                        <p>{f.answer}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* In-article Bond Guarantee CTA */}
                <div className="mt-10 p-6 rounded-2xl bg-orange-50 border border-orange-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="font-bold text-neutral-800 text-lg">
                      🛡️ Need a Guaranteed Bond, Post Construction or Pre Sale Clean?
                    </div>
                    <p className="text-neutral-600 text-sm mt-1">
                      Servicing Brisbane, Logan, Gold Coast &amp; Sunshine Coast with our 100% Bond-Back Guarantee.
                    </p>
                  </div>
                  <Link to={ESTIMATE_PATH} className="btn-primary whitespace-nowrap">
                    Get an Instant Estimate
                  </Link>
                </div>
              </div>

              {/* Share block */}
              <div className="mt-8 flex items-center gap-4">
                <span className="font-bold text-neutral-700">Share this article:</span>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:-translate-y-1 transition-transform">
                  f
                </a>
                <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(blog.title)}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center hover:-translate-y-1 transition-transform">
                  t
                </a>
              </div>
            </div>

            {/* Right - Sidebar */}
            <div className="space-y-8">
              <div className="rounded-3xl overflow-hidden shadow-xl" style={{ background: 'linear-gradient(135deg, #7c3200, #c05411)' }}>
                <div className="p-6">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider bg-white/15 text-orange-100 px-3 py-1 rounded-full mb-3">
                    100% Bond-Back Guarantee
                  </span>
                  <h3 className="text-white font-bold text-xl mb-3">Book Your Bond, Builder or Pre Sale Clean</h3>
                  <p className="text-white/80 text-sm mb-6">
                    Fast quotes across Brisbane, Logan, Gold Coast &amp; Sunshine Coast suburbs.
                  </p>
                  <Link to={ESTIMATE_PATH} className="block w-full text-center bg-white text-orange-700 font-bold py-3 rounded-xl hover:bg-orange-50 transition-colors shadow-lg">
                    Get an Instant Estimate
                  </Link>
                  <a href={BRAND.phoneHref.primary} className="block w-full text-center text-white border border-white/30 font-bold py-3 rounded-xl mt-3 hover:bg-white/10 transition-colors">
                    📞 {BRAND.phone.primary}
                  </a>
                </div>
              </div>

              {/* Specialist Services Links */}
              <div className="bg-white rounded-3xl p-6 shadow-soft border border-neutral-100">
                <h3 className="font-bold text-lg text-neutral-800 mb-4">Our Specialist Services</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Bond / End of Lease Cleaning', to: '/services/end-of-lease-cleaning' },
                    { label: 'Post Construction Cleaning', to: '/services/post-construction-cleaning' },
                    { label: 'Pre Sale Cleaning', to: '/services/pre-sale-cleaning' },
                    { label: 'Carpet Cleaning (Interior)', to: '/services/carpet-cleaning' },
                    { label: 'Upholstery Cleaning (Interior)', to: '/services/upholstery-cleaning' },
                  ].map((s) => (
                    <Link key={s.to} to={s.to} className="block p-3 rounded-xl bg-orange-50/60 hover:bg-orange-100 text-sm font-semibold text-neutral-700 hover:text-orange-700 transition-colors">
                      {s.label} →
                    </Link>
                  ))}
                </div>
              </div>

              {/* Recent Posts */}
              {recentBlogs.length > 0 && (
                <div className="bg-white rounded-3xl p-6 shadow-soft border border-neutral-100">
                  <h3 className="font-bold text-lg text-neutral-800 mb-5">Related Articles</h3>
                  <div className="space-y-5">
                    {recentBlogs.map((rb) => (
                      <Link key={rb._id || rb.slug} to={`/blog/${rb.slug}`} className="group flex gap-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={getBlogImage(rb)}
                            alt={rb.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-neutral-800 group-hover:text-orange-600 transition-colors line-clamp-2 mb-1">
                            {rb.title}
                          </h4>
                          <p className="text-xs text-neutral-400">
                            {new Date(rb.createdAt).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Australia/Brisbane' })}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetailPage;
