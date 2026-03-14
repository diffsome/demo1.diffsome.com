import { Link } from "react-router-dom";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { ShoppingBag, ArrowRight, Sun, Palmtree, Mail } from "lucide-react";
import { useState } from "react";

const fontImport = `@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');`;

function TropicalWave({ color, flip }: { color: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      style={{
        display: "block",
        width: "100%",
        height: "60px",
        transform: flip ? "scaleY(-1)" : undefined,
        marginBottom: flip ? "-1px" : undefined,
        marginTop: flip ? undefined : "-1px",
      }}
    >
      <path
        d="M0,50 C180,100 360,0 540,50 C720,100 900,0 1080,50 C1260,100 1380,20 1440,50 L1440,100 L0,100 Z"
        fill={color}
      />
    </svg>
  );
}

function PalmLeaf({ side, top }: { side: "left" | "right"; top: string }) {
  return (
    <svg
      className="absolute pointer-events-none opacity-10"
      style={{
        [side]: "-40px",
        top,
        width: "200px",
        height: "300px",
        transform: side === "right" ? "scaleX(-1)" : undefined,
      }}
      viewBox="0 0 200 300"
    >
      <path
        d="M100,300 Q60,200 20,150 Q-10,120 30,80 Q50,60 80,70 Q60,120 70,160 Q80,120 100,90 Q90,140 95,180 Q110,120 140,80 Q160,60 180,70 Q190,90 170,130 Q140,170 100,300Z"
        fill="#1dd1a1"
      />
    </svg>
  );
}

