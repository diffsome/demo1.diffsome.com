import { Link } from "react-router-dom";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { useProducts, type Product } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { useState } from "react";

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@400;500;700&display=swap');`;

const c = {
  yellow: "#ffed00",
  hotPink: "#ff1493",
  blue: "#0066ff",
  lime: "#32cd32",
  black: "#111",
  white: "#fff",
  offWhite: "#f5f5f0",
};

function ComicShadow({ children, className = "", style = {}, rotate = 0 }: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  rotate?: number;
}) {
  return (
    <div
      className={className}
      style={{
        border: "3px solid #111",
        boxShadow: "5px 5px 0 #111",
        transform: `rotate(${rotate}deg)`,
        transition: "transform 0.2s, box-shadow 0.2s",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function StickerBadge({ text, bg, rotate = -3 }: { text: string; bg: string; rotate?: number }) {
  return (
    <span
      className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1"
      style={{
        background: bg,
        border: "2px solid #111",
        boxShadow: "3px 3px 0 #111",
        transform: `rotate(${rotate}deg)`,
        fontFamily: "'Anton', sans-serif",
      }}
    >
      {text}
    </span>
  );
}

const halftone: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  opacity: 0.06,
  backgroundImage: `radial-gradient(circle, #111 1px, transparent 1px)`,
  backgroundSize: "8px 8px",
  pointerEvents: "none",
};

function ProductCard({ product, index }: { product: Product; index: number }) {
  const colors = [c.yellow, c.hotPink, c.blue, c.lime];
  const bg = colors[index % colors.length];
  const rotation = index % 2 === 0 ? -1.5 : 1.5;

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block retro-pop-up"
      style={{ animationDelay: `${index * 0.08}s`, fontFamily: "'DM Sans', sans-serif" }}
    >
      <ComicShadow
        className="overflow-hidden bg-white transition-transform group-hover:rotate-0 group-hover:scale-105"
        rotate={rotation}
      >
        <div className="relative">
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.name}
              className="w-full aspect-square object-cover"
            />
          ) : (
            <div
              className="w-full aspect-square flex items-center justify-center text-6xl"
              style={{ background: bg }}
            >
              &#9733;
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <div className="absolute top-3 right-3">
              <StickerBadge
                text={`${product.discount_percent}% OFF!`}
                bg={c.hotPink}
                rotate={8}
              />
            </div>
          )}
          {product.category && (
            <div className="absolute bottom-3 left-3">
              <StickerBadge text={product.category.name} bg={c.yellow} rotate={-4} />
            </div>
          )}
        </div>
        <div
          className="p-4"
          style={{ borderTop: "3px solid #111" }}
        >
          <h3
            className="text-lg font-bold truncate"
            style={{ fontFamily: "'Anton', sans-serif", letterSpacing: "0.02em" }}
          >
            {product.name}
          </h3>
          <div className="mt-1 flex items-center gap-2">
            {product.discount_percent && product.discount_percent > 0 ? (
              <>
                <span className="line-through text-sm" style={{ color: "#999" }}>
                  ${product.regular_price}
                </span>
                <span className="font-bold text-lg" style={{ color: c.hotPink }}>
                  ${product.sale_price}
                </span>
              </>
            ) : (
              <span className="font-bold text-lg">${product.sale_price}</span>
            )}
          </div>
        </div>
      </ComicShadow>
    </Link>
  );
}

