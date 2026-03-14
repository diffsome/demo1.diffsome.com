import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import type { Product } from "@diffsome/sdk";

const glitchKeyframes = `
@import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');

@keyframes scanline {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}

@keyframes glitch {
  0%, 100% { clip-path: inset(0 0 0 0); transform: translate(0); }
  20% { clip-path: inset(20% 0 60% 0); transform: translate(-2px, 2px); }
  40% { clip-path: inset(40% 0 20% 0); transform: translate(2px, -2px); }
  60% { clip-path: inset(60% 0 10% 0); transform: translate(-1px, 1px); }
  80% { clip-path: inset(10% 0 80% 0); transform: translate(1px, -1px); }
}

@keyframes flicker {
  0%, 100% { opacity: 1; }
  92% { opacity: 1; }
  93% { opacity: 0.3; }
  94% { opacity: 1; }
  96% { opacity: 0.5; }
  97% { opacity: 1; }
}

@keyframes typewriter {
  from { width: 0; }
  to { width: 100%; }
}

@keyframes blink {
  0%, 100% { border-color: #00fff5; }
  50% { border-color: transparent; }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 5px #00fff5, 0 0 10px #00fff5; }
  50% { box-shadow: 0 0 20px #00fff5, 0 0 40px #00fff5, 0 0 60px #00fff580; }
}

@keyframes data-stream {
  0% { background-position: 0% 0%; }
  100% { background-position: 0% 100%; }
}

@keyframes neon-border {
  0%, 100% { border-color: #00fff5; box-shadow: inset 0 0 10px #00fff520, 0 0 10px #00fff520; }
  50% { border-color: #ff00ff; box-shadow: inset 0 0 10px #ff00ff20, 0 0 10px #ff00ff20; }
}
`;

function TerminalLine({ text, delay = 0 }: { text: string; delay?: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!visible) return null;
  return (
    <div style={{ fontFamily: "'Fira Code', monospace", fontSize: "0.85rem", color: "#00fff5", marginBottom: "4px" }}>
      <span style={{ color: "#ff00ff" }}>{">"}</span> {text}
    </div>
  );
}