export function HomePage() {
  const { data: productsData, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const products = Array.isArray(productsData) ? productsData.slice(0, 6) : [];
  const posts = blogData?.data?.slice(0, 4) ?? [];

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      <style>{fontImport}{`
        @keyframes waveFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes sunRise {
          from { opacity: 0; transform: translateY(40px) scale(0.8); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes bobble {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
        .tropical-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .tropical-card:hover {
          transform: translateY(-8px) rotate(-1deg);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        .postcard:hover {
          transform: rotate(0deg) scale(1.02);
          box-shadow: 0 16px 40px rgba(0,0,0,0.12);
        }
        .postcard { transition: all 0.4s ease; }
      `}</style>

      <Header />

      {/* Hero - Beach resort landing */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #54a0ff 0%, #00d2d3 40%, #1dd1a1 70%, #ffd93d 100%)",
        }}
      >
        {/* Decorative sun */}
        <div
          className="absolute rounded-full"
          style={{
            width: "300px",
            height: "300px",
            top: "5%",
            right: "10%",
            background: "radial-gradient(circle, #ffd93d 30%, rgba(255,217,61,0.3) 60%, transparent 70%)",
            animation: "sunRise 1.5s ease-out",
          }}
        />

        <PalmLeaf side="left" top="5%" />
        <PalmLeaf side="right" top="15%" />

        {/* Floating clouds */}
        <div className="absolute top-[15%] left-[20%] w-32 h-12 bg-white/30 rounded-full blur-sm" style={{ animation: "waveFloat 6s ease-in-out infinite" }} />
        <div className="absolute top-[10%] left-[50%] w-48 h-16 bg-white/20 rounded-full blur-sm" style={{ animation: "waveFloat 8s ease-in-out 1s infinite" }} />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-20">
          <div className="text-center" style={{ animation: "sunRise 1s ease-out" }}>
            <div
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8"
              style={{
                background: "rgba(255,255,255,0.25)",
                backdropFilter: "blur(10px)",
              }}
            >
              <Sun className="w-5 h-5 text-yellow-200" />
              <span className="text-white font-semibold text-sm" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                Welcome to Paradise
              </span>
            </div>

            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
              style={{
                fontFamily: "'Fredoka', sans-serif",
                textShadow: "0 4px 20px rgba(0,0,0,0.15)",
              }}
            >
              Life's a Beach,
              <br />
              <span style={{ color: "#ffd93d" }}>Shop the Wave!</span>
            </h1>

            <p
              className="text-xl text-white/90 mb-10 max-w-xl mx-auto font-light"
              style={{ textShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
            >
              Dive into our tropical collection. Sun-kissed products and island stories await you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105"
                style={{
                  background: "#ff6b9d",
                  color: "#fff",
                  boxShadow: "0 8px 25px rgba(255,107,157,0.4)",
                  fontFamily: "'Fredoka', sans-serif",
                }}
              >
                <ShoppingBag className="w-5 h-5" /> Explore Shop
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105"
                style={{
                  background: "rgba(255,255,255,0.3)",
                  backdropFilter: "blur(10px)",
                  color: "#fff",
                  border: "2px solid rgba(255,255,255,0.4)",
                  fontFamily: "'Fredoka', sans-serif",
                }}
              >
                Island Stories <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0" style={{ animation: "waveFloat 4s ease-in-out infinite" }}>
          <TropicalWave color="#fffbf0" />
        </div>
      </section>

      {/* Products - Fun tilted cards */}
      <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#fffbf0" }}>
        <PalmLeaf side="right" top="0" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span
              className="inline-block px-4 py-1 rounded-full text-sm font-bold mb-4"
              style={{ background: "#00d2d3", color: "#fff", fontFamily: "'Fredoka', sans-serif" }}
            >
              Hot Picks
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: "'Fredoka', sans-serif", color: "#2d3436" }}
            >
              Tropical Treasures
            </h2>
            <p className="text-gray-500 text-lg max-w-md mx-auto">Fresh finds straight from the island market.</p>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-3xl h-80 animate-pulse shadow-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {products.map((product, idx) => (
                <Link
                  to={`/products/${product.slug}`}
                  key={product.id}
                  className="tropical-card block bg-white rounded-3xl overflow-hidden"
                  style={{
                    transform: `rotate(${idx % 2 === 0 ? "-1" : "1"}deg)`,
                    boxShadow: hoveredProduct === product.id
                      ? "0 20px 40px rgba(0,0,0,0.15)"
                      : "0 8px 25px rgba(0,0,0,0.08)",
                  }}
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  <div className="relative h-56 overflow-hidden">
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${
                            ["#ff6b9d", "#00d2d3", "#ffd93d", "#1dd1a1", "#54a0ff", "#ff6b9d"][idx % 6]
                          }, ${
                            ["#ffd93d", "#1dd1a1", "#ff6b9d", "#54a0ff", "#00d2d3", "#ffd93d"][idx % 6]
                          })`,
                        }}
                      >
                        <ShoppingBag className="w-12 h-12 text-white/50" />
                      </div>
                    )}
                    {product.discount_percent && product.discount_percent > 0 && (
                      <div
                        className="absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-bold text-white"
                        style={{
                          background: "#ff6b9d",
                          fontFamily: "'Fredoka', sans-serif",
                          animation: "bobble 2s ease-in-out infinite",
                        }}
                      >
                        {product.discount_percent}% OFF
                      </div>
                    )}
                    {!product.in_stock && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-white font-bold text-lg px-6 py-2 rounded-full" style={{ background: "rgba(0,0,0,0.5)", fontFamily: "'Fredoka', sans-serif" }}>
                          Sold Out
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    {product.category && (
                      <span
                        className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full"
                        style={{ background: "#e0f7fa", color: "#00838f", fontFamily: "'Fredoka', sans-serif" }}
                      >
                        {product.category.name}
                      </span>
                    )}
                    <h3
                      className="text-lg font-bold mt-2 mb-3"
                      style={{ fontFamily: "'Fredoka', sans-serif", color: "#2d3436" }}
                    >
                      {product.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold" style={{ color: "#ff6b9d", fontFamily: "'Fredoka', sans-serif" }}>
                        ${product.sale_price.toLocaleString()}
                      </span>
                      {product.regular_price > product.sale_price && (
                        <span className="text-sm text-gray-400 line-through">
                          ${product.regular_price.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-14">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #ff6b9d, #54a0ff)",
                fontFamily: "'Fredoka', sans-serif",
                boxShadow: "0 6px 20px rgba(255,107,157,0.3)",
              }}
            >
              See All Products <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Wave transition */}
      <TropicalWave color="#00d2d3" flip />
      <div style={{ background: "#00d2d3", marginTop: "-1px" }}>
        <TropicalWave color="#00d2d3" />
      </div>

      {/* Blog - Postcard style "Island Stories" */}
      <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#00d2d3" }}>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span
              className="inline-block px-4 py-1 rounded-full text-sm font-bold mb-4"
              style={{ background: "rgba(255,255,255,0.3)", color: "#fff", fontFamily: "'Fredoka', sans-serif" }}
            >
              From the Island
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Island Stories
            </h2>
            <p className="text-white/70 text-lg max-w-md mx-auto">Postcards from paradise. Read, relax, repeat.</p>
          </div>

          {blogLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white/20 rounded-3xl h-64 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map((post, idx) => (
                <Link
                  to={`/blog/${post.slug}`}
                  key={post.id}
                  className="postcard group block bg-white rounded-3xl overflow-hidden"
                  style={{
                    transform: `rotate(${idx % 2 === 0 ? "-1.5" : "1.5"}deg)`,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  }}
                >
                  <div className="flex flex-col md:flex-row h-full">
                    <div className="md:w-2/5 h-48 md:h-auto relative overflow-hidden">
                      {post.featured_image ? (
                        <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
                      ) : (
                        <div
                          className="w-full h-full"
                          style={{
                            background: `linear-gradient(135deg, ${
                              ["#ff6b9d", "#ffd93d", "#1dd1a1", "#54a0ff"][idx % 4]
                            }, ${
                              ["#ffd93d", "#1dd1a1", "#54a0ff", "#ff6b9d"][idx % 4]
                            })`,
                          }}
                        />
                      )}
                      {/* Stamp-style decoration */}
                      <div
                        className="absolute top-3 right-3 w-14 h-14 rounded-lg flex items-center justify-center"
                        style={{
                          background: "rgba(255,255,255,0.9)",
                          border: "2px dashed #ff6b9d",
                          transform: "rotate(12deg)",
                        }}
                      >
                        <span className="text-[10px] font-bold text-center leading-tight" style={{ color: "#ff6b9d", fontFamily: "'Fredoka', sans-serif" }}>
                          {new Date(post.created_at).toLocaleDateString("en-US", { month: "short" })}
                          <br />
                          {new Date(post.created_at).getDate()}
                        </span>
                      </div>
                    </div>
                    <div className="md:w-3/5 p-6 flex flex-col justify-center">
                      {post.category && (
                        <span
                          className="inline-block w-fit px-3 py-1 rounded-full text-xs font-bold mb-3"
                          style={{
                            background: "#e8f5e9",
                            color: "#1dd1a1",
                            fontFamily: "'Fredoka', sans-serif",
                          }}
                        >
                          {post.category.name}
                        </span>
                      )}
                      <h3
                        className="text-xl font-bold mb-2 group-hover:text-[#ff6b9d] transition-colors"
                        style={{ fontFamily: "'Fredoka', sans-serif", color: "#2d3436" }}
                      >
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{post.excerpt}</p>
                      )}
                      <span
                        className="inline-flex items-center gap-1 text-sm font-semibold"
                        style={{ color: "#54a0ff", fontFamily: "'Fredoka', sans-serif" }}
                      >
                        Read More <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-14">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all hover:scale-105"
              style={{
                background: "white",
                color: "#00d2d3",
                fontFamily: "'Fredoka', sans-serif",
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
              }}
            >
              All Island Stories <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA - Sunny subscribe */}
      <TropicalWave color="#fffbf0" />
      <section className="py-28 px-6 relative overflow-hidden" style={{ background: "#fffbf0", marginTop: "-1px" }}>
        <PalmLeaf side="left" top="10%" />
        <PalmLeaf side="right" top="20%" />

        {/* Decorative circles */}
        <div className="absolute top-10 right-[15%] w-40 h-40 rounded-full opacity-10" style={{ background: "#ffd93d" }} />
        <div className="absolute bottom-10 left-[10%] w-28 h-28 rounded-full opacity-10" style={{ background: "#ff6b9d" }} />

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6"
            style={{ background: "linear-gradient(135deg, #ffd93d, #ff6b9d)" }}
          >
            <Mail className="w-7 h-7 text-white" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Fredoka', sans-serif", color: "#2d3436" }}
          >
            Don't Miss the Tide!
          </h2>
          <p className="text-gray-500 text-lg mb-10 max-w-md mx-auto">
            Catch the latest waves of products, stories, and exclusive island deals delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-6 py-4 rounded-full border-2 focus:outline-none focus:ring-4 focus:ring-[#00d2d3]/20 text-gray-700"
              style={{
                borderColor: "#00d2d3",
                fontFamily: "'Poppins', sans-serif",
              }}
            />
            <button
              className="px-8 py-4 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #ff6b9d, #ffd93d)",
                fontFamily: "'Fredoka', sans-serif",
                boxShadow: "0 6px 20px rgba(255,107,157,0.3)",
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
