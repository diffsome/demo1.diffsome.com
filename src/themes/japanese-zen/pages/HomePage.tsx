import { Link } from "react-router-dom";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { useState, useEffect } from "react";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

const formatDateJP = (dateStr: string) => {
  const d = new Date(dateStr);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
};

export function HomePage() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const [heroVisible, setHeroVisible] = useState(false);
  const [sectionsVisible, setSectionsVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroVisible(true), 200);
    const t2 = setTimeout(() => setSectionsVisible(true), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const featuredProducts = Array.isArray(products) ? products.slice(0, 6) : [];
  const blogPosts = blogData?.data?.slice(0, 4) ?? [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;500;700&family=Zen+Kaku+Gothic+New:wght@300;400;500&display=swap');
        .zen-heading { font-family: 'Noto Serif JP', serif; }
        .zen-body { font-family: 'Zen Kaku Gothic New', sans-serif; }
        .washi-bg {
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
        }
        .ink-line {
          background: linear-gradient(90deg, transparent, #2c2c2c 20%, #2c2c2c 80%, transparent);
          height: 1px;
        }
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
        .zen-fade-in {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .zen-fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <div className="zen-body washi-bg" style={{ backgroundColor: "#faf8f5", color: "#2c2c2c", minHeight: "100vh" }}>
        <Header />

        {/* Hero Section */}
        <section className="relative overflow-hidden" style={{ minHeight: "85vh" }}>
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
            <svg viewBox="0 0 200 200" className="w-[600px] h-[600px]">
              <circle cx="100" cy="100" r="80" fill="none" stroke="#2c2c2c" strokeWidth="0.5" />
              <circle cx="100" cy="100" r="60" fill="none" stroke="#2c2c2c" strokeWidth="0.3" />
              <circle cx="100" cy="100" r="40" fill="none" stroke="#c75050" strokeWidth="0.4" />
            </svg>
          </div>

          <div className={`relative max-w-6xl mx-auto px-6 pt-32 pb-24 flex flex-col lg:flex-row items-center gap-16 zen-fade-in ${heroVisible ? "visible" : ""}`}>
            <div className="flex-1 text-center lg:text-left">
              <p className="text-xs tracking-[0.4em] uppercase mb-8" style={{ color: "#8a8578" }}>
                Curated with intention
              </p>
              <h1 className="zen-heading text-5xl md:text-7xl font-light leading-tight mb-8" style={{ letterSpacing: "-0.02em" }}>
                Find stillness
                <br />
                <span style={{ color: "#c75050" }}>in every detail</span>
              </h1>
              <div className="ink-line w-24 mx-auto lg:mx-0 mb-8" />
              <p className="text-lg font-light leading-relaxed max-w-md mx-auto lg:mx-0" style={{ color: "#8a8578" }}>
                Objects chosen for their quiet beauty. Each piece carries the warmth of careful craft and the calm of purposeful design.
              </p>
              <div className="mt-12 flex gap-6 justify-center lg:justify-start">
                <Link
                  to="/products"
                  className="zen-heading px-8 py-3 text-sm tracking-widest border transition-all duration-700 hover:text-white"
                  style={{ borderColor: "#2c2c2c", color: "#2c2c2c" }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#2c2c2c"; e.currentTarget.style.color = "#faf8f5"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#2c2c2c"; }}
                >
                  EXPLORE
                </Link>
                <Link
                  to="/blog"
                  className="zen-heading px-8 py-3 text-sm tracking-widest transition-all duration-700"
                  style={{ color: "#8a8578" }}
                >
                  JOURNAL &rarr;
                </Link>
              </div>
            </div>

            {/* Decorative right side */}
            <div className="relative flex-shrink-0 hidden lg:block">
              <div className="w-72 h-96 border relative" style={{ borderColor: "#e0dcd5" }}>
                <div className="absolute inset-4 bg-gradient-to-br from-[#e8e4dd] to-[#d8d2c8]" />
                <div className="absolute -right-8 top-12 vertical-text zen-heading text-xs tracking-[0.5em]" style={{ color: "#c75050" }}>
                  HARMONY
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border" style={{ borderColor: "#c75050", opacity: 0.3 }} />
            </div>
          </div>
        </section>

        {/* Ikigai Philosophy Section */}
        <section className={`py-24 zen-fade-in ${sectionsVisible ? "visible" : ""}`} style={{ transitionDelay: "0.1s" }}>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="text-xs tracking-[0.5em] uppercase mb-4" style={{ color: "#c75050" }}>Philosophy</p>
            <h2 className="zen-heading text-3xl md:text-4xl font-light mb-12">
              The art of purposeful living
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { kanji: "passion", en: "What you love" },
                { kanji: "mission", en: "What the world needs" },
                { kanji: "vocation", en: "What you can be paid for" },
                { kanji: "profession", en: "What you are good at" },
              ].map((item, i) => (
                <div key={i} className="py-8 group">
                  <div className="zen-heading text-2xl font-light mb-3 transition-colors duration-700 group-hover:text-[#c75050]">
                    {item.kanji}
                  </div>
                  <div className="ink-line w-8 mx-auto mb-3" />
                  <p className="text-sm" style={{ color: "#8a8578" }}>{item.en}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Products - Tatami Grid */}
        <section className={`py-24 zen-fade-in ${sectionsVisible ? "visible" : ""}`} style={{ transitionDelay: "0.3s" }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-between mb-16">
              <div>
                <p className="text-xs tracking-[0.5em] uppercase mb-3" style={{ color: "#8a8578" }}>Collection</p>
                <h2 className="zen-heading text-3xl font-light">Selected Pieces</h2>
              </div>
              <Link to="/products" className="text-sm tracking-widest hover:text-[#c75050] transition-colors duration-700" style={{ color: "#8a8578" }}>
                VIEW ALL &rarr;
              </Link>
            </div>

            {productsLoading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-[3/4] animate-pulse" style={{ backgroundColor: "#eee9e1" }} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12">
                {featuredProducts.map((product, index) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.slug}`}
                    className="group"
                    style={{ marginTop: index % 3 === 1 ? "3rem" : 0 }}
                  >
                    <div className="aspect-[3/4] overflow-hidden mb-5 relative" style={{ backgroundColor: "#eee9e1" }}>
                      {product.thumbnail ? (
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-12 h-12 border rounded-full" style={{ borderColor: "#d0cbc2" }} />
                        </div>
                      )}
                      {product.discount_percent && product.discount_percent > 0 && (
                        <span className="absolute top-4 left-4 zen-heading text-xs px-3 py-1" style={{ backgroundColor: "#c75050", color: "#faf8f5" }}>
                          -{product.discount_percent}%
                        </span>
                      )}
                    </div>
                    <div>
                      {product.category && (
                        <p className="text-[10px] tracking-[0.3em] uppercase mb-1" style={{ color: "#8a8578" }}>
                          {product.category.name}
                        </p>
                      )}
                      <h3 className="zen-heading text-sm font-medium mb-2 group-hover:text-[#c75050] transition-colors duration-700">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="text-sm">{formatPrice(product.sale_price)}</span>
                        {product.regular_price > product.sale_price && (
                          <span className="text-xs line-through" style={{ color: "#b0a99e" }}>
                            {formatPrice(product.regular_price)}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="ink-line" />
        </div>

        {/* Blog / Journal Section */}
        <section className={`py-24 zen-fade-in ${sectionsVisible ? "visible" : ""}`} style={{ transitionDelay: "0.5s" }}>
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <p className="text-xs tracking-[0.5em] uppercase mb-3" style={{ color: "#c75050" }}>Reflections</p>
              <h2 className="zen-heading text-3xl font-light">Journal</h2>
            </div>

            {blogLoading ? (
              <div className="space-y-8">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-24 animate-pulse" style={{ backgroundColor: "#eee9e1" }} />
                ))}
              </div>
            ) : (
              <div className="space-y-0">
                {blogPosts.map((post, index) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className="group flex items-start gap-8 py-10 border-b transition-colors duration-700 hover:bg-[#f5f2ed]"
                    style={{ borderColor: "#e8e4dd" }}
                  >
                    <div className="flex-shrink-0 w-28 text-right pt-1">
                      <span className="zen-heading text-3xl font-light" style={{ color: "#e0dcd5" }}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-[10px] tracking-wider mt-1" style={{ color: "#8a8578" }}>
                        {formatDateJP(post.created_at)}
                      </p>
                    </div>
                    <div className="flex-1 min-w-0">
                      {post.category && (
                        <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "#c75050" }}>
                          {post.category.name}
                        </span>
                      )}
                      <h3 className="zen-heading text-xl font-light mt-1 mb-2 group-hover:text-[#c75050] transition-colors duration-700">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-sm leading-relaxed line-clamp-2" style={{ color: "#8a8578" }}>
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                    <div className="flex-shrink-0 self-center">
                      <span className="text-sm tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ color: "#c75050" }}>
                        READ &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA / Newsletter */}
        <section className={`py-32 zen-fade-in ${sectionsVisible ? "visible" : ""}`} style={{ transitionDelay: "0.7s" }}>
          <div className="max-w-2xl mx-auto px-6 text-center">
            <div className="w-px h-16 mx-auto mb-10" style={{ backgroundColor: "#c75050" }} />
            <h2 className="zen-heading text-2xl md:text-3xl font-light mb-6">
              Receive quiet inspirations
            </h2>
            <p className="text-sm mb-10 leading-relaxed" style={{ color: "#8a8578" }}>
              A thoughtful letter, delivered with care. Reflections on craft, beauty, and the art of intentional living.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="zen-body flex-1 px-5 py-3 text-sm border bg-transparent outline-none transition-colors duration-500 focus:border-[#c75050]"
                style={{ borderColor: "#d0cbc2" }}
              />
              <button
                className="zen-heading px-8 py-3 text-sm tracking-widest text-white transition-opacity duration-700 hover:opacity-80"
                style={{ backgroundColor: "#2c2c2c" }}
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
