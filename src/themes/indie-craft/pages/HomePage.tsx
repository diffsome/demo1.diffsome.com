import { Link } from "react-router-dom";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";

const WavyUnderline = ({ color = "#4a6741", width = 120 }: { color?: string; width?: number }) => (
  <svg width={width} height="8" viewBox={`0 0 ${width} 8`} fill="none" className="mx-auto mt-1">
    <path
      d={`M0 4 Q${width * 0.125} 0, ${width * 0.25} 4 T${width * 0.5} 4 T${width * 0.75} 4 T${width} 4`}
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const StampBadge = ({ children }: { children: React.ReactNode }) => (
  <span
    className="inline-block px-3 py-1 text-xs uppercase tracking-widest border-2 border-dashed rounded-sm"
    style={{
      borderColor: "#c9a0a0",
      color: "#c9a0a0",
      fontFamily: "'Bitter', serif",
      transform: "rotate(-3deg)",
    }}
  >
    {children}
  </span>
);

const StitchBorder = () => (
  <div
    className="w-full h-4 my-6"
    style={{
      backgroundImage:
        "repeating-linear-gradient(90deg, transparent, transparent 8px, #d4a574 8px, #d4a574 16px, transparent 16px, transparent 24px)",
      backgroundSize: "24px 2px",
      backgroundRepeat: "repeat-x",
      backgroundPosition: "center",
    }}
  />
);

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

export function HomePage() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 4 });

  const productList = Array.isArray(products) ? products.slice(0, 6) : [];
  const blogPosts = blogData?.data?.slice(0, 4) ?? [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Bitter:wght@400;600;700&family=Source+Serif+4:wght@400;500;600&display=swap');
        .indie-craft-page { font-family: 'Source Serif 4', serif; color: #1a1a1a; }
        .indie-craft-page .font-handwritten { font-family: 'Caveat', cursive; }
        .indie-craft-page .font-heading { font-family: 'Bitter', serif; }
        .torn-edge { clip-path: polygon(0% 0%, 2% 3%, 5% 1%, 8% 4%, 12% 0%, 15% 3%, 19% 1%, 23% 4%, 27% 0%, 31% 2%, 35% 0%, 39% 3%, 43% 1%, 47% 4%, 51% 0%, 55% 2%, 59% 0%, 63% 3%, 67% 1%, 71% 4%, 75% 0%, 79% 2%, 83% 1%, 87% 3%, 91% 0%, 95% 2%, 98% 0%, 100% 3%, 100% 100%, 0% 100%); }
        .washi-tape { background: repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(201,160,160,0.15) 4px, rgba(201,160,160,0.15) 8px); border: 1px solid rgba(201,160,160,0.4); }
        .craft-paper { background-color: #f7f3ed; background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E"); }
      `}</style>

      <div className="indie-craft-page craft-paper min-h-screen">
        <Header />

        {/* Hero - Handwritten Letter */}
        <section
          className="relative py-20 px-6 text-center"
          style={{ backgroundColor: "#f7f3ed" }}
        >
          <div className="max-w-2xl mx-auto">
            <div
              className="washi-tape inline-block px-6 py-1 mb-8 rounded-sm"
              style={{ transform: "rotate(-1deg)" }}
            >
              <span className="font-handwritten text-lg" style={{ color: "#4a6741" }}>
                Welcome to our little corner
              </span>
            </div>
            <h1
              className="font-heading text-4xl md:text-6xl font-bold leading-tight mb-4"
              style={{ color: "#1a1a1a" }}
            >
              Made with Love,
              <br />
              <span className="font-handwritten text-5xl md:text-7xl" style={{ color: "#4a6741" }}>
                Shared with Heart
              </span>
            </h1>
            <WavyUnderline width={200} />
            <p
              className="mt-8 text-lg leading-relaxed max-w-lg mx-auto"
              style={{ color: "#5a5a5a", fontFamily: "'Source Serif 4', serif" }}
            >
              Every piece in our collection tells a story. Handpicked treasures from
              independent makers who pour their soul into every creation.
            </p>
            <div className="mt-10 flex justify-center gap-4 flex-wrap">
              <Link
                to="/shop"
                className="font-heading px-8 py-3 text-sm uppercase tracking-wider transition-all hover:shadow-lg"
                style={{
                  backgroundColor: "#4a6741",
                  color: "#f7f3ed",
                  borderRadius: "2px",
                }}
              >
                Browse the Market
              </Link>
              <Link
                to="/blog"
                className="font-heading px-8 py-3 text-sm uppercase tracking-wider border-2 transition-all hover:bg-opacity-10"
                style={{
                  borderColor: "#d4a574",
                  color: "#d4a574",
                  borderRadius: "2px",
                }}
              >
                Maker's Journal
              </Link>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-6 torn-edge" style={{ backgroundColor: "#f7f3ed" }} />
        </section>

        <StitchBorder />

        {/* Handpicked Products */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <StampBadge>Curated</StampBadge>
              <h2
                className="font-heading text-3xl md:text-4xl font-bold mt-4"
                style={{ color: "#1a1a1a" }}
              >
                Handpicked for You
              </h2>
              <WavyUnderline width={160} color="#d4a574" />
              <p className="font-handwritten text-xl mt-3" style={{ color: "#4a6741" }}>
                Each one chosen with care
              </p>
            </div>

            {productsLoading ? (
              <div className="text-center py-12">
                <p className="font-handwritten text-2xl" style={{ color: "#d4a574" }}>
                  Setting up the booth...
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {productList.map((product, i) => (
                  <Link
                    key={product.id}
                    to={`/shop/${product.slug}`}
                    className="group block"
                    style={{ transform: `rotate(${i % 2 === 0 ? -0.5 : 0.5}deg)` }}
                  >
                    <div
                      className="border-2 p-3 transition-all group-hover:shadow-xl"
                      style={{
                        borderColor: "#d4a574",
                        backgroundColor: "#fff",
                        borderRadius: "2px",
                      }}
                    >
                      <div className="relative aspect-square overflow-hidden bg-gray-100">
                        {product.thumbnail ? (
                          <img
                            src={product.thumbnail}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform group-hover:scale-105"
                          />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center"
                            style={{ backgroundColor: "#f7f3ed" }}
                          >
                            <span className="font-handwritten text-3xl" style={{ color: "#d4a574" }}>
                              {product.name.charAt(0)}
                            </span>
                          </div>
                        )}
                        {product.discount_percent ? (
                          <div
                            className="absolute top-3 right-3"
                            style={{ transform: "rotate(6deg)" }}
                          >
                            <StampBadge>{product.discount_percent}% off</StampBadge>
                          </div>
                        ) : null}
                      </div>
                      <div className="pt-3 pb-1">
                        {product.category && (
                          <span
                            className="text-xs uppercase tracking-wider"
                            style={{ color: "#c9a0a0" }}
                          >
                            {product.category.name}
                          </span>
                        )}
                        <h3
                          className="font-heading font-semibold text-lg mt-1 group-hover:underline"
                          style={{ color: "#1a1a1a" }}
                        >
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="font-heading font-bold" style={{ color: "#4a6741" }}>
                            {formatPrice(product.sale_price)}
                          </span>
                          {product.regular_price > product.sale_price && (
                            <span
                              className="line-through text-sm"
                              style={{ color: "#b0a090" }}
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

            <div className="text-center mt-12">
              <Link
                to="/shop"
                className="font-handwritten text-2xl inline-block transition-colors hover:underline"
                style={{ color: "#4a6741" }}
              >
                See everything at the market &rarr;
              </Link>
            </div>
          </div>
        </section>

        <StitchBorder />

        {/* Meet the Maker */}
        <section className="py-16 px-6" style={{ backgroundColor: "rgba(212,165,116,0.08)" }}>
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div
              className="w-48 h-48 rounded-full border-4 flex-shrink-0 flex items-center justify-center"
              style={{
                borderColor: "#d4a574",
                backgroundColor: "#f7f3ed",
                borderStyle: "dashed",
              }}
            >
              <span className="font-handwritten text-5xl" style={{ color: "#4a6741" }}>
                Hi!
              </span>
            </div>
            <div>
              <h2 className="font-heading text-3xl font-bold mb-2" style={{ color: "#1a1a1a" }}>
                Meet the Maker
              </h2>
              <WavyUnderline width={140} color="#c9a0a0" />
              <p className="mt-4 text-lg leading-relaxed" style={{ color: "#5a5a5a" }}>
                Every product here is crafted by independent artisans who believe in slow,
                intentional making. We partner with creators who share our values of
                sustainability, quality, and the joy of handmade goods.
              </p>
              <p
                className="font-handwritten text-xl mt-4"
                style={{ color: "#4a6741" }}
              >
                "We don't just sell things -- we share stories."
              </p>
            </div>
          </div>
        </section>

        <StitchBorder />

        {/* Maker's Journal (Blog) */}
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <StampBadge>Stories</StampBadge>
              <h2
                className="font-heading text-3xl md:text-4xl font-bold mt-4"
                style={{ color: "#1a1a1a" }}
              >
                Maker's Journal
              </h2>
              <WavyUnderline width={150} color="#4a6741" />
            </div>

            {blogLoading ? (
              <div className="text-center py-12">
                <p className="font-handwritten text-2xl" style={{ color: "#d4a574" }}>
                  Flipping through the pages...
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post, i) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className="group block"
                  >
                    <div
                      className="border p-5 transition-all group-hover:shadow-lg"
                      style={{
                        borderColor: "#e0d5c7",
                        backgroundColor: "#fff",
                        borderRadius: "2px",
                        transform: `rotate(${i % 2 === 0 ? -0.3 : 0.3}deg)`,
                      }}
                    >
                      {post.featured_image && (
                        <div className="aspect-video overflow-hidden mb-4">
                          <img
                            src={post.featured_image}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div
                        className="font-handwritten text-lg mb-2"
                        style={{ color: "#c9a0a0" }}
                      >
                        {new Date(post.created_at).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                      <h3
                        className="font-heading text-xl font-bold group-hover:underline"
                        style={{ color: "#1a1a1a" }}
                      >
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="mt-2 text-sm leading-relaxed line-clamp-2" style={{ color: "#6a6a6a" }}>
                          {post.excerpt}
                        </p>
                      )}
                      <span
                        className="font-handwritten text-lg inline-block mt-3"
                        style={{ color: "#4a6741" }}
                      >
                        Read the story &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <StitchBorder />

        {/* Newsletter CTA */}
        <section
          className="py-20 px-6 text-center"
          style={{ backgroundColor: "rgba(74,103,65,0.06)" }}
        >
          <div className="max-w-lg mx-auto">
            <h2
              className="font-handwritten text-4xl md:text-5xl mb-2"
              style={{ color: "#4a6741" }}
            >
              Stay in the Loop
            </h2>
            <WavyUnderline width={140} />
            <p className="mt-4 mb-8" style={{ color: "#5a5a5a" }}>
              Get a handwritten note (well, email) about new arrivals, maker stories,
              and little surprises from our workshop.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 border-2 text-sm focus:outline-none"
                style={{
                  borderColor: "#d4a574",
                  backgroundColor: "#fff",
                  borderRadius: "2px",
                  fontFamily: "'Source Serif 4', serif",
                }}
              />
              <button
                type="submit"
                className="font-heading px-6 py-3 text-sm uppercase tracking-wider transition-all hover:opacity-90"
                style={{
                  backgroundColor: "#4a6741",
                  color: "#f7f3ed",
                  borderRadius: "2px",
                }}
              >
                Subscribe
              </button>
            </form>
            <p className="font-handwritten text-sm mt-4" style={{ color: "#c9a0a0" }}>
              No spam, pinky promise
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;
