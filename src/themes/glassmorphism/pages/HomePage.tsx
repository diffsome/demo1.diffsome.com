import { Link } from "react-router-dom";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { useState, useEffect } from "react";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

export function HomePage() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const featuredProducts = Array.isArray(products) ? products.slice(0, 8) : [];
  const blogPosts = blogData?.data?.slice(0, 3) ?? [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        .glass-heading { font-family: 'Plus Jakarta Sans', sans-serif; }
        .glass-body { font-family: 'DM Sans', sans-serif; }
        .glass-panel {
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 16px;
          transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .glass-card:hover {
          background: rgba(255, 255, 255, 0.18);
          border-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }
        .glass-btn {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 12px;
          transition: all 0.3s ease;
        }
        .glass-btn:hover {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.4);
        }
        .glass-btn-solid {
          background: linear-gradient(135deg, rgba(167, 139, 250, 0.7), rgba(236, 72, 153, 0.7));
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 12px;
          transition: all 0.3s ease;
        }
        .glass-btn-solid:hover {
          background: linear-gradient(135deg, rgba(167, 139, 250, 0.9), rgba(236, 72, 153, 0.9));
          transform: scale(1.02);
        }
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          animation: float 12s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.05); }
          66% { transform: translate(-20px, 15px) scale(0.95); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in { animation: fadeSlideUp 0.7s ease forwards; }
        .delay-1 { animation-delay: 0.1s; opacity: 0; }
        .delay-2 { animation-delay: 0.2s; opacity: 0; }
        .delay-3 { animation-delay: 0.3s; opacity: 0; }
        .delay-4 { animation-delay: 0.4s; opacity: 0; }
      `}</style>

      <div className="glass-body relative" style={{ background: "linear-gradient(135deg, #0f0b2e 0%, #1a1145 25%, #2d1b69 50%, #1e1250 75%, #130d33 100%)", color: "white", minHeight: "100vh", overflow: "hidden" }}>

        {/* Background Orbs */}
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
          <div className="orb" style={{ width: 500, height: 500, top: "-10%", left: "-5%", background: "rgba(139, 92, 246, 0.3)" }} />
          <div className="orb" style={{ width: 400, height: 400, top: "30%", right: "-8%", background: "rgba(236, 72, 153, 0.25)", animationDelay: "-4s" }} />
          <div className="orb" style={{ width: 350, height: 350, bottom: "5%", left: "20%", background: "rgba(59, 130, 246, 0.2)", animationDelay: "-8s" }} />
          <div className="orb" style={{ width: 300, height: 300, top: "60%", right: "30%", background: "rgba(168, 85, 247, 0.15)", animationDelay: "-6s" }} />
        </div>

        <div className="relative" style={{ zIndex: 1 }}>
          <Header />

          {/* Hero Section */}
          <section className="relative pt-24 pb-20 px-6">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
              <div className={`flex-1 ${mounted ? "animate-in" : "opacity-0"}`}>
                <div className="inline-flex items-center gap-2 glass-btn px-4 py-2 text-xs mb-6">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/70">New arrivals dropping weekly</span>
                </div>
                <h1 className="glass-heading text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6">
                  Discover the
                  <br />
                  <span style={{ background: "linear-gradient(135deg, #a78bfa, #ec4899, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    extraordinary
                  </span>
                </h1>
                <p className="text-lg text-white/60 max-w-lg mb-10 leading-relaxed">
                  Premium curated products designed for those who appreciate quality, innovation, and style beyond the ordinary.
                </p>
                <div className="flex gap-4 flex-wrap">
                  <Link to="/products" className="glass-btn-solid px-8 py-3.5 glass-heading font-semibold text-sm text-white">
                    Shop Collection
                  </Link>
                  <Link to="/blog" className="glass-btn px-8 py-3.5 glass-heading font-semibold text-sm text-white/90">
                    Read Stories
                  </Link>
                </div>
              </div>

              {/* Hero Glass Cards Stack */}
              <div className={`relative w-80 h-96 flex-shrink-0 hidden lg:block ${mounted ? "animate-in delay-2" : "opacity-0"}`}>
                <div className="glass-panel absolute inset-0 p-6 flex flex-col justify-end" style={{ transform: "rotate(3deg)" }}>
                  <div className="w-full h-48 rounded-xl mb-4" style={{ background: "linear-gradient(135deg, rgba(167,139,250,0.3), rgba(236,72,153,0.3))" }} />
                  <div className="h-3 w-3/4 rounded bg-white/20 mb-2" />
                  <div className="h-3 w-1/2 rounded bg-white/10" />
                </div>
                <div className="glass-panel absolute inset-4 p-6 flex flex-col justify-end" style={{ transform: "rotate(-2deg)", background: "rgba(255,255,255,0.08)" }}>
                  <div className="w-full h-44 rounded-xl mb-4" style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.3), rgba(168,85,247,0.3))" }} />
                  <div className="h-3 w-2/3 rounded bg-white/20 mb-2" />
                  <div className="h-3 w-1/3 rounded bg-white/10" />
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="max-w-4xl mx-auto mt-20 grid grid-cols-3 glass-panel p-6">
              {[
                { value: "500+", label: "Products" },
                { value: "10K+", label: "Happy Customers" },
                { value: "4.9", label: "Average Rating" },
              ].map((stat, i) => (
                <div key={i} className="text-center py-2">
                  <div className="glass-heading text-2xl md:text-3xl font-bold bg-clip-text" style={{ background: "linear-gradient(135deg, #c4b5fd, #f9a8d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Products Section */}
          <section className="py-20 px-6">
            <div className="max-w-6xl mx-auto">
              <div className={`text-center mb-14 ${mounted ? "animate-in delay-1" : "opacity-0"}`}>
                <p className="text-xs tracking-widest uppercase text-white/40 mb-3">Handpicked for you</p>
                <h2 className="glass-heading text-3xl md:text-4xl font-bold">
                  Featured Products
                </h2>
              </div>

              {productsLoading ? (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="glass-card p-4 animate-pulse">
                      <div className="aspect-square rounded-xl bg-white/10 mb-4" />
                      <div className="h-3 w-3/4 rounded bg-white/10 mb-2" />
                      <div className="h-3 w-1/2 rounded bg-white/5" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                  {featuredProducts.map((product) => (
                    <Link key={product.id} to={`/products/${product.slug}`} className="glass-card p-4 group">
                      <div className="aspect-square rounded-xl overflow-hidden mb-4 relative" style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(236,72,153,0.1))" }}>
                        {product.thumbnail ? (
                          <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="w-16 h-16 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(167,139,250,0.4), rgba(236,72,153,0.4))" }} />
                          </div>
                        )}
                        {product.discount_percent && product.discount_percent > 0 && (
                          <span className="absolute top-3 right-3 glass-heading text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "linear-gradient(135deg, #ec4899, #a855f7)", color: "white" }}>
                            -{product.discount_percent}%
                          </span>
                        )}
                        {!product.in_stock && (
                          <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}>
                            <span className="text-xs font-semibold text-white/80">Sold Out</span>
                          </div>
                        )}
                      </div>
                      <div>
                        {product.category && (
                          <span className="text-[10px] uppercase tracking-wider text-purple-300/60">{product.category.name}</span>
                        )}
                        <h3 className="glass-heading text-sm font-semibold mt-1 mb-2 text-white/90 line-clamp-1 group-hover:text-white transition-colors">
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="glass-heading font-bold text-sm" style={{ color: "#c4b5fd" }}>
                            {formatPrice(product.sale_price)}
                          </span>
                          {product.regular_price > product.sale_price && (
                            <span className="text-xs line-through text-white/30">
                              {formatPrice(product.regular_price)}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              <div className="text-center mt-12">
                <Link to="/products" className="glass-btn inline-flex items-center gap-2 px-8 py-3 glass-heading text-sm font-medium text-white/80 hover:text-white">
                  View All Products
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </div>
          </section>

          {/* Blog Section */}
          <section className="py-20 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-14">
                <p className="text-xs tracking-widest uppercase text-white/40 mb-3">Insights & Stories</p>
                <h2 className="glass-heading text-3xl md:text-4xl font-bold">Latest from the Blog</h2>
              </div>

              {blogLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="glass-card p-5 animate-pulse">
                      <div className="h-48 rounded-xl bg-white/10 mb-4" />
                      <div className="h-4 w-3/4 rounded bg-white/10 mb-3" />
                      <div className="h-3 w-full rounded bg-white/5" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {blogPosts.map((post) => (
                    <Link key={post.id} to={`/blog/${post.slug}`} className="glass-card overflow-hidden group">
                      <div className="h-48 relative" style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(168,85,247,0.2))" }}>
                        {post.featured_image ? (
                          <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="w-12 h-12 rounded-xl" style={{ background: "linear-gradient(135deg, rgba(167,139,250,0.3), rgba(59,130,246,0.3))" }} />
                          </div>
                        )}
                        {post.category && (
                          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full" style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", color: "#c4b5fd" }}>
                            {post.category.name}
                          </span>
                        )}
                      </div>
                      <div className="p-5">
                        <p className="text-[11px] text-white/40 mb-2">
                          {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          {post.author && <span> &middot; {post.author.name}</span>}
                        </p>
                        <h3 className="glass-heading text-base font-semibold text-white/90 mb-2 line-clamp-2 group-hover:text-white transition-colors">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="text-sm text-white/50 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* CTA / Newsletter */}
          <section className="py-24 px-6">
            <div className="max-w-3xl mx-auto">
              <div className="glass-panel p-10 md:p-14 text-center relative overflow-hidden">
                {/* Decorative inner orbs */}
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full" style={{ background: "rgba(167,139,250,0.15)", filter: "blur(40px)" }} />
                <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full" style={{ background: "rgba(236,72,153,0.1)", filter: "blur(40px)" }} />

                <div className="relative">
                  <h2 className="glass-heading text-2xl md:text-3xl font-bold mb-4">
                    Stay in the loop
                  </h2>
                  <p className="text-white/50 mb-8 max-w-md mx-auto text-sm leading-relaxed">
                    Get exclusive access to new drops, behind-the-scenes content, and members-only offers delivered to your inbox.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="glass-body flex-1 px-5 py-3.5 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                      style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}
                    />
                    <button className="glass-btn-solid px-8 py-3.5 glass-heading font-semibold text-sm text-white rounded-xl whitespace-nowrap">
                      Subscribe
                    </button>
                  </div>
                  <p className="text-[11px] text-white/30 mt-4">No spam, unsubscribe anytime.</p>
                </div>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </div>
    </>
  );
}