export function HomePage() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const [email, setEmail] = useState("");

  const featuredProducts = Array.isArray(products) ? products.slice(0, 8) : [];
  const blogPosts = blogData?.data?.slice(0, 4) ?? [];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: c.offWhite }}>
      <style>{fonts}{`
        @keyframes retroPopUp {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes tickerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes retroPulse {
          0%, 100% { transform: scale(1) rotate(-2deg); }
          50% { transform: scale(1.05) rotate(1deg); }
        }
        .retro-pop-up { animation: retroPopUp 0.5s ease forwards; opacity: 0; }
        .retro-ticker { animation: tickerScroll 30s linear infinite; }
        .retro-pulse { animation: retroPulse 3s ease-in-out infinite; }
      `}</style>

      <Header />

      {/* Hero - Diagonal Split */}
      <section className="relative overflow-hidden" style={{ minHeight: "90vh" }}>
        {/* Diagonal background */}
        <div className="absolute inset-0" style={{ background: c.yellow }} />
        <div
          className="absolute inset-0"
          style={{
            background: c.blue,
            clipPath: "polygon(55% 0, 100% 0, 100% 100%, 35% 100%)",
          }}
        />
        <div style={halftone} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 min-h-[90vh] flex items-center">
          <div className="grid md:grid-cols-2 gap-12 items-center w-full">
            {/* Left side */}
            <div className="retro-pop-up">
              <StickerBadge text="NEW DROP!" bg={c.hotPink} rotate={-5} />
              <h1
                className="mt-6 text-6xl md:text-8xl leading-none uppercase"
                style={{ fontFamily: "'Anton', sans-serif", color: c.black }}
              >
                Bold.
                <br />
                Fresh.
                <br />
                <span style={{ color: c.hotPink, WebkitTextStroke: "3px #111" }}>Pop!</span>
              </h1>
              <p
                className="mt-6 text-lg max-w-md"
                style={{ color: "rgba(0,0,0,0.7)", lineHeight: 1.6 }}
              >
                No boring stuff here. Just the dopest products, wildest stories, and zero chill vibes. Ready to pop off?
              </p>
              <div className="mt-8 flex gap-4 flex-wrap">
                <Link to="/products">
                  <ComicShadow
                    style={{
                      background: c.hotPink,
                      color: c.white,
                      padding: "14px 32px",
                      fontFamily: "'Anton', sans-serif",
                      fontSize: "1.1rem",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                    }}
                  >
                    Shop Now &#8594;
                  </ComicShadow>
                </Link>
                <Link to="/blog">
                  <ComicShadow
                    style={{
                      background: c.white,
                      color: c.black,
                      padding: "14px 32px",
                      fontFamily: "'Anton', sans-serif",
                      fontSize: "1.1rem",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                    }}
                  >
                    Read More
                  </ComicShadow>
                </Link>
              </div>
            </div>

            {/* Right side - stacked comic panels */}
            <div className="hidden md:flex justify-center items-center relative">
              <div className="retro-pulse">
                <ComicShadow
                  style={{
                    width: 300,
                    height: 380,
                    background: c.lime,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                  rotate={3}
                >
                  <div style={halftone} />
                  <span
                    style={{
                      fontFamily: "'Anton', sans-serif",
                      fontSize: "6rem",
                      color: c.black,
                      position: "relative",
                      zIndex: 1,
                    }}
                  >
                    &#9889;
                  </span>
                </ComicShadow>
              </div>
              <ComicShadow
                style={{
                  position: "absolute",
                  top: "10%",
                  left: "5%",
                  width: 120,
                  height: 120,
                  background: c.hotPink,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                rotate={-8}
              >
                <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", color: c.white }}>
                  WOW
                </span>
              </ComicShadow>
              <ComicShadow
                style={{
                  position: "absolute",
                  bottom: "5%",
                  right: "5%",
                  width: 100,
                  height: 100,
                  background: c.yellow,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                }}
                rotate={5}
              >
                <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.5rem" }}>NEW</span>
              </ComicShadow>
            </div>
          </div>
        </div>
      </section>

      {/* News Ticker */}
      <div
        className="overflow-hidden py-3"
        style={{ background: c.black, borderTop: `4px solid ${c.hotPink}`, borderBottom: `4px solid ${c.hotPink}` }}
      >
        <div className="retro-ticker whitespace-nowrap flex">
          {Array(3)
            .fill(null)
            .map((_, i) => (
              <span key={i} className="inline-flex items-center gap-8 mx-8">
                <span style={{ color: c.yellow, fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", letterSpacing: "0.1em" }}>
                  &#9733; FREE SHIPPING ON ORDERS OVER $50
                </span>
                <span style={{ color: c.lime, fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", letterSpacing: "0.1em" }}>
                  &#9733; NEW ARRIVALS EVERY WEEK
                </span>
                <span style={{ color: c.hotPink, fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", letterSpacing: "0.1em" }}>
                  &#9733; JOIN THE POP CREW
                </span>
                <span style={{ color: c.blue, fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", letterSpacing: "0.1em" }}>
                  &#9733; BOLD CHOICES ONLY
                </span>
              </span>
            ))}
        </div>
      </div>

      {/* Products - Comic Grid */}
      <section className="py-24 px-6 relative" style={{ background: c.offWhite }}>
        <div style={halftone} />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <StickerBadge text="Hot Picks" bg={c.yellow} rotate={-3} />
            <h2
              className="mt-6 text-5xl md:text-6xl uppercase"
              style={{ fontFamily: "'Anton', sans-serif", color: c.black }}
            >
              What&apos;s Poppin&apos;
            </h2>
            <div
              className="mt-3 mx-auto"
              style={{ width: 100, height: 6, background: c.hotPink, border: "2px solid #111" }}
            />
          </div>

          {productsLoading ? (
            <div className="text-center py-20">
              <div className="retro-pulse inline-block text-6xl">&#9889;</div>
              <p className="mt-4 text-lg font-bold">Loading the heat...</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {featuredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}

          <div className="text-center mt-14">
            <Link to="/products">
              <ComicShadow
                style={{
                  display: "inline-block",
                  background: c.blue,
                  color: c.white,
                  padding: "14px 40px",
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "1.1rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                See All Products &#8594;
              </ComicShadow>
            </Link>
          </div>
        </div>
      </section>

      {/* Blog - Breaking News */}
      <section className="py-24 px-6 relative" style={{ background: c.yellow }}>
        <div style={halftone} />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="inline-block px-6 py-2 mb-4"
              style={{
                background: c.hotPink,
                color: c.white,
                fontFamily: "'Anton', sans-serif",
                fontSize: "0.9rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                border: "3px solid #111",
                boxShadow: "4px 4px 0 #111",
                transform: "rotate(-2deg)",
              }}
            >
              &#128240; Breaking News
            </div>
            <h2
              className="text-5xl md:text-6xl uppercase"
              style={{ fontFamily: "'Anton', sans-serif", color: c.black }}
            >
              The Daily Pop
            </h2>
          </div>

          {blogLoading ? (
            <div className="text-center py-16 font-bold">Loading headlines...</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts.map((post, i) => {
                const accents = [c.hotPink, c.blue, c.lime, c.yellow];
                const accent = accents[i % accents.length];
                const rotation = i % 2 === 0 ? -1 : 1;
                return (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className="group block retro-pop-up"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <ComicShadow
                      className="bg-white overflow-hidden transition-transform group-hover:rotate-0 group-hover:scale-[1.02]"
                      rotate={rotation}
                    >
                      <div className="flex">
                        <div
                          className="w-2 flex-shrink-0"
                          style={{ background: accent }}
                        />
                        <div className="p-6 flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            {post.category && (
                              <StickerBadge text={post.category.name} bg={accent} rotate={0} />
                            )}
                            <time
                              className="text-xs font-bold uppercase"
                              style={{ color: "#999", letterSpacing: "0.05em" }}
                            >
                              {new Date(post.created_at).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                              })}
                            </time>
                          </div>
                          <h3
                            className="text-xl uppercase leading-tight group-hover:underline"
                            style={{
                              fontFamily: "'Anton', sans-serif",
                              color: c.black,
                              textDecorationColor: accent,
                              textDecorationThickness: "3px",
                            }}
                          >
                            {post.title}
                          </h3>
                          {post.excerpt && (
                            <p
                              className="mt-2 text-sm line-clamp-2"
                              style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}
                            >
                              {post.excerpt}
                            </p>
                          )}
                          <span
                            className="inline-block mt-3 text-sm font-bold uppercase"
                            style={{ color: accent }}
                          >
                            Read More &#8594;
                          </span>
                        </div>
                      </div>
                    </ComicShadow>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 relative" style={{ background: c.blue }}>
        <div style={{ ...halftone, opacity: 0.1 }} />
        <div className="relative z-10 max-w-xl mx-auto text-center">
          <div className="retro-pulse inline-block mb-6">
            <StickerBadge text="Join the Crew" bg={c.lime} rotate={-5} />
          </div>
          <h2
            className="text-4xl md:text-5xl uppercase"
            style={{ fontFamily: "'Anton', sans-serif", color: c.white }}
          >
            Don&apos;t Be Basic
          </h2>
          <p className="mt-4" style={{ color: "rgba(255,255,255,0.8)" }}>
            Get exclusive drops, wild deals, and pop culture picks straight to your inbox. No spam, just bangers.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <ComicShadow
              className="flex-1"
              style={{ background: c.white, boxShadow: "4px 4px 0 #111" }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="YOUR EMAIL"
                className="w-full px-4 py-3 outline-none font-bold"
                style={{
                  border: "none",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                  letterSpacing: "0.05em",
                  background: "transparent",
                }}
              />
            </ComicShadow>
            <button type="submit" style={{ border: "none", background: "none", cursor: "pointer" }}>
              <ComicShadow
                style={{
                  background: c.hotPink,
                  color: c.white,
                  padding: "12px 28px",
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "1rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                Let&apos;s Go! &#9889;
              </ComicShadow>
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
