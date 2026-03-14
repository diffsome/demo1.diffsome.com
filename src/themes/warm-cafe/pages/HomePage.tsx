import { Link } from "react-router-dom";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { useState, useEffect } from "react";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

const WavyDivider = ({ flip = false }: { flip?: boolean }) => (
  <svg
    viewBox="0 0 1440 60"
    className="w-full block"
    style={{ transform: flip ? "scaleY(-1)" : undefined, marginBottom: flip ? -1 : undefined, marginTop: flip ? undefined : -1 }}
    preserveAspectRatio="none"
  >
    <path
      d="M0,30 C240,55 480,5 720,30 C960,55 1200,5 1440,30 L1440,60 L0,60 Z"
      fill={flip ? "#fdf6ec" : "#2a1810"}
      opacity="0.08"
    />
    <path
      d="M0,35 C360,58 720,12 1080,35 C1260,47 1350,28 1440,35 L1440,60 L0,60 Z"
      fill={flip ? "#fdf6ec" : "#5c3d2e"}
      opacity="0.05"
    />
  </svg>
);

export function HomePage() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const featuredProducts = Array.isArray(products) ? products.slice(0, 6) : [];
  const blogPosts = blogData?.data?.slice(0, 3) ?? [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=Lora:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        .cafe-heading { font-family: 'Playfair Display', serif; }
        .cafe-body { font-family: 'Lora', serif; }
        .grain-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 100;
          opacity: 0.035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .cafe-card {
          background: #fdf6ec;
          border-radius: 16px;
          border: 1px solid #e8dcc8;
          box-shadow: 0 4px 24px rgba(92, 61, 46, 0.08);
          transition: all 0.4s ease;
        }
        .cafe-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(92, 61, 46, 0.15);
        }
        .chalkboard {
          background: #2a1810;
          background-image:
            radial-gradient(ellipse at 20% 50%, rgba(92, 61, 46, 0.3) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, rgba(92, 61, 46, 0.2) 0%, transparent 50%);
          color: #fdf6ec;
          border-radius: 20px;
          border: 8px solid #5c3d2e;
          box-shadow: inset 0 2px 20px rgba(0, 0, 0, 0.3), 0 8px 32px rgba(42, 24, 16, 0.3);
        }
        .cafe-fade {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .cafe-fade.show {
          opacity: 1;
          transform: translateY(0);
        }
        .hand-drawn-underline {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 12'%3E%3Cpath d='M2,8 C40,3 80,10 120,5 C160,0 180,8 198,6' stroke='%23c68b59' fill='none' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: bottom center;
          background-size: 100% 10px;
          padding-bottom: 8px;
        }
      `}</style>

      <div className="grain-overlay" />

      <div className="cafe-body" style={{ backgroundColor: "#fdf6ec", color: "#2a1810", minHeight: "100vh" }}>
        <Header />

        {/* Hero Section - Cafe Entrance */}
        <section className="relative overflow-hidden" style={{ backgroundColor: "#f7eed8" }}>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 25% 25%, #5c3d2e 1px, transparent 1px), radial-gradient(circle at 75% 75%, #5c3d2e 1px, transparent 1px)", backgroundSize: "30px 30px" }} />

          <div className={`relative max-w-6xl mx-auto px-6 py-24 md:py-32 cafe-fade ${visible ? "show" : ""}`}>
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full" style={{ backgroundColor: "rgba(198, 139, 89, 0.15)" }}>
                  <span style={{ fontSize: 18 }}>&#9749;</span>
                  <span className="text-xs font-medium" style={{ color: "#c68b59" }}>Welcome, take a seat</span>
                </div>
                <h1 className="cafe-heading text-5xl md:text-7xl font-bold leading-[1.1] mb-6" style={{ color: "#2a1810" }}>
                  Where every
                  <br />
                  <span className="hand-drawn-underline" style={{ color: "#5c3d2e" }}>moment</span> is
                  <br />
                  <em className="font-medium" style={{ color: "#c68b59" }}>savored</em>
                </h1>
                <p className="text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10" style={{ color: "#8a7560" }}>
                  A carefully curated collection of goods that bring warmth to your day. Like your favorite cup of coffee &mdash; comforting, familiar, and always just right.
                </p>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  <Link
                    to="/products"
                    className="cafe-heading px-8 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                    style={{ backgroundColor: "#5c3d2e", boxShadow: "0 4px 16px rgba(92, 61, 46, 0.3)" }}
                  >
                    Browse the Menu
                  </Link>
                  <Link
                    to="/blog"
                    className="cafe-heading px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
                    style={{ backgroundColor: "transparent", border: "2px solid #c68b59", color: "#5c3d2e" }}
                  >
                    Read Our Stories
                  </Link>
                </div>
              </div>

              {/* Decorative Coffee Cup Illustration */}
              <div className="flex-shrink-0 hidden lg:flex flex-col items-center gap-6">
                <div className="relative">
                  <div className="w-64 h-72 rounded-3xl overflow-hidden" style={{ backgroundColor: "#e8dcc8", boxShadow: "0 8px 40px rgba(92, 61, 46, 0.15)" }}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg viewBox="0 0 120 120" className="w-32 h-32" style={{ opacity: 0.2 }}>
                        <ellipse cx="60" cy="85" rx="35" ry="25" fill="#5c3d2e" />
                        <ellipse cx="60" cy="85" rx="30" ry="20" fill="#c68b59" />
                        <path d="M95,75 Q110,75 110,90 Q110,105 95,105" fill="none" stroke="#5c3d2e" strokeWidth="4" />
                        <path d="M45,55 Q50,30 55,55" fill="none" stroke="#5c3d2e" strokeWidth="2" opacity="0.4" />
                        <path d="M55,50 Q60,25 65,50" fill="none" stroke="#5c3d2e" strokeWidth="2" opacity="0.3" />
                        <path d="M65,55 Q70,30 75,55" fill="none" stroke="#5c3d2e" strokeWidth="2" opacity="0.4" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute -bottom-3 -right-3 w-20 h-20 rounded-2xl" style={{ backgroundColor: "#c68b59", opacity: 0.2 }} />
                </div>
              </div>
            </div>
          </div>
          <WavyDivider />
        </section>

        {/* Products - Today's Menu */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-4">
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#c68b59" }}>Handpicked Favorites</p>
              <h2 className="cafe-heading text-3xl md:text-4xl font-bold mb-2" style={{ color: "#2a1810" }}>
                Today's Menu
              </h2>
              <div className="flex items-center justify-center gap-3 mt-4 mb-12">
                <div className="h-px w-12" style={{ backgroundColor: "#c68b59" }} />
                <span style={{ color: "#c68b59", fontSize: 16 }}>&#10045;</span>
                <div className="h-px w-12" style={{ backgroundColor: "#c68b59" }} />
              </div>
            </div>

            {/* Chalkboard Menu for first 2 products */}
            <div className="chalkboard p-8 md:p-12 mb-12">
              <div className="text-center mb-8">
                <h3 className="cafe-heading text-2xl font-bold" style={{ color: "#f7eed8" }}>
                  &#10022; Specials &#10022;
                </h3>
                <div className="h-px w-16 mx-auto mt-3" style={{ backgroundColor: "rgba(253, 246, 236, 0.2)" }} />
              </div>
              {productsLoading ? (
                <div className="space-y-4">
                  {[...Array(2)].map((_, i) => (
                    <div key={i} className="h-8 rounded" style={{ backgroundColor: "rgba(253, 246, 236, 0.05)" }} />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {featuredProducts.slice(0, 2).map((product) => (
                    <Link key={product.id} to={`/products/${product.slug}`} className="flex items-baseline gap-2 group">
                      <span className="cafe-heading text-lg font-medium group-hover:text-[#c68b59] transition-colors" style={{ color: "#f7eed8" }}>
                        {product.name}
                      </span>
                      <span className="flex-1 border-b border-dotted mx-2" style={{ borderColor: "rgba(253, 246, 236, 0.15)" }} />
                      <span className="cafe-heading font-semibold" style={{ color: "#c68b59" }}>
                        {formatPrice(product.sale_price)}
                      </span>
                      {product.regular_price > product.sale_price && (
                        <span className="text-xs line-through" style={{ color: "rgba(253, 246, 236, 0.3)" }}>
                          {formatPrice(product.regular_price)}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Regular Product Cards */}
            {productsLoading ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="cafe-card p-4 animate-pulse">
                    <div className="aspect-square rounded-xl mb-4" style={{ backgroundColor: "#e8dcc8" }} />
                    <div className="h-4 w-3/4 rounded mb-2" style={{ backgroundColor: "#e8dcc8" }} />
                    <div className="h-3 w-1/2 rounded" style={{ backgroundColor: "#e8dcc8" }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.slice(2, 6).map((product) => (
                  <Link key={product.id} to={`/products/${product.slug}`} className="cafe-card p-4 group">
                    <div className="aspect-square rounded-xl overflow-hidden mb-4 relative" style={{ backgroundColor: "#f0e6d4" }}>
                      {product.thumbnail ? (
                        <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg viewBox="0 0 40 40" className="w-10 h-10" style={{ opacity: 0.2 }}>
                            <rect x="8" y="5" width="24" height="30" rx="2" fill="#5c3d2e" />
                            <line x1="12" y1="12" x2="28" y2="12" stroke="#fdf6ec" strokeWidth="1" />
                            <line x1="12" y1="17" x2="24" y2="17" stroke="#fdf6ec" strokeWidth="1" />
                            <line x1="12" y1="22" x2="26" y2="22" stroke="#fdf6ec" strokeWidth="1" />
                          </svg>
                        </div>
                      )}
                      {product.discount_percent && product.discount_percent > 0 && (
                        <span className="absolute top-3 left-3 cafe-heading text-[11px] font-bold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: "#c68b59" }}>
                          Save {product.discount_percent}%
                        </span>
                      )}
                    </div>
                    <div>
                      {product.category && (
                        <span className="text-[10px] tracking-wider uppercase" style={{ color: "#7d8c6e" }}>{product.category.name}</span>
                      )}
                      <h3 className="cafe-heading text-sm font-semibold mt-1 mb-2 group-hover:text-[#c68b59] transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="cafe-heading font-bold text-sm" style={{ color: "#5c3d2e" }}>
                          {formatPrice(product.sale_price)}
                        </span>
                        {product.regular_price > product.sale_price && (
                          <span className="text-xs line-through" style={{ color: "#b5a593" }}>
                            {formatPrice(product.regular_price)}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="text-center mt-10">
              <Link
                to="/products"
                className="cafe-heading inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
                style={{ border: "1.5px solid #c68b59", color: "#5c3d2e" }}
              >
                View Full Menu &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 px-6" style={{ backgroundColor: "#f7eed8" }}>
          <WavyDivider flip />
          <div className="max-w-4xl mx-auto text-center py-8">
            <span style={{ fontSize: 32, color: "#c68b59" }}>&#9749;</span>
            <h2 className="cafe-heading text-3xl md:text-4xl font-bold mt-4 mb-8" style={{ color: "#2a1810" }}>
              Our Story
            </h2>
            <div className="max-w-2xl mx-auto space-y-6 text-base leading-relaxed" style={{ color: "#5c3d2e" }}>
              <p>
                It started with a simple idea: that the things we surround ourselves with should bring as much comfort as a warm cup on a cold morning.
              </p>
              <p>
                We search for makers who pour the same care into their craft as a barista does into the perfect pour-over. Every product here has been tasted, tested, and <em>loved</em> before it reaches you.
              </p>
              <p className="cafe-heading font-semibold text-lg" style={{ color: "#c68b59" }}>
                "Life's too short for things that don't make you feel something."
              </p>
            </div>
          </div>
        </section>

        {/* Blog - Read with your coffee */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#7d8c6e" }}>Stories & Musings</p>
              <h2 className="cafe-heading text-3xl md:text-4xl font-bold" style={{ color: "#2a1810" }}>
                Read with your coffee
              </h2>
              <div className="flex items-center justify-center gap-3 mt-4">
                <div className="h-px w-12" style={{ backgroundColor: "#c68b59" }} />
                <span style={{ color: "#c68b59", fontSize: 16 }}>&#10045;</span>
                <div className="h-px w-12" style={{ backgroundColor: "#c68b59" }} />
              </div>
            </div>

            {blogLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="cafe-card p-5 animate-pulse">
                    <div className="h-48 rounded-xl mb-4" style={{ backgroundColor: "#e8dcc8" }} />
                    <div className="h-4 w-3/4 rounded mb-2" style={{ backgroundColor: "#e8dcc8" }} />
                    <div className="h-3 w-full rounded" style={{ backgroundColor: "#e8dcc8" }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {blogPosts.map((post) => (
                  <Link key={post.id} to={`/blog/${post.slug}`} className="cafe-card overflow-hidden group">
                    <div className="h-52 relative overflow-hidden" style={{ backgroundColor: "#e8dcc8" }}>
                      {post.featured_image ? (
                        <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg viewBox="0 0 60 60" className="w-16 h-16" style={{ opacity: 0.15 }}>
                            <rect x="10" y="8" width="40" height="44" rx="3" fill="#5c3d2e" />
                            <line x1="18" y1="18" x2="42" y2="18" stroke="#fdf6ec" strokeWidth="1.5" />
                            <line x1="18" y1="25" x2="38" y2="25" stroke="#fdf6ec" strokeWidth="1.5" />
                            <line x1="18" y1="32" x2="40" y2="32" stroke="#fdf6ec" strokeWidth="1.5" />
                            <line x1="18" y1="39" x2="30" y2="39" stroke="#fdf6ec" strokeWidth="1.5" />
                          </svg>
                        </div>
                      )}
                      {post.category && (
                        <span className="absolute top-4 left-4 text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full font-medium" style={{ backgroundColor: "#fdf6ec", color: "#7d8c6e" }}>
                          {post.category.name}
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-[11px] mb-3" style={{ color: "#b5a593" }}>
                        <span>{new Date(post.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                        {post.author && (
                          <>
                            <span>&middot;</span>
                            <span>{post.author.name}</span>
                          </>
                        )}
                      </div>
                      <h3 className="cafe-heading text-lg font-semibold mb-2 group-hover:text-[#c68b59] transition-colors line-clamp-2" style={{ color: "#2a1810" }}>
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: "#8a7560" }}>
                          {post.excerpt}
                        </p>
                      )}
                      <span className="inline-block mt-4 text-sm font-medium" style={{ color: "#c68b59" }}>
                        Continue reading &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-20 px-6" style={{ backgroundColor: "#2a1810" }}>
          <div className="max-w-2xl mx-auto text-center">
            <span style={{ fontSize: 28, color: "#c68b59" }}>&#9993;</span>
            <h2 className="cafe-heading text-2xl md:text-3xl font-bold mt-4 mb-4" style={{ color: "#fdf6ec" }}>
              A letter with your name on it
            </h2>
            <p className="text-sm mb-8 leading-relaxed" style={{ color: "rgba(253, 246, 236, 0.6)" }}>
              Stories, new arrivals, and a dash of inspiration &mdash; delivered like a handwritten note from an old friend.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="cafe-body flex-1 px-5 py-3.5 rounded-full text-sm outline-none"
                style={{ backgroundColor: "rgba(253, 246, 236, 0.1)", border: "1px solid rgba(253, 246, 236, 0.15)", color: "#fdf6ec" }}
              />
              <button
                className="cafe-heading px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: "#c68b59", color: "#2a1810" }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
