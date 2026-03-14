import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import type { Product } from "@diffsome/sdk";

const brutalistStyles = `
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Archivo+Black&display=swap');

@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes stamp {
  0% { transform: scale(1.8) rotate(-5deg); opacity: 0; }
  60% { transform: scale(1.05) rotate(-2deg); opacity: 1; }
  100% { transform: scale(1) rotate(-3deg); opacity: 1; }
}

@keyframes shake {
  0%, 100% { transform: translate(0); }
  25% { transform: translate(-2px, 1px); }
  50% { transform: translate(1px, -2px); }
  75% { transform: translate(-1px, 2px); }
}

@keyframes underline-grow {
  from { width: 0; }
  to { width: 100%; }
}
`;

const ACCENT = "#FF2D00";

function ProductBlock({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={`/products/${product.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        border: "4px solid #000",
        background: hovered ? "#000" : "#fff",
        color: hovered ? "#fff" : "#000",
        textDecoration: "none",
        transition: "all 0.15s ease",
        position: "relative",
        transform: hovered ? "translate(-4px, -4px)" : "none",
        boxShadow: hovered ? "4px 4px 0 #000" : "none",
      }}
    >
      {/* Number stamp */}
      <div style={{
        position: "absolute", top: "-12px", left: "-12px", zIndex: 3,
        width: "48px", height: "48px", background: ACCENT, color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Archivo Black', sans-serif", fontSize: "1.2rem",
        border: "4px solid #000",
      }}>
        {index + 1}
      </div>

      {/* Image */}
      <div style={{
        height: "220px", overflow: "hidden", borderBottom: "4px solid #000",
        position: "relative",
      }}>
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.name}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              filter: hovered ? "grayscale(0) contrast(1.1)" : "grayscale(100%) contrast(1.2)",
              transition: "filter 0.3s",
              mixBlendMode: hovered ? "normal" : "multiply",
            }}
          />
        ) : (
          <div style={{
            width: "100%", height: "100%", display: "flex",
            alignItems: "center", justifyContent: "center",
            background: "#e0e0e0",
            fontFamily: "'Space Mono', monospace", fontSize: "0.8rem",
            textTransform: "uppercase", letterSpacing: "3px",
          }}>
            No Image
          </div>
        )}
        {!product.in_stock && (
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%) rotate(-12deg)",
            fontFamily: "'Archivo Black', sans-serif", fontSize: "1.5rem",
            color: ACCENT, border: `4px solid ${ACCENT}`, padding: "8px 20px",
            background: "#ffffffe0", letterSpacing: "4px",
          }}>
            SOLD OUT
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "20px" }}>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: "0.65rem",
          textTransform: "uppercase", letterSpacing: "4px",
          marginBottom: "8px", opacity: 0.5,
        }}>
          {product.category?.name || "General"}
        </div>
        <h3 style={{
          fontFamily: "'Archivo Black', sans-serif", fontSize: "1.1rem",
          margin: "0 0 16px 0", lineHeight: 1.3, textTransform: "uppercase",
        }}>
          {product.name}
        </h3>
        <div style={{
          display: "flex", alignItems: "baseline", gap: "12px",
          fontFamily: "'Space Mono', monospace",
        }}>
          <span style={{ fontSize: "1.4rem", fontWeight: 700 }}>
            ${product.sale_price?.toLocaleString()}
          </span>
          {product.regular_price > product.sale_price && (
            <span style={{
              fontSize: "0.85rem", textDecoration: "line-through",
              opacity: 0.4,
            }}>
              ${product.regular_price?.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export function HomePage() {
  const { data: productsData, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const [email, setEmail] = useState("");

  const products = productsData?.data?.slice(0, 6) ?? [];
  const posts = blogData?.data ?? [];

  return (
    <div style={{ background: "#fff", minHeight: "100vh", color: "#000", fontFamily: "'Space Mono', monospace" }}>
      <style>{brutalistStyles}</style>
      <Header />

      {/* === HERO: Massive Typography === */}
      <section style={{
        minHeight: "85vh", display: "flex", flexDirection: "column",
        justifyContent: "center", position: "relative",
        borderBottom: "4px solid #000", overflow: "hidden",
      }}>
        {/* Marquee banner */}
        <div style={{
          position: "absolute", top: "0", left: 0, right: 0,
          background: "#000", color: "#fff", padding: "10px 0",
          overflow: "hidden", whiteSpace: "nowrap", borderBottom: "4px solid #000",
        }}>
          <div style={{ display: "inline-block", animation: "marquee 20s linear infinite" }}>
            <span style={{
              fontFamily: "'Space Mono', monospace", fontSize: "0.75rem",
              letterSpacing: "4px", textTransform: "uppercase",
            }}>
              {"NO FRILLS / NO NONSENSE / JUST PRODUCTS / RAW & UNFILTERED / "}
              {"NO FRILLS / NO NONSENSE / JUST PRODUCTS / RAW & UNFILTERED / "}
            </span>
          </div>
        </div>

        <div style={{ padding: "0 40px", maxWidth: "1400px", margin: "0 auto", width: "100%" }}>
          <h1 style={{
            fontFamily: "'Archivo Black', sans-serif",
            fontSize: "clamp(4rem, 12vw, 10rem)",
            lineHeight: 0.9, margin: "0 0 30px 0",
            textTransform: "uppercase", letterSpacing: "-4px",
          }}>
            BUY<br />
            <span style={{ WebkitTextStroke: "3px #000", WebkitTextFillColor: "transparent" }}>
              THINGS
            </span>
            <span style={{ color: ACCENT }}>.</span>
          </h1>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "40px" }}>
            <p style={{
              fontFamily: "'Space Mono', monospace", fontSize: "1rem",
              lineHeight: 1.8, maxWidth: "500px", margin: 0,
              borderLeft: `4px solid ${ACCENT}`, paddingLeft: "20px",
            }}>
              We sell products. You buy them. No flashy animations, no smooth gradients, no rounded corners.
              Just honest goods at honest prices.
            </p>

            <Link to="/products" style={{
              display: "inline-block", padding: "20px 40px",
              background: "#000", color: "#fff", border: "4px solid #000",
              fontFamily: "'Archivo Black', sans-serif", fontSize: "1.2rem",
              textDecoration: "none", textTransform: "uppercase",
              letterSpacing: "3px", transition: "all 0.15s",
              whiteSpace: "nowrap",
            }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = ACCENT;
                el.style.borderColor = ACCENT;
                el.style.transform = "translate(-4px, -4px)";
                el.style.boxShadow = "4px 4px 0 #000";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "#000";
                el.style.borderColor = "#000";
                el.style.transform = "none";
                el.style.boxShadow = "none";
              }}
            >
              SHOP NOW
            </Link>
          </div>
        </div>

        {/* Diagonal accent */}
        <div style={{
          position: "absolute", bottom: 0, right: 0,
          width: "300px", height: "300px",
          background: ACCENT, clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
        }} />
      </section>

      {/* === PRODUCTS: Raw Grid === */}
      <section style={{ padding: "80px 40px", borderBottom: "4px solid #000" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "flex-end",
            marginBottom: "50px", borderBottom: "4px solid #000", paddingBottom: "20px",
          }}>
            <div>
              <div style={{
                fontFamily: "'Space Mono', monospace", fontSize: "0.7rem",
                letterSpacing: "6px", textTransform: "uppercase",
                color: ACCENT, marginBottom: "8px",
              }}>
                Section 01
              </div>
              <h2 style={{
                fontFamily: "'Archivo Black', sans-serif", fontSize: "3rem",
                margin: 0, textTransform: "uppercase", letterSpacing: "-2px",
              }}>
                PRODUCTS
              </h2>
            </div>
            <Link to="/products" style={{
              fontFamily: "'Space Mono', monospace", fontSize: "0.8rem",
              color: "#000", textTransform: "uppercase", letterSpacing: "3px",
              textDecoration: "none", borderBottom: "2px solid #000",
              paddingBottom: "4px",
            }}>
              View All
            </Link>
          </div>

          {productsLoading ? (
            <div style={{
              padding: "80px 0", textAlign: "center",
              fontFamily: "'Archivo Black', sans-serif", fontSize: "2rem",
              textTransform: "uppercase",
            }}>
              LOADING...
            </div>
          ) : (
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
              gap: "30px",
            }}>
              {products.map((product: Product, i: number) => (
                <ProductBlock key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* === BLOG: Stacked Blocks === */}
      <section style={{ padding: "80px 40px", borderBottom: "4px solid #000" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "flex-end",
            marginBottom: "50px", borderBottom: "4px solid #000", paddingBottom: "20px",
          }}>
            <div>
              <div style={{
                fontFamily: "'Space Mono', monospace", fontSize: "0.7rem",
                letterSpacing: "6px", textTransform: "uppercase",
                color: ACCENT, marginBottom: "8px",
              }}>
                Section 02
              </div>
              <h2 style={{
                fontFamily: "'Archivo Black', sans-serif", fontSize: "3rem",
                margin: 0, textTransform: "uppercase", letterSpacing: "-2px",
              }}>
                WORDS
              </h2>
            </div>
            <Link to="/blog" style={{
              fontFamily: "'Space Mono', monospace", fontSize: "0.8rem",
              color: "#000", textTransform: "uppercase", letterSpacing: "3px",
              textDecoration: "none", borderBottom: "2px solid #000",
              paddingBottom: "4px",
            }}>
              Read All
            </Link>
          </div>

          {blogLoading ? (
            <div style={{
              padding: "80px 0", textAlign: "center",
              fontFamily: "'Archivo Black', sans-serif", fontSize: "2rem",
              textTransform: "uppercase",
            }}>
              LOADING...
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {posts.map((post: any, i: number) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "100px 1fr 200px",
                    gap: "0",
                    border: "4px solid #000",
                    borderBottom: i < posts.length - 1 ? "none" : "4px solid #000",
                    textDecoration: "none", color: "#000",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.background = "#000";
                    el.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.background = "#fff";
                    el.style.color = "#000";
                  }}
                >
                  {/* Number */}
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "center",
                    borderRight: "4px solid #000", padding: "30px 0",
                    fontFamily: "'Archivo Black', sans-serif", fontSize: "2.5rem",
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  {/* Content */}
                  <div style={{ padding: "30px", borderRight: "4px solid #000" }}>
                    <div style={{
                      fontFamily: "'Space Mono', monospace", fontSize: "0.65rem",
                      textTransform: "uppercase", letterSpacing: "4px",
                      marginBottom: "10px", opacity: 0.5,
                    }}>
                      {post.category?.name || "Article"} / {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </div>
                    <h3 style={{
                      fontFamily: "'Archivo Black', sans-serif", fontSize: "1.4rem",
                      margin: "0 0 8px 0", textTransform: "uppercase",
                      lineHeight: 1.2, letterSpacing: "-0.5px",
                    }}>
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p style={{
                        fontFamily: "'Space Mono', monospace", fontSize: "0.8rem",
                        margin: 0, lineHeight: 1.6, opacity: 0.7,
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                        maxWidth: "500px",
                      }}>
                        {post.excerpt}
                      </p>
                    )}
                  </div>

                  {/* Arrow */}
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'Archivo Black', sans-serif", fontSize: "2rem",
                  }}>
                    {"\u2192"}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* === CTA: Raw Subscribe Block === */}
      <section style={{ padding: "80px 40px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            border: "4px solid #000",
          }}>
            {/* Left */}
            <div style={{
              background: "#000", color: "#fff", padding: "60px 50px",
              borderRight: "4px solid #000",
            }}>
              <h2 style={{
                fontFamily: "'Archivo Black', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                margin: "0 0 20px 0", textTransform: "uppercase",
                lineHeight: 1, letterSpacing: "-2px",
              }}>
                GET<br />
                <span style={{ color: ACCENT }}>UPDATES</span>
              </h2>
              <p style={{
                fontFamily: "'Space Mono', monospace", fontSize: "0.85rem",
                lineHeight: 1.8, opacity: 0.7,
              }}>
                No spam. No fluff. Just product drops and blog posts, straight to your inbox.
              </p>
            </div>

            {/* Right */}
            <div style={{
              display: "flex", flexDirection: "column",
              justifyContent: "center", padding: "60px 50px",
            }}>
              <div style={{
                fontFamily: "'Space Mono', monospace", fontSize: "0.7rem",
                letterSpacing: "4px", textTransform: "uppercase",
                marginBottom: "20px", opacity: 0.5,
              }}>
                Your Email
              </div>
              <input
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  padding: "16px 20px", border: "4px solid #000",
                  background: "#fff", fontFamily: "'Space Mono', monospace",
                  fontSize: "1rem", outline: "none", marginBottom: "16px",
                  width: "100%", boxSizing: "border-box",
                }}
              />
              <button style={{
                padding: "16px 20px", border: "4px solid #000",
                background: ACCENT, color: "#fff",
                fontFamily: "'Archivo Black', sans-serif", fontSize: "1rem",
                textTransform: "uppercase", letterSpacing: "3px",
                cursor: "pointer", width: "100%",
                transition: "all 0.15s",
              }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translate(-3px, -3px)";
                  el.style.boxShadow = "3px 3px 0 #000";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "none";
                  el.style.boxShadow = "none";
                }}
              >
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
