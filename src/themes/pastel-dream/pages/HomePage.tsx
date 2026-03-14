import { Link } from "react-router-dom";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";
import { useProducts, type Product } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { useRef, useState } from "react";

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&family=Nunito:wght@300;400;600;700&display=swap');`;

const c = {
  lavender: "#e8d5f5",
  pink: "#f5d5e0",
  mint: "#d5f5e8",
  peach: "#f5e0d5",
  softBlue: "#d5e8f5",
  deepLavender: "#b49ad4",
  deepPink: "#d4829e",
  deepMint: "#6bc4a6",
  bg: "#faf7ff",
  text: "#4a3f5c",
  textLight: "#8a7fa0",
};

const pastelGradients = [
  `linear-gradient(135deg, ${c.lavender}, ${c.pink})`,
  `linear-gradient(135deg, ${c.mint}, ${c.softBlue})`,
  `linear-gradient(135deg, ${c.peach}, ${c.lavender})`,
  `linear-gradient(135deg, ${c.softBlue}, ${c.mint})`,
];

function Bubble({ size, color, top, left, delay }: { size: number; color: string; top: string; left: string; delay: number }) {
  return (
    <div
      className="pastel-float"
      style={{
        position: "absolute",
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        opacity: 0.25,
        top,
        left,
        animationDelay: `${delay}s`,
        pointerEvents: "none",
      }}
    />
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const gradient = pastelGradients[index % pastelGradients.length];

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block pastel-fade-up"
      style={{
        animationDelay: `${index * 0.12}s`,
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      <div
        className="rounded-3xl overflow-hidden transition-all duration-500 group-hover:-translate-y-2"
        style={{
          background: "#fff",
          boxShadow: "0 8px 32px rgba(180, 154, 212, 0.12)",
          border: "1px solid rgba(232, 213, 245, 0.5)",
        }}
      >
        <div className="relative overflow-hidden" style={{ borderRadius: "24px 24px 0 0" }}>
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.name}
              className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div
              className="w-full aspect-[4/5] flex items-center justify-center text-4xl"
              style={{ background: gradient }}
            >
              &#10024;
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <span
              className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full"
              style={{ background: c.pink, color: c.deepPink }}
            >
              -{product.discount_percent}%
            </span>
          )}
          {product.category && (
            <span
              className="absolute bottom-4 left-4 text-xs font-semibold px-3 py-1 rounded-full"
              style={{ background: "rgba(255,255,255,0.85)", color: c.deepLavender, backdropFilter: "blur(8px)" }}
            >
              {product.category.name}
            </span>
          )}
        </div>
        <div className="p-5">
          <h3
            className="text-base font-semibold truncate"
            style={{ fontFamily: "'Quicksand', sans-serif", color: c.text }}
          >
            {product.name}
          </h3>
          <div className="mt-2 flex items-center gap-2">
            {product.discount_percent && product.discount_percent > 0 ? (
              <>
                <span className="line-through text-sm" style={{ color: c.textLight }}>
                  ${product.regular_price}
                </span>
                <span className="font-bold" style={{ color: c.deepPink }}>
                  ${product.sale_price}
                </span>
              </>
            ) : (
              <span className="font-bold" style={{ color: c.deepLavender }}>
                ${product.sale_price}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export function HomePage() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 6 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");

  const featuredProducts = Array.isArray(products) ? products.slice(0, 8) : [];
  const blogPosts = blogData?.data?.slice(0, 6) ?? [];

  const scrollCarousel = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: c.bg, color: c.text }}>
      <style>{fonts}{`
        @keyframes pastelFloat {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        @keyframes pastelFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes meshMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .pastel-float { animation: pastelFloat 5s ease-in-out infinite; }
        .pastel-fade-up { animation: pastelFadeUp 0.6s ease forwards; opacity: 0; }
        .pastel-mesh { animation: meshMove 12s ease infinite; background-size: 400% 400%; }
        .pastel-carousel::-webkit-scrollbar { display: none; }
      `}</style>

      <Header />

      {/* Hero */}
      <section
        className="relative overflow-hidden pastel-mesh"
        style={{
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          background: `linear-gradient(135deg, ${c.lavender} 0%, ${c.pink} 25%, ${c.peach} 50%, ${c.mint} 75%, ${c.softBlue} 100%)`,
        }}
      >
        <Bubble size={200} color={c.lavender} top="10%" left="5%" delay={0} />
        <Bubble size={120} color={c.mint} top="60%" left="80%" delay={1.5} />
        <Bubble size={160} color={c.pink} top="20%" left="70%" delay={0.8} />
        <Bubble size={80} color={c.softBlue} top="70%" left="15%" delay={2.2} />
        <Bubble size={100} color={c.peach} top="40%" left="50%" delay={1.2} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
          <div className="pastel-fade-up">
            <span
              className="inline-block text-sm font-semibold tracking-widest uppercase mb-6 px-6 py-2 rounded-full"
              style={{ background: "rgba(255,255,255,0.6)", color: c.deepLavender, backdropFilter: "blur(10px)" }}
            >
              Welcome to Our World
            </span>
          </div>
          <h1
            className="pastel-fade-up text-5xl md:text-7xl font-bold leading-tight"
            style={{ fontFamily: "'Quicksand', sans-serif", color: c.text, animationDelay: "0.15s" }}
          >
            Where Every Day
            <br />
            Feels Like a{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${c.deepLavender}, ${c.deepPink})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Dream
            </span>
          </h1>
          <p
            className="pastel-fade-up mt-6 text-lg max-w-lg mx-auto leading-relaxed"
            style={{ color: c.textLight, animationDelay: "0.3s" }}
          >
            Discover a curated collection of products designed to bring softness, joy, and a touch of magic into your everyday life.
          </p>
          <div className="pastel-fade-up mt-10 flex gap-4 justify-center flex-wrap" style={{ animationDelay: "0.45s" }}>
            <Link
              to="/products"
              className="px-10 py-4 rounded-full font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
              style={{ background: `linear-gradient(135deg, ${c.deepLavender}, ${c.deepPink})` }}
            >
              Shop Now
            </Link>
            <Link
              to="/blog"
              className="px-10 py-4 rounded-full font-bold transition-all hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.5)",
                color: c.deepLavender,
                backdropFilter: "blur(10px)",
                border: "2px solid rgba(180,154,212,0.3)",
              }}
            >
              Read Stories
            </Link>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 px-6" style={{ background: c.bg }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: c.deepMint }}>
              Our Collection
            </span>
            <h2
              className="mt-3 text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Quicksand', sans-serif", color: c.text }}
            >
              Dreamy Picks
            </h2>
            <div
              className="mt-4 mx-auto rounded-full"
              style={{ width: 80, height: 4, background: `linear-gradient(90deg, ${c.lavender}, ${c.pink}, ${c.mint})` }}
            />
          </div>

          {productsLoading ? (
            <div className="text-center py-20">
              <div className="pastel-float inline-block text-5xl">&#9729;&#65039;</div>
              <p className="mt-4" style={{ color: c.textLight }}>Loading dreams...</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featuredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}

          <div className="text-center mt-14">
            <Link
              to="/products"
              className="inline-block px-10 py-4 rounded-full font-bold transition-all hover:scale-105"
              style={{
                border: `2px solid ${c.deepLavender}`,
                color: c.deepLavender,
              }}
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Carousel */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{
          background: `linear-gradient(180deg, ${c.bg} 0%, ${c.lavender}40 50%, ${c.bg} 100%)`,
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: c.deepPink }}>
                Stories & Inspiration
              </span>
              <h2
                className="mt-3 text-4xl font-bold"
                style={{ fontFamily: "'Quicksand', sans-serif", color: c.text }}
              >
                Latest from the Blog
              </h2>
            </div>
            <div className="hidden md:flex gap-2">
              <button
                onClick={() => scrollCarousel(-1)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ background: c.lavender, color: c.deepLavender, border: "none", cursor: "pointer" }}
              >
                &#8592;
              </button>
              <button
                onClick={() => scrollCarousel(1)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ background: c.lavender, color: c.deepLavender, border: "none", cursor: "pointer" }}
              >
                &#8594;
              </button>
            </div>
          </div>

          {blogLoading ? (
            <div className="text-center py-16" style={{ color: c.textLight }}>Loading stories...</div>
          ) : (
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-4 pastel-carousel"
              style={{ scrollSnapType: "x mandatory" }}
            >
              {blogPosts.map((post, i) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group flex-shrink-0 pastel-fade-up"
                  style={{ width: 320, scrollSnapAlign: "start", animationDelay: `${i * 0.1}s` }}
                >
                  <div
                    className="rounded-3xl overflow-hidden transition-all duration-500 group-hover:-translate-y-2 h-full"
                    style={{
                      background: "#fff",
                      boxShadow: "0 8px 24px rgba(180, 154, 212, 0.1)",
                    }}
                  >
                    <div
                      className="h-44 flex items-center justify-center"
                      style={{ background: pastelGradients[i % pastelGradients.length] }}
                    >
                      {post.featured_image ? (
                        <img
                          src={post.featured_image}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-5xl opacity-40">&#9734;</span>
                      )}
                    </div>
                    <div className="p-6">
                      {post.category && (
                        <span
                          className="text-xs font-semibold px-3 py-1 rounded-full"
                          style={{ background: c.mint, color: c.deepMint }}
                        >
                          {post.category.name}
                        </span>
                      )}
                      <h3
                        className="mt-3 text-lg font-bold line-clamp-2 group-hover:underline"
                        style={{
                          fontFamily: "'Quicksand', sans-serif",
                          color: c.text,
                          textDecorationColor: c.deepLavender,
                        }}
                      >
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="mt-2 text-sm line-clamp-2" style={{ color: c.textLight }}>
                          {post.excerpt}
                        </p>
                      )}
                      <time className="block mt-3 text-xs" style={{ color: c.textLight }}>
                        {new Date(post.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </time>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <Bubble size={180} color={c.lavender} top="0" left="0" delay={0} />
        <Bubble size={140} color={c.mint} top="50%" left="85%" delay={1} />

        <div
          className="relative z-10 max-w-2xl mx-auto text-center p-12 rounded-[32px]"
          style={{
            background: "rgba(255,255,255,0.6)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(232, 213, 245, 0.4)",
            boxShadow: "0 16px 48px rgba(180, 154, 212, 0.12)",
          }}
        >
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "'Quicksand', sans-serif", color: c.text }}
          >
            Join the Dream
          </h2>
          <p className="mt-4" style={{ color: c.textLight }}>
            Get early access to new arrivals, exclusive offers, and a sprinkle of joy in your inbox.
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
              className="flex-1 px-6 py-3 rounded-full outline-none"
              style={{
                background: "rgba(232, 213, 245, 0.3)",
                border: `2px solid ${c.lavender}`,
                color: c.text,
                fontFamily: "'Nunito', sans-serif",
              }}
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{
                background: `linear-gradient(135deg, ${c.deepLavender}, ${c.deepPink})`,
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
