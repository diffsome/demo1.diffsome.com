import { Link } from "react-router-dom";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { useFeaturedPosts } from "@/core/hooks/useBlog";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";

const DropCap = ({ letter }: { letter: string }) => (
  <span
    className="float-left text-6xl leading-none mr-3 mt-1"
    style={{ fontFamily: "'Bodoni Moda', serif", color: "#111111" }}
  >
    {letter}
  </span>
);

const EditorialRule = ({ accent = false }: { accent?: boolean }) => (
  <div
    className="w-full"
    style={{
      height: accent ? "3px" : "1px",
      backgroundColor: accent ? "#e63946" : "#111111",
    }}
  />
);

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

const currentIssue = () => {
  const now = new Date();
  const month = now.toLocaleDateString("en-US", { month: "long" });
  const year = now.getFullYear();
  const issue = now.getMonth() + 1 + (year - 2024) * 12;
  return { month, year, issue };
};

export function HomePage() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });
  const { data: featured } = useFeaturedPosts(1);

  const productList = Array.isArray(products) ? products.slice(0, 6) : [];
  const blogPosts = blogData?.data?.slice(0, 4) ?? [];
  const heroPost = featured?.[0] ?? blogPosts[0];
  const { month, year, issue } = currentIssue();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,700&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Source+Serif+4:wght@400;500;600&display=swap');
        .magazine-page { font-family: 'Source Serif 4', serif; color: #111111; background: #f8f5f0; }
        .magazine-page .font-display { font-family: 'Bodoni Moda', serif; }
        .magazine-page .font-sub { font-family: 'Lora', serif; }
        .magazine-page .drop-cap::first-letter {
          float: left; font-family: 'Bodoni Moda', serif; font-size: 3.5rem;
          line-height: 1; margin-right: 0.5rem; margin-top: 0.15rem; color: #111;
        }
      `}</style>

      <div className="magazine-page min-h-screen">
        <Header />

        {/* Masthead Bar */}
        <div className="border-b border-t py-2 px-6" style={{ borderColor: "#111" }}>
          <div className="max-w-7xl mx-auto flex items-center justify-between text-[10px] tracking-[0.25em] uppercase">
            <span style={{ color: "#b5985a" }}>Issue No. {issue}</span>
            <span>{month} {year}</span>
            <span style={{ color: "#b5985a" }}>The Edit</span>
          </div>
        </div>

        {/* Hero - Magazine Cover */}
        <section className="px-6 py-10">
          <div className="max-w-7xl mx-auto">
            <EditorialRule accent />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 mt-6">
              {/* Main Feature */}
              <div className="lg:col-span-8 lg:border-r lg:pr-8" style={{ borderColor: "#ddd" }}>
                <Link to={heroPost ? `/blog/${heroPost.slug}` : "/blog"} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: "#e8e4de" }}>
                    {heroPost?.featured_image ? (
                      <img
                        src={heroPost.featured_image}
                        alt={heroPost?.title ?? ""}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="font-display text-6xl italic" style={{ color: "#b5985a", opacity: 0.3 }}>
                          The Edit
                        </span>
                      </div>
                    )}
                    <div
                      className="absolute top-6 left-6 px-3 py-1 text-[10px] tracking-[0.3em] uppercase"
                      style={{ backgroundColor: "#e63946", color: "#fff" }}
                    >
                      Editor's Pick
                    </div>
                  </div>
                  {heroPost && (
                    <div className="mt-6">
                      <h1
                        className="font-display text-4xl md:text-5xl lg:text-6xl font-700 leading-[1.1] tracking-tight group-hover:opacity-80 transition-opacity"
                        style={{ color: "#111" }}
                      >
                        {heroPost.title}
                      </h1>
                      {heroPost.excerpt && (
                        <p
                          className="font-sub text-lg italic mt-4 leading-relaxed max-w-xl"
                          style={{ color: "#555" }}
                        >
                          {heroPost.excerpt}
                        </p>
                      )}
                      <div className="flex items-center gap-3 mt-5 text-xs tracking-wider uppercase">
                        {heroPost.author?.name && (
                          <span style={{ color: "#b5985a" }}>By {heroPost.author.name}</span>
                        )}
                        <span style={{ color: "#ccc" }}>|</span>
                        <span style={{ color: "#888" }}>
                          {new Date(heroPost.created_at).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  )}
                </Link>
              </div>

              {/* Sidebar Headlines */}
              <div className="lg:col-span-4 lg:pl-8 mt-8 lg:mt-0">
                <h3
                  className="text-[10px] tracking-[0.3em] uppercase mb-6 pb-2 border-b"
                  style={{ color: "#b5985a", borderColor: "#b5985a" }}
                >
                  Latest Stories
                </h3>
                <div className="space-y-6">
                  {blogPosts.slice(0, 4).map((post, i) => (
                    <Link key={post.id} to={`/blog/${post.slug}`} className="group block">
                      {i > 0 && (
                        <div className="mb-6 h-px" style={{ backgroundColor: "#ddd" }} />
                      )}
                      {post.category && (
                        <span
                          className="text-[10px] tracking-[0.2em] uppercase"
                          style={{ color: "#e63946" }}
                        >
                          {post.category.name}
                        </span>
                      )}
                      <h4
                        className="font-display text-lg font-600 leading-snug mt-1 group-hover:opacity-70 transition-opacity"
                        style={{ color: "#111" }}
                      >
                        {post.title}
                      </h4>
                      <p
                        className="text-xs mt-2 tracking-wider uppercase"
                        style={{ color: "#999" }}
                      >
                        {new Date(post.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pull Quote */}
        <section className="py-12 px-6" style={{ backgroundColor: "#111" }}>
          <div className="max-w-4xl mx-auto text-center">
            <p
              className="font-display text-2xl md:text-4xl italic font-400 leading-relaxed"
              style={{ color: "#f8f5f0" }}
            >
              "Good design is as little design as possible.
              <br />
              Less, but better."
            </p>
            <span
              className="inline-block mt-4 text-xs tracking-[0.3em] uppercase"
              style={{ color: "#b5985a" }}
            >
              -- Dieter Rams
            </span>
          </div>
        </section>

        {/* Products - Lookbook Style */}
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p
                  className="text-[10px] tracking-[0.3em] uppercase mb-2"
                  style={{ color: "#b5985a" }}
                >
                  The Collection
                </p>
                <h2
                  className="font-display text-4xl md:text-5xl font-700 tracking-tight"
                  style={{ color: "#111" }}
                >
                  Lookbook
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-xs tracking-[0.2em] uppercase border-b pb-0.5 hover:opacity-60 transition-opacity hidden md:block"
                style={{ borderColor: "#111", color: "#111" }}
              >
                View All
              </Link>
            </div>
            <EditorialRule />

            {productsLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-10">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-[3/4]" style={{ backgroundColor: "#e8e4de" }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10 mt-10">
                {productList.map((product, i) => (
                  <Link
                    key={product.id}
                    to={`/shop/${product.slug}`}
                    className={`group block ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
                  >
                    <div
                      className={`relative overflow-hidden ${i === 0 ? "aspect-[4/5]" : "aspect-[3/4]"}`}
                      style={{ backgroundColor: "#e8e4de" }}
                    >
                      {product.thumbnail ? (
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span
                            className="font-display text-4xl italic"
                            style={{ color: "#b5985a", opacity: 0.2 }}
                          >
                            {product.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      {product.discount_percent ? (
                        <div
                          className="absolute top-4 left-4 px-2 py-0.5 text-[10px] tracking-[0.2em] uppercase"
                          style={{ backgroundColor: "#e63946", color: "#fff" }}
                        >
                          Sale
                        </div>
                      ) : null}
                    </div>
                    <div className="mt-4">
                      <div className="flex items-start justify-between">
                        <div>
                          {product.category && (
                            <p
                              className="text-[10px] tracking-[0.15em] uppercase mb-1"
                              style={{ color: "#999" }}
                            >
                              {product.category.name}
                            </p>
                          )}
                          <h3
                            className="font-sub text-sm font-500 group-hover:opacity-70 transition-opacity"
                            style={{ color: "#111" }}
                          >
                            {product.name}
                          </h3>
                        </div>
                        <div className="text-right">
                          <span
                            className="font-display text-sm font-500"
                            style={{ color: "#111" }}
                          >
                            {formatPrice(product.sale_price)}
                          </span>
                          {product.regular_price > product.sale_price && (
                            <span
                              className="block text-xs line-through"
                              style={{ color: "#bbb" }}
                            >
                              {formatPrice(product.regular_price)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Feature Articles */}
        <section className="py-16 px-6" style={{ backgroundColor: "#fff" }}>
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p
                  className="text-[10px] tracking-[0.3em] uppercase mb-2"
                  style={{ color: "#e63946" }}
                >
                  Features
                </p>
                <h2
                  className="font-display text-4xl md:text-5xl font-700 tracking-tight"
                  style={{ color: "#111" }}
                >
                  From the Editor
                </h2>
              </div>
              <Link
                to="/blog"
                className="text-xs tracking-[0.2em] uppercase border-b pb-0.5 hover:opacity-60 transition-opacity hidden md:block"
                style={{ borderColor: "#111", color: "#111" }}
              >
                All Articles
              </Link>
            </div>
            <EditorialRule />

            {blogLoading ? (
              <div className="animate-pulse mt-10 space-y-8">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="h-24" style={{ backgroundColor: "#f8f5f0" }} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 mt-10">
                {blogPosts.map((post, i) => (
                  <Link key={post.id} to={`/blog/${post.slug}`} className="group block">
                    <div className="flex gap-5">
                      {post.featured_image && (
                        <div
                          className="w-28 h-28 flex-shrink-0 overflow-hidden"
                          style={{ backgroundColor: "#e8e4de" }}
                        >
                          <img
                            src={post.featured_image}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        {post.category && (
                          <span
                            className="text-[10px] tracking-[0.2em] uppercase"
                            style={{ color: "#e63946" }}
                          >
                            {post.category.name}
                          </span>
                        )}
                        <h3
                          className="font-display text-xl font-600 leading-snug mt-1 group-hover:opacity-70 transition-opacity line-clamp-2"
                          style={{ color: "#111" }}
                        >
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p
                            className="font-sub text-sm italic mt-2 line-clamp-2"
                            style={{ color: "#777" }}
                          >
                            {post.excerpt}
                          </p>
                        )}
                        <p
                          className="text-[10px] tracking-wider uppercase mt-3"
                          style={{ color: "#b5985a" }}
                        >
                          {post.author?.name && `${post.author.name} · `}
                          {new Date(post.created_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                    {i < blogPosts.length - 1 && (
                      <div className="h-px mt-10 md:hidden" style={{ backgroundColor: "#e8e4de" }} />
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Subscribe CTA */}
        <section className="py-20 px-6" style={{ backgroundColor: "#111" }}>
          <div className="max-w-3xl mx-auto text-center">
            <div
              className="inline-block w-12 h-0.5 mb-8"
              style={{ backgroundColor: "#e63946" }}
            />
            <h2
              className="font-display text-3xl md:text-5xl font-700 italic tracking-tight"
              style={{ color: "#f8f5f0" }}
            >
              Never Miss an Issue
            </h2>
            <p
              className="font-sub text-base italic mt-4 mb-10"
              style={{ color: "#888" }}
            >
              Subscribe to our editorial newsletter for curated stories,
              exclusive collections, and behind-the-scenes features.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3.5 text-sm border focus:outline-none transition-colors"
                style={{
                  borderColor: "#333",
                  backgroundColor: "transparent",
                  color: "#f8f5f0",
                  fontFamily: "'Source Serif 4', serif",
                }}
              />
              <button
                type="submit"
                className="font-display px-8 py-3.5 text-sm tracking-[0.15em] uppercase transition-all hover:opacity-80"
                style={{ backgroundColor: "#e63946", color: "#fff" }}
              >
                Subscribe
              </button>
            </form>
            <p
              className="text-[10px] tracking-wider uppercase mt-6"
              style={{ color: "#555" }}
            >
              Published monthly &middot; Unsubscribe anytime
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;
