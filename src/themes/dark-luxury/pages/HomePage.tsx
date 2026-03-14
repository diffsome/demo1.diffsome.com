import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import type { Product } from "@diffsome/sdk";

const luxuryStyles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap');

@keyframes fade-up {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes reveal-line {
  from { width: 0; }
  to { width: 60px; }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes subtle-zoom {
  from { transform: scale(1); }
  to { transform: scale(1.05); }
}

@keyframes gold-pulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
}
`;

const GOLD = "#d4a853";
const GOLD_LIGHT = "#e8c97a";
const DARK = "#0d0d0d";
const DARK_CARD = "#141414";

function LuxuryProductCard({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={`/products/${product.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        textDecoration: "none",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        animation: `fade-up 0.6s ease ${index * 0.1}s both`,
      }}
    >
      {/* Image */}
      <div style={{
        height: "380px", overflow: "hidden", position: "relative",
        marginBottom: "24px",
      }}>
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.name}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              transition: "transform 0.8s cubic-bezier(0.25, 0, 0.25, 1)",
              transform: hovered ? "scale(1.06)" : "scale(1)",
            }}
          />
        ) : (
          <div style={{
            width: "100%", height: "100%",
            background: `linear-gradient(135deg, ${DARK_CARD} 0%, #1a1a1a 100%)`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem",
              color: "#ffffff20", fontStyle: "italic",
            }}>
              Image Coming Soon
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(180deg, transparent 50%, ${DARK}e0 100%)`,
          opacity: hovered ? 1 : 0.6,
          transition: "opacity 0.5s ease",
        }} />

        {/* Quick view button */}
        <div style={{
          position: "absolute", bottom: "20px", left: "50%",
          transform: `translateX(-50%) translateY(${hovered ? "0" : "20px"})`,
          opacity: hovered ? 1 : 0,
          transition: "all 0.4s ease",
        }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem",
            letterSpacing: "4px", textTransform: "uppercase",
            color: GOLD, borderBottom: `1px solid ${GOLD}40`,
            paddingBottom: "4px",
          }}>
            Discover
          </span>
        </div>

        {/* Discount badge */}
        {product.discount_percent && product.discount_percent > 0 && (
          <div style={{
            position: "absolute", top: "20px", right: "20px",
            fontFamily: "'Cormorant Garamond', serif", fontSize: "0.8rem",
            color: GOLD, letterSpacing: "2px",
            background: `${DARK}d0`, padding: "6px 14px",
            border: `1px solid ${GOLD}30`,
          }}>
            -{product.discount_percent}%
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ textAlign: "center" }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: "0.7rem",
          letterSpacing: "4px", textTransform: "uppercase",
          color: GOLD, marginBottom: "10px", fontWeight: 300,
        }}>
          {product.category?.name || "Collection"}
        </div>
        <h3 style={{
          fontFamily: "'Playfair Display', serif", fontSize: "1.2rem",
          fontWeight: 400, margin: "0 0 14px 0", lineHeight: 1.4,
          letterSpacing: "1px",
        }}>
          {product.name}
        </h3>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: "14px" }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem",
            fontWeight: 300, color: "#fff", letterSpacing: "2px",
          }}>
            ${product.sale_price?.toLocaleString()}
          </span>
          {product.regular_price > product.sale_price && (
            <span style={{
              fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem",
              color: "#ffffff40", textDecoration: "line-through",
              fontWeight: 300,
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
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 3 });
  const [email, setEmail] = useState("");

  const products = productsData?.data?.slice(0, 8) ?? [];
  const posts = blogData?.data ?? [];

  return (
    <div style={{
      background: DARK, minHeight: "100vh", color: "#fff",
      fontFamily: "'Cormorant Garamond', serif",
    }}>
      <style>{luxuryStyles}</style>
      <Header />

      {/* === HERO: Cinematic Full-width === */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        justifyContent: "center", position: "relative", overflow: "hidden",
      }}>
        {/* Background pattern */}
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at 50% 30%, ${GOLD}08 0%, transparent 60%)`,
        }} />

        {/* Subtle gold lines */}
        <div style={{
          position: "absolute", top: "50%", left: 0, right: 0,
          height: "1px", background: `linear-gradient(90deg, transparent, ${GOLD}15, transparent)`,
        }} />

        <div style={{
          position: "relative", zIndex: 2, textAlign: "center",
          maxWidth: "900px", padding: "0 40px",
          animation: "fade-up 1s ease both",
        }}>
          {/* Top ornament */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: "20px", marginBottom: "40px",
          }}>
            <div style={{ width: "60px", height: "1px", background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
            <span style={{
              fontFamily: "'Cormorant Garamond', serif", fontSize: "0.75rem",
              letterSpacing: "8px", textTransform: "uppercase",
              color: GOLD, fontWeight: 300,
            }}>
              Curated Excellence
            </span>
            <div style={{ width: "60px", height: "1px", background: `linear-gradient(270deg, transparent, ${GOLD})` }} />
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(3rem, 7vw, 6rem)",
            fontWeight: 400, lineHeight: 1.1, margin: "0 0 32px 0",
            letterSpacing: "2px",
          }}>
            Redefining
            <br />
            <em style={{
              fontStyle: "italic", fontWeight: 400,
              background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT}, ${GOLD})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Modern Luxury
            </em>
          </h1>

          <p style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem",
            fontWeight: 300, lineHeight: 2, color: "#ffffff80",
            maxWidth: "550px", margin: "0 auto 50px auto",
            letterSpacing: "0.5px",
          }}>
            Discover a world where craftsmanship meets artistry. Every piece in our collection tells a story of uncompromising quality.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "24px" }}>
            <Link to="/products" style={{
              display: "inline-flex", alignItems: "center",
              padding: "16px 44px",
              background: "transparent",
              border: `1px solid ${GOLD}`,
              color: GOLD,
              fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem",
              letterSpacing: "5px", textTransform: "uppercase",
              textDecoration: "none", fontWeight: 400,
              transition: "all 0.5s ease",
            }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = GOLD;
                el.style.color = DARK;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "transparent";
                el.style.color = GOLD;
              }}
            >
              Explore Collection
            </Link>
            <Link to="/blog" style={{
              display: "inline-flex", alignItems: "center",
              padding: "16px 44px",
              background: "transparent",
              border: "1px solid #ffffff20",
              color: "#ffffff80",
              fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem",
              letterSpacing: "5px", textTransform: "uppercase",
              textDecoration: "none", fontWeight: 300,
              transition: "all 0.5s ease",
            }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "#ffffff60";
                el.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "#ffffff20";
                el.style.color = "#ffffff80";
              }}
            >
              Journal
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "0.65rem",
            letterSpacing: "4px", textTransform: "uppercase", color: "#ffffff30",
          }}>
            Scroll
          </span>
          <div style={{ width: "1px", height: "40px", background: `linear-gradient(180deg, ${GOLD}40, transparent)` }} />
        </div>
      </section>

      {/* === Divider === */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "0 40px",
      }}>
        <div style={{ flex: 1, height: "1px", background: `linear-gradient(90deg, transparent, ${GOLD}20)` }} />
        <div style={{
          width: "8px", height: "8px", transform: "rotate(45deg)",
          border: `1px solid ${GOLD}40`, margin: "0 20px",
        }} />
        <div style={{ flex: 1, height: "1px", background: `linear-gradient(270deg, transparent, ${GOLD}20)` }} />
      </div>

      {/* === PRODUCTS: Luxury Catalog === */}
      <section style={{ padding: "120px 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif", fontSize: "0.7rem",
              letterSpacing: "8px", textTransform: "uppercase",
              color: GOLD, fontWeight: 300, marginBottom: "20px",
            }}>
              The Collection
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 400, margin: "0 0 20px 0", letterSpacing: "2px",
            }}>
              Handpicked <em style={{ fontStyle: "italic" }}>Selections</em>
            </h2>
            <div style={{
              width: "60px", height: "1px", background: GOLD,
              margin: "0 auto", animation: "reveal-line 1s ease both",
            }} />
          </div>

          {productsLoading ? (
            <div style={{
              display: "flex", justifyContent: "center", padding: "80px 0",
              fontFamily: "'Cormorant Garamond', serif", color: GOLD,
              fontSize: "1rem", letterSpacing: "6px", fontWeight: 300,
            }}>
              Loading...
            </div>
          ) : (
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
              gap: "40px",
            }}>
              {products.map((product: Product, i: number) => (
                <LuxuryProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: "70px" }}>
            <Link to="/products" style={{
              fontFamily: "'Cormorant Garamond', serif", fontSize: "0.8rem",
              letterSpacing: "6px", textTransform: "uppercase",
              color: GOLD, textDecoration: "none", fontWeight: 300,
              borderBottom: `1px solid ${GOLD}30`, paddingBottom: "6px",
              transition: "border-color 0.3s",
            }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = GOLD)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${GOLD}30`)}
            >
              View Full Collection
            </Link>
          </div>
        </div>
      </section>

      {/* === BLOG: Editorial === */}
      <section style={{
        padding: "120px 40px",
        background: `linear-gradient(180deg, ${DARK} 0%, #111 50%, ${DARK} 100%)`,
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif", fontSize: "0.7rem",
              letterSpacing: "8px", textTransform: "uppercase",
              color: GOLD, fontWeight: 300, marginBottom: "20px",
            }}>
              The Journal
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 400, margin: "0 0 20px 0", letterSpacing: "2px",
            }}>
              Stories & <em style={{ fontStyle: "italic" }}>Insights</em>
            </h2>
            <div style={{
              width: "60px", height: "1px", background: GOLD,
              margin: "0 auto",
            }} />
          </div>

          {blogLoading ? (
            <div style={{
              display: "flex", justifyContent: "center", padding: "80px 0",
              fontFamily: "'Cormorant Garamond', serif", color: GOLD,
              fontSize: "1rem", letterSpacing: "6px", fontWeight: 300,
            }}>
              Loading...
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {posts.map((post: any, i: number) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  style={{
                    display: "grid",
                    gridTemplateColumns: post.featured_image ? "300px 1fr" : "1fr",
                    gap: "0",
                    textDecoration: "none", color: "#fff",
                    borderTop: `1px solid ${GOLD}15`,
                    borderBottom: i === posts.length - 1 ? `1px solid ${GOLD}15` : "none",
                    padding: "50px 0",
                    transition: "all 0.5s ease",
                    animation: `fade-up 0.6s ease ${i * 0.15}s both`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.paddingLeft = "20px";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.paddingLeft = "0";
                  }}
                >
                  {/* Image */}
                  {post.featured_image && (
                    <div style={{ overflow: "hidden", marginRight: "40px" }}>
                      <img
                        src={post.featured_image}
                        alt={post.title}
                        style={{
                          width: "100%", height: "200px", objectFit: "cover",
                          transition: "transform 0.6s ease",
                        }}
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <div style={{
                      display: "flex", alignItems: "center", gap: "16px",
                      marginBottom: "16px",
                    }}>
                      <span style={{
                        fontFamily: "'Cormorant Garamond', serif", fontSize: "0.7rem",
                        letterSpacing: "4px", textTransform: "uppercase",
                        color: GOLD, fontWeight: 300,
                      }}>
                        {post.category?.name || "Editorial"}
                      </span>
                      <div style={{ width: "30px", height: "1px", background: `${GOLD}30` }} />
                      <span style={{
                        fontFamily: "'Cormorant Garamond', serif", fontSize: "0.75rem",
                        color: "#ffffff40", fontWeight: 300,
                      }}>
                        {new Date(post.created_at).toLocaleDateString("en-US", {
                          month: "long", day: "numeric", year: "numeric",
                        })}
                      </span>
                    </div>

                    <h3 style={{
                      fontFamily: "'Playfair Display', serif", fontSize: "1.6rem",
                      fontWeight: 400, margin: "0 0 14px 0", lineHeight: 1.4,
                      letterSpacing: "1px",
                    }}>
                      {post.title}
                    </h3>

                    {post.excerpt && (
                      <p style={{
                        fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem",
                        color: "#ffffff50", fontWeight: 300, lineHeight: 1.8,
                        margin: "0 0 20px 0", maxWidth: "600px",
                      }}>
                        {post.excerpt}
                      </p>
                    )}

                    <span style={{
                      fontFamily: "'Cormorant Garamond', serif", fontSize: "0.75rem",
                      letterSpacing: "4px", textTransform: "uppercase",
                      color: GOLD, fontWeight: 300,
                    }}>
                      Read More
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: "60px" }}>
            <Link to="/blog" style={{
              fontFamily: "'Cormorant Garamond', serif", fontSize: "0.8rem",
              letterSpacing: "6px", textTransform: "uppercase",
              color: GOLD, textDecoration: "none", fontWeight: 300,
              borderBottom: `1px solid ${GOLD}30`, paddingBottom: "6px",
            }}>
              All Stories
            </Link>
          </div>
        </div>
      </section>

      {/* === CTA: Elegant Subscribe === */}
      <section style={{ padding: "120px 40px" }}>
        <div style={{
          maxWidth: "700px", margin: "0 auto", textAlign: "center",
          position: "relative",
        }}>
          {/* Gold corner ornaments */}
          <div style={{ position: "absolute", top: "-20px", left: "-20px", width: "40px", height: "40px", borderTop: `1px solid ${GOLD}30`, borderLeft: `1px solid ${GOLD}30` }} />
          <div style={{ position: "absolute", top: "-20px", right: "-20px", width: "40px", height: "40px", borderTop: `1px solid ${GOLD}30`, borderRight: `1px solid ${GOLD}30` }} />
          <div style={{ position: "absolute", bottom: "-20px", left: "-20px", width: "40px", height: "40px", borderBottom: `1px solid ${GOLD}30`, borderLeft: `1px solid ${GOLD}30` }} />
          <div style={{ position: "absolute", bottom: "-20px", right: "-20px", width: "40px", height: "40px", borderBottom: `1px solid ${GOLD}30`, borderRight: `1px solid ${GOLD}30` }} />

          <div style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "0.7rem",
            letterSpacing: "8px", textTransform: "uppercase",
            color: GOLD, fontWeight: 300, marginBottom: "24px",
          }}>
            Stay Inspired
          </div>

          <h2 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "2.5rem",
            fontWeight: 400, margin: "0 0 20px 0", letterSpacing: "2px",
          }}>
            Join Our <em style={{ fontStyle: "italic" }}>Circle</em>
          </h2>

          <p style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem",
            color: "#ffffff50", fontWeight: 300, lineHeight: 2,
            marginBottom: "40px",
          }}>
            Receive exclusive previews, curated stories, and first access to new collections. A refined experience, delivered to your inbox.
          </p>

          <div style={{ display: "flex", gap: "0", maxWidth: "500px", margin: "0 auto" }}>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: 1, padding: "16px 24px",
                background: "transparent",
                border: `1px solid ${GOLD}30`, borderRight: "none",
                color: "#fff",
                fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem",
                fontWeight: 300, letterSpacing: "1px",
                outline: "none",
              }}
            />
            <button style={{
              padding: "16px 32px",
              background: GOLD,
              border: `1px solid ${GOLD}`,
              color: DARK,
              fontFamily: "'Cormorant Garamond', serif", fontSize: "0.8rem",
              fontWeight: 500, letterSpacing: "4px", textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = GOLD_LIGHT;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = GOLD;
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