function ProductNode({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={`/products/${product.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        border: `1px solid ${hovered ? "#ff00ff" : "#00fff530"}`,
        background: hovered ? "#00fff508" : "#0a0a0f",
        padding: "0",
        textDecoration: "none",
        transition: "all 0.3s ease",
        position: "relative",
        overflow: "hidden",
        animation: hovered ? "neon-border 2s infinite" : "none",
      }}
    >
      {/* Scanline overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none",
        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, #00fff505 2px, #00fff505 4px)",
      }} />

      {/* Image */}
      <div style={{ height: "200px", overflow: "hidden", position: "relative", borderBottom: "1px solid #00fff520" }}>
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.name}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              filter: hovered ? "hue-rotate(180deg) saturate(1.5)" : "saturate(0.7) brightness(0.8)",
              transition: "filter 0.5s ease",
            }}
          />
        ) : (
          <div style={{
            width: "100%", height: "100%",
            background: "linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Share Tech Mono', monospace", color: "#00fff540", fontSize: "0.7rem",
          }}>
            [NO_IMAGE_DATA]
          </div>
        )}
        {/* Index overlay */}
        <div style={{
          position: "absolute", top: "8px", left: "8px",
          fontFamily: "'Fira Code', monospace", fontSize: "0.65rem",
          color: "#ff00ff", background: "#0a0a0fe0", padding: "2px 8px",
          border: "1px solid #ff00ff40",
        }}>
          #{String(index + 1).padStart(3, "0")}
        </div>
        {product.discount_percent && product.discount_percent > 0 && (
          <div style={{
            position: "absolute", top: "8px", right: "8px",
            fontFamily: "'Fira Code', monospace", fontSize: "0.7rem",
            color: "#0a0a0f", background: "#00fff5", padding: "2px 8px",
          }}>
            -{product.discount_percent}%
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "16px" }}>
        <div style={{
          fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem",
          color: "#00fff560", marginBottom: "6px", letterSpacing: "2px",
        }}>
          {product.category?.name?.toUpperCase() || "UNCATEGORIZED"}
        </div>
        <h3 style={{
          fontFamily: "'Fira Code', monospace", fontSize: "0.95rem",
          color: "#e0e0e0", margin: "0 0 12px 0", fontWeight: 500,
          lineHeight: 1.4,
        }}>
          {product.name}
        </h3>
        <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
          <span style={{
            fontFamily: "'Fira Code', monospace", fontSize: "1.1rem",
            color: "#00fff5", fontWeight: 700,
          }}>
            ${product.sale_price?.toLocaleString()}
          </span>
          {product.regular_price > product.sale_price && (
            <span style={{
              fontFamily: "'Share Tech Mono', monospace", fontSize: "0.75rem",
              color: "#ff00ff60", textDecoration: "line-through",
            }}>
              ${product.regular_price?.toLocaleString()}
            </span>
          )}
        </div>
        {!product.in_stock && (
          <div style={{
            marginTop: "8px", fontFamily: "'Fira Code', monospace", fontSize: "0.7rem",
            color: "#ff0040", letterSpacing: "2px",
          }}>
            [OUT_OF_STOCK]
          </div>
        )}
      </div>
    </Link>
  );
}

export function HomePage() {
  const { data: productsData, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const [email, setEmail] = useState("");
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const products = productsData?.data?.slice(0, 8) ?? [];
  const posts = blogData?.data ?? [];

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#e0e0e0", fontFamily: "'Fira Code', monospace" }}>
      <style>{glitchKeyframes}</style>
      <Header />

      {/* === HERO: Terminal Interface === */}
      <section style={{
        minHeight: "90vh", display: "flex", alignItems: "center", position: "relative",
        overflow: "hidden", padding: "0 24px",
      }}>
        {/* Background grid */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.05,
          backgroundImage: "linear-gradient(#00fff5 1px, transparent 1px), linear-gradient(90deg, #00fff5 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        {/* Moving scanline */}
        <div style={{
          position: "absolute", left: 0, right: 0, height: "2px",
          background: "linear-gradient(90deg, transparent, #00fff540, transparent)",
          animation: "scanline 4s linear infinite",
          zIndex: 1,
        }} />

        <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", position: "relative", zIndex: 2 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
            {/* Left: Terminal */}
            <div>
              <div style={{
                border: "1px solid #00fff530", background: "#0d0d12", padding: "0",
                boxShadow: "0 0 30px #00fff510",
              }}>
                {/* Terminal header */}
                <div style={{
                  display: "flex", alignItems: "center", gap: "8px", padding: "10px 16px",
                  borderBottom: "1px solid #00fff520", background: "#0a0a0f",
                }}>
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ff0040" }} />
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ffaa00" }} />
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#00ff88" }} />
                  <span style={{ marginLeft: "12px", color: "#00fff560", fontSize: "0.7rem", fontFamily: "'Share Tech Mono', monospace" }}>
                    diffsome@mainframe:~$
                  </span>
                </div>
                {/* Terminal body */}
                <div style={{ padding: "20px", minHeight: "260px" }}>
                  <TerminalLine text="Initializing Diffsome Protocol..." delay={200} />
                  <TerminalLine text="Loading digital marketplace..." delay={600} />
                  <TerminalLine text={`System time: ${time.toISOString()}`} delay={1000} />
                  <TerminalLine text="STATUS: All systems operational" delay={1400} />
                  <TerminalLine text="Awaiting user input_" delay={1800} />
                </div>
              </div>
            </div>

            {/* Right: Hero text */}
            <div>
              <div style={{
                fontSize: "0.75rem", color: "#ff00ff", letterSpacing: "6px",
                fontFamily: "'Share Tech Mono', monospace", marginBottom: "20px",
              }}>
                DIGITAL MARKETPLACE v2.0
              </div>
              <h1 style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 700,
                lineHeight: 1.1, margin: "0 0 24px 0",
                background: "linear-gradient(135deg, #00fff5, #ff00ff)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                animation: "flicker 4s infinite",
              }}>
                THE FUTURE
                <br />IS NOW
              </h1>
              <p style={{
                color: "#a0a0b0", fontSize: "0.9rem", lineHeight: 1.8,
                fontFamily: "'Share Tech Mono', monospace", maxWidth: "400px", marginBottom: "32px",
              }}>
                Explore our curated collection of premium digital goods. Every pixel crafted, every detail engineered.
              </p>
              <div style={{ display: "flex", gap: "16px" }}>
                <Link to="/products" style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  padding: "12px 28px", background: "transparent",
                  border: "1px solid #00fff5", color: "#00fff5",
                  textDecoration: "none", fontFamily: "'Fira Code', monospace",
                  fontSize: "0.85rem", letterSpacing: "2px",
                  transition: "all 0.3s", animation: "pulse-glow 3s infinite",
                }}>
                  BROWSE_PRODUCTS {">>"}
                </Link>
                <Link to="/blog" style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  padding: "12px 28px", background: "transparent",
                  border: "1px solid #ff00ff40", color: "#ff00ff",
                  textDecoration: "none", fontFamily: "'Fira Code', monospace",
                  fontSize: "0.85rem", letterSpacing: "2px",
                  transition: "all 0.3s",
                }}>
                  DATA_FEED {">>"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === PRODUCTS: Digital Marketplace Grid === */}
      <section style={{ padding: "100px 24px", position: "relative" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "50px" }}>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, #00fff5, transparent)" }} />
            <div>
              <div style={{
                fontSize: "0.65rem", color: "#ff00ff", letterSpacing: "6px",
                fontFamily: "'Share Tech Mono', monospace", marginBottom: "8px",
              }}>
                // PRODUCT_DATABASE
              </div>
              <h2 style={{
                fontSize: "2rem", fontWeight: 600, margin: 0, color: "#e0e0e0",
              }}>
                Featured <span style={{ color: "#00fff5" }}>Nodes</span>
              </h2>
            </div>
          </div>

          {productsLoading ? (
            <div style={{
              display: "flex", justifyContent: "center", padding: "80px 0",
              fontFamily: "'Share Tech Mono', monospace", color: "#00fff560",
              fontSize: "0.85rem", letterSpacing: "4px",
            }}>
              LOADING_DATA...
            </div>
          ) : (
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2px",
            }}>
              {products.map((product: Product, i: number) => (
                <ProductNode key={product.id} product={product} index={i} />
              ))}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <Link to="/products" style={{
              fontFamily: "'Fira Code', monospace", fontSize: "0.8rem",
              color: "#00fff5", textDecoration: "none", letterSpacing: "3px",
              borderBottom: "1px solid #00fff530", paddingBottom: "4px",
            }}>
              VIEW_ALL_PRODUCTS {">>>"}
            </Link>
          </div>
        </div>
      </section>

      {/* === BLOG: Data Feed === */}
      <section style={{
        padding: "100px 24px", position: "relative",
        background: "linear-gradient(180deg, #0a0a0f 0%, #0d0a1a 50%, #0a0a0f 100%)",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "50px" }}>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, #ff00ff, transparent)" }} />
            <div>
              <div style={{
                fontSize: "0.65rem", color: "#00fff5", letterSpacing: "6px",
                fontFamily: "'Share Tech Mono', monospace", marginBottom: "8px",
              }}>
                // DATA_FEED
              </div>
              <h2 style={{ fontSize: "2rem", fontWeight: 600, margin: 0, color: "#e0e0e0" }}>
                Latest <span style={{ color: "#ff00ff" }}>Transmissions</span>
              </h2>
            </div>
          </div>

          {blogLoading ? (
            <div style={{
              display: "flex", justifyContent: "center", padding: "80px 0",
              fontFamily: "'Share Tech Mono', monospace", color: "#ff00ff60",
              fontSize: "0.85rem", letterSpacing: "4px",
            }}>
              DECRYPTING_FEED...
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {posts.map((post: any, i: number) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  style={{
                    display: "grid", gridTemplateColumns: "80px 1fr auto",
                    gap: "24px", alignItems: "center",
                    padding: "24px", border: "1px solid #ff00ff15",
                    background: "#0a0a0f", textDecoration: "none",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#ff00ff60";
                    (e.currentTarget as HTMLElement).style.background = "#ff00ff08";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#ff00ff15";
                    (e.currentTarget as HTMLElement).style.background = "#0a0a0f";
                  }}
                >
                  <div style={{
                    fontFamily: "'Fira Code', monospace", fontSize: "2rem",
                    color: "#ff00ff30", fontWeight: 700,
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <div style={{
                      fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem",
                      color: "#00fff560", letterSpacing: "3px", marginBottom: "8px",
                    }}>
                      {post.category?.name?.toUpperCase() || "GENERAL"} // {new Date(post.created_at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </div>
                    <h3 style={{
                      fontFamily: "'Fira Code', monospace", fontSize: "1.1rem",
                      color: "#e0e0e0", margin: "0 0 6px 0", fontWeight: 500,
                    }}>
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p style={{
                        fontFamily: "'Share Tech Mono', monospace", fontSize: "0.8rem",
                        color: "#707080", margin: 0, lineHeight: 1.6,
                        maxWidth: "600px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      }}>
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <div style={{
                    fontFamily: "'Fira Code', monospace", fontSize: "0.75rem",
                    color: "#00fff540",
                  }}>
                    {">>"}
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <Link to="/blog" style={{
              fontFamily: "'Fira Code', monospace", fontSize: "0.8rem",
              color: "#ff00ff", textDecoration: "none", letterSpacing: "3px",
              borderBottom: "1px solid #ff00ff30", paddingBottom: "4px",
            }}>
              ACCESS_FULL_FEED {">>>"}
            </Link>
          </div>
        </div>
      </section>

      {/* === CTA: Subscribe / Connect === */}
      <section style={{ padding: "100px 24px", position: "relative" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <div style={{
            border: "1px solid #00fff520", padding: "60px 40px",
            background: "#0d0d12", position: "relative",
          }}>
            {/* Corner accents */}
            <div style={{ position: "absolute", top: "-1px", left: "-1px", width: "20px", height: "20px", borderTop: "2px solid #00fff5", borderLeft: "2px solid #00fff5" }} />
            <div style={{ position: "absolute", top: "-1px", right: "-1px", width: "20px", height: "20px", borderTop: "2px solid #ff00ff", borderRight: "2px solid #ff00ff" }} />
            <div style={{ position: "absolute", bottom: "-1px", left: "-1px", width: "20px", height: "20px", borderBottom: "2px solid #ff00ff", borderLeft: "2px solid #ff00ff" }} />
            <div style={{ position: "absolute", bottom: "-1px", right: "-1px", width: "20px", height: "20px", borderBottom: "2px solid #00fff5", borderRight: "2px solid #00fff5" }} />

            <div style={{
              fontFamily: "'Share Tech Mono', monospace", fontSize: "0.7rem",
              color: "#ff00ff", letterSpacing: "6px", marginBottom: "16px",
            }}>
              // JOIN_THE_NETWORK
            </div>
            <h2 style={{
              fontFamily: "'Fira Code', monospace", fontSize: "1.8rem",
              fontWeight: 600, color: "#e0e0e0", margin: "0 0 16px 0",
            }}>
              Stay <span style={{ color: "#00fff5" }}>Connected</span>
            </h2>
            <p style={{
              fontFamily: "'Share Tech Mono', monospace", fontSize: "0.85rem",
              color: "#707080", lineHeight: 1.8, marginBottom: "32px",
            }}>
              Subscribe to our data feed. Get early access to new products, exclusive drops, and system updates.
            </p>
            <div style={{ display: "flex", gap: "0", maxWidth: "480px", margin: "0 auto" }}>
              <input
                type="email"
                placeholder="enter_email@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1, padding: "14px 18px", background: "#0a0a0f",
                  border: "1px solid #00fff530", borderRight: "none",
                  color: "#00fff5", fontFamily: "'Fira Code', monospace",
                  fontSize: "0.8rem", outline: "none",
                }}
              />
              <button style={{
                padding: "14px 24px", background: "#00fff5",
                border: "1px solid #00fff5", color: "#0a0a0f",
                fontFamily: "'Fira Code', monospace", fontSize: "0.8rem",
                fontWeight: 600, cursor: "pointer", letterSpacing: "1px",
              }}>
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
