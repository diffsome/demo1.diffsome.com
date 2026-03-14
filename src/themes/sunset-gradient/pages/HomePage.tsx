import { Link } from "react-router-dom";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { ShoppingBag, ArrowRight, Sparkles, Star } from "lucide-react";
import { useState, useEffect } from "react";

const fontImport = `@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Work+Sans:wght@300;400;500;600&display=swap');`;

function WaveDivider({ flip, from, to }: { flip?: boolean; from: string; to: string }) {
  return (
    <div style={{ background: to, marginTop: "-1px" }}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{
          display: "block",
          width: "100%",
          height: "80px",
          transform: flip ? "scaleY(-1)" : undefined,
        }}
      >
        <path
          d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,0 L0,0 Z"
          fill={from}
        />
      </svg>
    </div>
  );
}

function GradientOrb({ size, top, left, color, delay }: { size: number; top: string; left: string; color: string; delay: number }) {
  return (
    <div
      className="absolute rounded-full blur-3xl opacity-20 pointer-events-none"
      style={{
        width: size,
        height: size,
        top,
        left,
        background: color,
        animation: `floatOrb 8s ease-in-out ${delay}s infinite alternate`,
      }}
    />
  );
}

export function HomePage() {
  const { data: productsData, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const [scrollY, setScrollY] = useState(0);

  const products = Array.isArray(productsData) ? productsData.slice(0, 6) : [];
  const posts = blogData?.data?.slice(0, 4) ?? [];

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ fontFamily: "'Work Sans', sans-serif" }}>
      <style>{fontImport}{`
        @keyframes floatOrb {
          0% { transform: translateY(0) scale(1); }
          100% { transform: translateY(-40px) scale(1.1); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .sunset-card:hover { transform: translateY(-6px) scale(1.02); }
        .sunset-card { transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        .gradient-border {
          background: linear-gradient(135deg, #ff6b6b, #ffa726, #e040fb, #7b1fa2);
          padding: 2px;
          border-radius: 20px;
        }
        .gradient-border > div { border-radius: 18px; }
      `}</style>

      <Header />

      {/* Hero Section - Full viewport sunset sky */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #1a1a2e 0%, #7b1fa2 25%, #e040fb 45%, #ff6b6b 65%, #ffa726 85%, #ffd54f 100%)",
        }}
      >
        <GradientOrb size={400} top="10%" left="5%" color="#e040fb" delay={0} />
        <GradientOrb size={300} top="50%" left="70%" color="#ff6b6b" delay={2} />
        <GradientOrb size={350} top="30%" left="40%" color="#ffa726" delay={4} />
        <GradientOrb size={250} top="70%" left="15%" color="#7b1fa2" delay={1} />

        <div
          className="relative z-10 text-center px-6 max-w-5xl mx-auto"
          style={{
            animation: "fadeSlideUp 1s ease-out",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="text-white/90 text-sm font-medium" style={{ fontFamily: "'Sora', sans-serif" }}>Welcome to something beautiful</span>
          </div>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-tight"
            style={{
              fontFamily: "'Sora', sans-serif",
              textShadow: "0 4px 30px rgba(0,0,0,0.3)",
            }}
          >
            Where Every
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #ffd54f, #ffa726, #ff6b6b, #e040fb)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shimmer 4s linear infinite",
              }}
            >
              Sunset Glows
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
            Discover curated collections that capture the warmth and radiance of golden hour.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-semibold text-[#1a1a2e] transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #ffd54f, #ffa726)",
                boxShadow: "0 8px 32px rgba(255,167,38,0.4)",
                fontFamily: "'Sora', sans-serif",
              }}
            >
              <ShoppingBag className="w-5 h-5" /> Shop Now
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-semibold text-white transition-all hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.25)",
                fontFamily: "'Sora', sans-serif",
              }}
            >
              Read Stories <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Bottom wave to transition */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "80px" }}>
            <path d="M0,40 C240,100 480,0 720,60 C960,120 1200,20 1440,80 L1440,120 L0,120 Z" fill="#1a1a2e" />
          </svg>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ background: "#1a1a2e" }} className="py-24 px-6 relative overflow-hidden">
        <GradientOrb size={500} top="20%" left="-10%" color="#7b1fa2" delay={3} />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              Golden Picks
            </h2>
            <p className="text-white/50 text-lg max-w-lg mx-auto">Hand-selected products that shine brightest in the evening light.</p>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="gradient-border">
                  <div className="bg-[#1a1a2e] p-6 h-80 animate-pulse" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <Link to={`/products/${product.slug}`} key={product.id} className="sunset-card block">
                  <div className="gradient-border">
                    <div className="bg-[#1a1a2e] p-1">
                      <div className="relative overflow-hidden rounded-t-2xl" style={{ height: "220px" }}>
                        {product.thumbnail ? (
                          <img
                            src={product.thumbnail}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center"
                            style={{ background: "linear-gradient(135deg, #7b1fa2, #e040fb)" }}
                          >
                            <ShoppingBag className="w-12 h-12 text-white/40" />
                          </div>
                        )}
                        {product.discount_percent && product.discount_percent > 0 && (
                          <span
                            className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-white"
                            style={{ background: "linear-gradient(135deg, #ff6b6b, #e040fb)" }}
                          >
                            -{product.discount_percent}%
                          </span>
                        )}
                      </div>
                      <div className="p-5">
                        {product.category && (
                          <span className="text-xs font-medium text-[#ffa726] uppercase tracking-wider">
                            {product.category.name}
                          </span>
                        )}
                        <h3 className="text-white font-semibold text-lg mt-1 mb-3" style={{ fontFamily: "'Sora', sans-serif" }}>
                          {product.name}
                        </h3>
                        <div className="flex items-center justify-between">
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-bold" style={{ color: "#ffa726" }}>
                              ${product.sale_price.toLocaleString()}
                            </span>
                            {product.regular_price > product.sale_price && (
                              <span className="text-sm text-white/30 line-through">
                                ${product.regular_price.toLocaleString()}
                              </span>
                            )}
                          </div>
                          {!product.in_stock && (
                            <span className="text-xs text-red-400 font-medium">Sold Out</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[#ffa726] font-semibold hover:text-white transition-colors"
              style={{ border: "1px solid #ffa726", fontFamily: "'Sora', sans-serif" }}
            >
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Wave transition */}
      <WaveDivider from="#1a1a2e" to="#2d1b4e" />

      {/* Blog Section */}
      <section style={{ background: "#2d1b4e" }} className="py-24 px-6 relative overflow-hidden">
        <GradientOrb size={400} top="10%" left="80%" color="#ff6b6b" delay={1} />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              Evening Chronicles
            </h2>
            <p className="text-white/50 text-lg max-w-lg mx-auto">Stories, guides, and inspirations written under the amber sky.</p>
          </div>

          {blogLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white/5 rounded-2xl h-64 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map((post, idx) => (
                <Link
                  to={`/blog/${post.slug}`}
                  key={post.id}
                  className="sunset-card group block relative overflow-hidden rounded-2xl"
                  style={{ minHeight: idx === 0 ? "380px" : "300px" }}
                >
                  <div className="absolute inset-0">
                    {post.featured_image ? (
                      <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full" style={{ background: `linear-gradient(135deg, ${idx % 2 === 0 ? "#ff6b6b, #ffa726" : "#e040fb, #7b1fa2"})` }} />
                    )}
                    {/* Sunset overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "linear-gradient(180deg, transparent 20%, rgba(26,26,46,0.6) 50%, rgba(26,26,46,0.95) 100%)",
                      }}
                    />
                  </div>
                  <div className="relative z-10 h-full flex flex-col justify-end p-8">
                    <div className="flex items-center gap-3 mb-3">
                      {post.category && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "rgba(255,167,38,0.3)" }}>
                          {post.category.name}
                        </span>
                      )}
                      <span className="text-white/40 text-sm">
                        {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    </div>
                    <h3
                      className="text-2xl font-bold text-white mb-2 group-hover:text-[#ffa726] transition-colors"
                      style={{ fontFamily: "'Sora', sans-serif" }}
                    >
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-white/60 text-sm line-clamp-2">{post.excerpt}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[#e040fb] font-semibold hover:text-white transition-colors"
              style={{ border: "1px solid #e040fb", fontFamily: "'Sora', sans-serif" }}
            >
              All Stories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative py-32 px-6 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #ff6b6b 0%, #ffa726 30%, #e040fb 60%, #7b1fa2 100%)",
        }}
      >
        <GradientOrb size={600} top="-20%" left="50%" color="rgba(255,255,255,0.1)" delay={0} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <Star className="w-10 h-10 text-white/60 mx-auto mb-6" />
          <h2
            className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            Chase the Glow
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-xl mx-auto font-light">
            Join our community and be the first to discover new collections, stories, and exclusive sunset-hour deals.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-6 py-4 rounded-full text-[#1a1a2e] font-medium focus:outline-none focus:ring-4 focus:ring-white/30"
              style={{ fontFamily: "'Work Sans', sans-serif" }}
            />
            <button
              className="px-8 py-4 rounded-full font-bold text-[#ff6b6b] hover:scale-105 transition-transform"
              style={{
                background: "white",
                fontFamily: "'Sora', sans-serif",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
