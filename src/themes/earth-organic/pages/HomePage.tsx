import { Link } from "react-router-dom";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { useProducts, type Product } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { useState } from "react";

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Source+Sans+3:wght@300;400;600;700&display=swap');`;

const colors = {
  forest: "#2d5016",
  forestLight: "#3d6b20",
  brown: "#8B4513",
  cream: "#f5f0e8",
  terracotta: "#c46d3b",
  sand: "#e8dcc8",
  darkEarth: "#3a2a1a",
  leaf: "#5a8a3c",
  mist: "#f0ebe3",
};

const grainOverlay: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  opacity: 0.04,
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
  pointerEvents: "none",
};

function OrganicShape({ color, style }: { color: string; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        borderRadius: "40% 60% 55% 45% / 55% 40% 60% 45%",
        background: color,
        opacity: 0.08,
        ...style,
      }}
    />
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block"
      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
    >
      <div
        style={{
          borderRadius: "40% 60% 55% 45% / 50% 45% 55% 50%",
          overflow: "hidden",
          border: `2px solid ${colors.sand}`,
          transition: "transform 0.5s ease, border-color 0.3s",
        }}
        className="group-hover:scale-[1.03]"
      >
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.name}
            className="w-full aspect-square object-cover"
          />
        ) : (
          <div
            className="w-full aspect-square flex items-center justify-center"
            style={{ background: colors.sand }}
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={colors.leaf} strokeWidth="1.5">
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.5-3 2-6.5 2-10S13.5 2 12 2z" />
              <path d="M12 2c3 2 5 6 5 10s-2 8-5 10" />
            </svg>
          </div>
        )}
      </div>
      <div className="mt-4 text-center">
        {product.category && (
          <span
            className="text-xs uppercase tracking-widest"
            style={{ color: colors.leaf, fontWeight: 600 }}
          >
            {product.category.name}
          </span>
        )}
        <h3
          className="mt-1 text-lg"
          style={{ fontFamily: "'Libre Baskerville', serif", color: colors.darkEarth }}
        >
          {product.name}
        </h3>
        <div className="mt-1 flex items-center justify-center gap-2">
          {product.discount_percent && product.discount_percent > 0 ? (
            <>
              <span className="line-through text-sm" style={{ color: "#999" }}>
                ${product.regular_price}
              </span>
              <span className="font-semibold" style={{ color: colors.terracotta }}>
                ${product.sale_price}
              </span>
            </>
          ) : (
            <span className="font-semibold" style={{ color: colors.brown }}>
              ${product.sale_price}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export function HomePage() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const [email, setEmail] = useState("");

  const featuredProducts = Array.isArray(products) ? products.slice(0, 6) : [];
  const blogPosts = blogData?.data?.slice(0, 4) ?? [];

  return (
    <div style={{ fontFamily: "'Source Sans 3', sans-serif", background: colors.cream }}>
      <style>{fonts}{`
        @keyframes sway {
          0%, 100% { transform: rotate(-2deg) translateY(0); }
          50% { transform: rotate(2deg) translateY(-8px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .earth-fade-up { animation: fadeUp 0.8s ease forwards; }
        .earth-sway { animation: sway 6s ease-in-out infinite; }
      `}</style>

      <Header />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          minHeight: "85vh",
          display: "flex",
          alignItems: "center",
          background: `linear-gradient(135deg, ${colors.forest} 0%, ${colors.forestLight} 40%, ${colors.leaf} 100%)`,
        }}
      >
        <div style={grainOverlay} />
        <OrganicShape color="#fff" style={{ width: 500, height: 500, top: -100, right: -100 }} />
        <OrganicShape color="#fff" style={{ width: 300, height: 300, bottom: -50, left: "10%" }} />
        <OrganicShape color={colors.terracotta} style={{ width: 200, height: 200, top: "30%", right: "15%", opacity: 0.12 }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div className="earth-fade-up">
            <span
              className="inline-block text-sm uppercase tracking-[0.3em] mb-6 px-4 py-2 rounded-full"
              style={{ background: "rgba(255,255,255,0.15)", color: colors.cream }}
            >
              Rooted in Nature
            </span>
            <h1
              className="text-5xl md:text-7xl leading-tight"
              style={{ fontFamily: "'Libre Baskerville', serif", color: "#fff" }}
            >
              From the
              <br />
              <em style={{ color: colors.sand }}>Earth</em>,
              <br />
              with care.
            </h1>
            <p className="mt-8 text-lg leading-relaxed max-w-md" style={{ color: "rgba(255,255,255,0.85)" }}>
              Every product tells the story of its origin -- carefully sourced, thoughtfully crafted, and delivered with respect for the land that made it possible.
            </p>
            <div className="mt-10 flex gap-4 flex-wrap">
              <Link
                to="/products"
                className="inline-block px-8 py-4 font-semibold transition-transform hover:scale-105"
                style={{
                  background: colors.terracotta,
                  color: "#fff",
                  borderRadius: "40% 60% 55% 45% / 60% 50% 50% 40%",
                }}
              >
                Explore Collection
              </Link>
              <Link
                to="/blog"
                className="inline-block px-8 py-4 font-semibold transition-transform hover:scale-105"
                style={{
                  background: "transparent",
                  color: "#fff",
                  border: "2px solid rgba(255,255,255,0.4)",
                  borderRadius: "55% 45% 50% 50% / 45% 55% 45% 55%",
                }}
              >
                Our Journal
              </Link>
            </div>
          </div>

          <div className="hidden md:flex justify-center">
            <div
              className="earth-sway"
              style={{
                width: 380,
                height: 440,
                borderRadius: "45% 55% 50% 50% / 55% 45% 55% 45%",
                background: `linear-gradient(160deg, ${colors.sand} 0%, ${colors.cream} 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 30px 60px rgba(0,0,0,0.2)",
              }}
            >
              <svg width="120" height="120" viewBox="0 0 100 100" fill="none">
                <path d="M50 10 C30 10, 10 30, 20 55 C25 70, 40 85, 50 90 C60 85, 75 70, 80 55 C90 30, 70 10, 50 10Z" fill={colors.forest} opacity="0.8" />
                <path d="M50 25 C40 25, 25 40, 32 55 C35 65, 43 75, 50 78 C57 75, 65 65, 68 55 C75 40, 60 25, 50 25Z" fill={colors.leaf} opacity="0.6" />
                <line x1="50" y1="50" x2="50" y2="95" stroke={colors.brown} strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative py-24 overflow-hidden" style={{ background: colors.mist }}>
        <div style={grainOverlay} />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span
            className="text-sm uppercase tracking-[0.25em]"
            style={{ color: colors.terracotta, fontWeight: 600 }}
          >
            Our Philosophy
          </span>
          <h2
            className="mt-4 text-4xl md:text-5xl"
            style={{ fontFamily: "'Libre Baskerville', serif", color: colors.darkEarth }}
          >
            From the Earth
          </h2>
          <div className="mt-2 mx-auto" style={{ width: 60, height: 3, background: colors.terracotta, borderRadius: 2 }} />
          <p className="mt-8 text-lg leading-relaxed" style={{ color: "#666", maxWidth: 600, margin: "2rem auto 0" }}>
            We believe that the best things come from the ground beneath our feet. Each product in our collection is a testament to sustainable practices, honest craftsmanship, and a deep reverence for the natural world.
          </p>
          <div className="mt-16 grid md:grid-cols-3 gap-10">
            {[
              { title: "Sustainably Sourced", desc: "Every ingredient traced to its origin, every material chosen with purpose." },
              { title: "Small Batch", desc: "Crafted in limited quantities to ensure quality over quantity, always." },
              { title: "Zero Waste", desc: "From production to packaging, we strive for a circular, waste-free lifecycle." },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div
                  className="mx-auto mb-4"
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "40% 60% 55% 45% / 55% 40% 60% 45%",
                    background: `linear-gradient(135deg, ${colors.sand}, ${colors.cream})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: colors.forest }} />
                </div>
                <h3
                  className="text-xl mb-2"
                  style={{ fontFamily: "'Libre Baskerville', serif", color: colors.darkEarth }}
                >
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#888" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products - Asymmetric Grid */}
      <section className="py-24 px-6" style={{ background: colors.cream }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm uppercase tracking-[0.25em]" style={{ color: colors.leaf, fontWeight: 600 }}>
              Curated Selection
            </span>
            <h2
              className="mt-3 text-4xl md:text-5xl"
              style={{ fontFamily: "'Libre Baskerville', serif", color: colors.darkEarth }}
            >
              Harvest Collection
            </h2>
          </div>

          {productsLoading ? (
            <div className="text-center py-20" style={{ color: colors.brown }}>
              <div className="earth-sway inline-block text-4xl">&#127793;</div>
              <p className="mt-4">Growing...</p>
            </div>
          ) : (
            <div
              className="grid gap-8"
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              }}
            >
              {featuredProducts.map((product, i) => (
                <div
                  key={product.id}
                  className="earth-fade-up"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    marginTop: i % 2 === 1 ? "2rem" : 0,
                  }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-16">
            <Link
              to="/products"
              className="inline-block px-10 py-4 font-semibold text-sm uppercase tracking-widest transition-all hover:scale-105"
              style={{
                border: `2px solid ${colors.brown}`,
                color: colors.brown,
                borderRadius: "55% 45% 50% 50% / 45% 55% 45% 55%",
              }}
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Blog - Journal Entries */}
      <section className="py-24 px-6" style={{ background: colors.sand }}>
        <div style={grainOverlay} className="!absolute inset-0" />
        <div className="relative max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm uppercase tracking-[0.25em]" style={{ color: colors.terracotta, fontWeight: 600 }}>
              Field Notes
            </span>
            <h2
              className="mt-3 text-4xl md:text-5xl"
              style={{ fontFamily: "'Libre Baskerville', serif", color: colors.darkEarth }}
            >
              From Our Journal
            </h2>
          </div>

          {blogLoading ? (
            <div className="text-center py-16" style={{ color: colors.brown }}>Loading entries...</div>
          ) : (
            <div className="space-y-12">
              {blogPosts.map((post, i) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group block"
                >
                  <article
                    className="grid md:grid-cols-[1fr_2fr] gap-8 items-center p-8 transition-all hover:shadow-lg"
                    style={{
                      background: colors.cream,
                      borderRadius: "20px",
                      borderLeft: `4px solid ${i % 2 === 0 ? colors.forest : colors.terracotta}`,
                    }}
                  >
                    <div>
                      <time
                        className="text-xs uppercase tracking-widest"
                        style={{ color: colors.leaf }}
                      >
                        {new Date(post.created_at).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </time>
                      {post.category && (
                        <span
                          className="ml-3 text-xs px-3 py-1 rounded-full"
                          style={{ background: colors.sand, color: colors.brown }}
                        >
                          {post.category.name}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3
                        className="text-2xl group-hover:underline"
                        style={{
                          fontFamily: "'Libre Baskerville', serif",
                          color: colors.darkEarth,
                          textDecorationColor: colors.terracotta,
                        }}
                      >
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="mt-2 text-sm leading-relaxed line-clamp-2" style={{ color: "#777" }}>
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA / Newsletter */}
      <section
        className="relative py-24 px-6 overflow-hidden"
        style={{ background: colors.forest }}
      >
        <OrganicShape color="#fff" style={{ width: 400, height: 400, top: -150, left: -100 }} />
        <OrganicShape color={colors.leaf} style={{ width: 250, height: 250, bottom: -80, right: "5%", opacity: 0.15 }} />
        <div className="relative z-10 max-w-xl mx-auto text-center">
          <h2
            className="text-3xl md:text-4xl"
            style={{ fontFamily: "'Libre Baskerville', serif", color: "#fff" }}
          >
            Stay Rooted
          </h2>
          <p className="mt-4 leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
            Join our community for seasonal updates, stories from the field, and early access to new collections.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-5 py-3 outline-none"
              style={{
                borderRadius: "40% 60% 55% 45% / 60% 50% 50% 40%",
                border: "none",
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                fontFamily: "'Source Sans 3', sans-serif",
              }}
            />
            <button
              type="submit"
              className="px-8 py-3 font-semibold transition-transform hover:scale-105"
              style={{
                background: colors.terracotta,
                color: "#fff",
                borderRadius: "55% 45% 50% 50% / 45% 55% 45% 55%",
                border: "none",
                cursor: "pointer",
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
