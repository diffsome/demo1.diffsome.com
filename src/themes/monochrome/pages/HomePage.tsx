import { Link } from "react-router-dom";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { ArrowUpRight, Minus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const fontImport = `@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap');`;

function Divider() {
  return <div className="w-full" style={{ height: "1px", background: "#000" }} />;
}

function MarqueeStrip({ text }: { text: string }) {
  return (
    <div className="overflow-hidden py-3" style={{ borderTop: "2px solid #000", borderBottom: "2px solid #000" }}>
      <div className="whitespace-nowrap" style={{ animation: "marquee 20s linear infinite" }}>
        {[...Array(8)].map((_, i) => (
          <span key={i} className="inline-block mx-8 text-sm font-bold uppercase tracking-[0.3em]" style={{ fontFamily: "'Space Mono', monospace" }}>
            {text} <Minus className="inline w-4 h-4 mx-2" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function HomePage() {
  const { data: productsData, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const heroRef = useRef<HTMLDivElement>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  const products = Array.isArray(productsData) ? productsData.slice(0, 8) : [];
  const posts = blogData?.data?.slice(0, 4) ?? [];

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatPrice = (price: number) => `$${price.toLocaleString()}`;

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", background: "#fff", color: "#000" }}>
      <style>{fontImport}{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes revealLine {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes typeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .mono-product:hover .mono-product-img { filter: grayscale(0%) !important; }
        .mono-product:hover { background: #000 !important; color: #fff !important; }
        .mono-product { transition: all 0.3s ease; }
        .mono-blog-row:hover { padding-left: 2rem; background: #000; color: #fff; }
        .mono-blog-row { transition: all 0.3s ease; }
      `}</style>

      <Header />

      {/* Hero - Bold typographic statement */}
      <section ref={heroRef} className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 relative" style={{ borderBottom: "3px solid #000" }}>
        <div className="max-w-[1400px] w-full">
          <div className="mb-8 flex items-center gap-4">
            <span className="text-xs uppercase tracking-[0.4em] font-bold" style={{ fontFamily: "'Space Mono', monospace" }}>
              Est. 2026
            </span>
            <div className="flex-1" style={{ height: "1px", background: "#000" }} />
            <span className="text-xs uppercase tracking-[0.2em]" style={{ fontFamily: "'Space Mono', monospace" }}>
              {currentTime.toLocaleTimeString("en-US", { hour12: false })}
            </span>
          </div>

          <h1
            className="font-bold leading-[0.85] mb-8"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "clamp(3rem, 12vw, 12rem)",
              animation: "typeIn 0.8s ease-out",
            }}
          >
            LESS
            <br />
            IS
            <br />
            <span style={{ WebkitTextStroke: "3px #000", WebkitTextFillColor: "transparent" }}>
              MORE.
            </span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <p className="text-lg md:text-xl font-light max-w-md leading-relaxed" style={{ animation: "typeIn 1s ease-out 0.2s both" }}>
              Stripped back to essentials. Every product chosen with intent. Every word placed with purpose.
            </p>
            <div className="flex gap-6" style={{ animation: "typeIn 1s ease-out 0.4s both" }}>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-black transition-all"
                style={{ fontFamily: "'Space Mono', monospace", border: "2px solid #000" }}
              >
                Shop <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-black hover:text-white transition-all"
                style={{ fontFamily: "'Space Mono', monospace", border: "2px solid #000" }}
              >
                Read <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MarqueeStrip text="Quality over quantity" />

      {/* Products - Strict grid */}
      <section className="py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-baseline justify-between mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] font-bold block mb-2" style={{ fontFamily: "'Space Mono', monospace" }}>
                01 / Products
              </span>
              <h2 className="text-4xl md:text-6xl font-bold" style={{ fontFamily: "'Space Mono', monospace" }}>
                The Edit
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden md:inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wider hover:underline"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              View All <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>

          <Divider />

          {productsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-100 animate-pulse" style={{ borderRight: "1px solid #000", borderBottom: "1px solid #000" }} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4">
              {products.map((product, idx) => (
                <Link
                  to={`/products/${product.slug}`}
                  key={product.id}
                  className="mono-product group block p-6"
                  style={{
                    borderRight: (idx + 1) % 4 !== 0 ? "1px solid #000" : undefined,
                    borderBottom: idx < 4 ? "1px solid #000" : undefined,
                  }}
                >
                  <div className="aspect-square mb-4 overflow-hidden bg-gray-50 flex items-center justify-center">
                    {product.thumbnail ? (
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="mono-product-img w-full h-full object-cover"
                        style={{ filter: "grayscale(100%)" }}
                      />
                    ) : (
                      <span className="text-6xl font-bold text-gray-200" style={{ fontFamily: "'Space Mono', monospace" }}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                  <div>
                    {product.category && (
                      <span className="text-[10px] uppercase tracking-[0.3em] font-bold block mb-1" style={{ fontFamily: "'Space Mono', monospace" }}>
                        {product.category.name}
                      </span>
                    )}
                    <h3 className="font-bold text-sm mb-2 leading-tight" style={{ fontFamily: "'Space Mono', monospace" }}>
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">{formatPrice(product.sale_price)}</span>
                      {product.regular_price > product.sale_price && (
                        <span className="text-xs line-through opacity-40">{formatPrice(product.regular_price)}</span>
                      )}
                    </div>
                    {!product.in_stock && (
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold mt-1 block" style={{ fontFamily: "'Space Mono', monospace" }}>
                        Sold Out
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <MarqueeStrip text="Stories worth reading" />

      {/* Blog - Newspaper column layout */}
      <section className="py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-baseline justify-between mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] font-bold block mb-2" style={{ fontFamily: "'Space Mono', monospace" }}>
                02 / Journal
              </span>
              <h2 className="text-4xl md:text-6xl font-bold" style={{ fontFamily: "'Space Mono', monospace" }}>
                The Record
              </h2>
            </div>
            <Link
              to="/blog"
              className="hidden md:inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wider hover:underline"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              All Articles <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>

          <div style={{ borderTop: "3px solid #000" }}>
            {blogLoading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="py-8 animate-pulse" style={{ borderBottom: "1px solid #000" }}>
                  <div className="h-8 w-2/3 bg-gray-100" />
                </div>
              ))
            ) : (
              posts.map((post, idx) => (
                <Link
                  to={`/blog/${post.slug}`}
                  key={post.id}
                  className="mono-blog-row group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-8 px-4"
                  style={{ borderBottom: "1px solid #000" }}
                >
                  <span
                    className="text-xs font-bold opacity-30 shrink-0 w-16"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  {post.featured_image && (
                    <div className="w-24 h-24 shrink-0 overflow-hidden hidden md:block">
                      <img
                        src={post.featured_image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                        style={{ filter: "grayscale(100%)" }}
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-xl md:text-3xl font-bold leading-tight mb-1 truncate"
                      style={{ fontFamily: "'Space Mono', monospace" }}
                    >
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-sm font-light opacity-60 line-clamp-1 max-w-2xl">{post.excerpt}</p>
                    )}
                  </div>

                  <div className="shrink-0 flex items-center gap-4">
                    {post.category && (
                      <span className="text-[10px] uppercase tracking-[0.3em] font-bold px-3 py-1 border border-current" style={{ fontFamily: "'Space Mono', monospace" }}>
                        {post.category.name}
                      </span>
                    )}
                    <span className="text-xs opacity-40" style={{ fontFamily: "'Space Mono', monospace" }}>
                      {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "2-digit" })}
                    </span>
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA - Bold black & white statement */}
      <section className="py-32 px-6 text-white" style={{ background: "#000" }}>
        <div className="max-w-[1400px] mx-auto text-center">
          <h2
            className="text-5xl md:text-8xl font-bold mb-8 leading-[0.9]"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            STAY
            <br />
            <span style={{ WebkitTextStroke: "2px #fff", WebkitTextFillColor: "transparent" }}>
              INFORMED.
            </span>
          </h2>
          <p className="text-lg text-white/50 max-w-md mx-auto mb-12 font-light">
            No noise. Just substance. Subscribe and receive only what matters.
          </p>
          <div className="max-w-lg mx-auto">
            <div className="flex" style={{ border: "2px solid #fff" }}>
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="flex-1 px-6 py-4 bg-transparent text-white placeholder-white/30 focus:outline-none text-sm uppercase tracking-wider"
                style={{ fontFamily: "'Space Mono', monospace" }}
              />
              <button
                className="px-8 py-4 bg-white text-black font-bold text-sm uppercase tracking-wider hover:bg-gray-200 transition-colors shrink-0"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
