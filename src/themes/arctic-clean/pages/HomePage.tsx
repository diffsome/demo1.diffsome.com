import { Link } from "react-router-dom";
import { useProducts } from "@/core/hooks/useProducts";
import { useBlog } from "@/core/hooks/useBlog";
import { Header } from "../layouts/Header";
import { Footer } from "../layouts/Footer";

const IceCrystal = ({ size = 60, opacity = 0.08 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" style={{ opacity }}>
    <path d="M30 0L34 26L60 30L34 34L30 60L26 34L0 30L26 26Z" fill="#b8d8e8" />
    <path d="M30 8L32 28L52 30L32 32L30 52L28 32L8 30L28 28Z" fill="#e8f4f8" />
  </svg>
);

const FrostDivider = () => (
  <div className="flex items-center justify-center gap-4 my-16">
    <div className="h-px flex-1 max-w-24" style={{ backgroundColor: "#b8d8e8" }} />
    <IceCrystal size={20} opacity={0.4} />
    <div className="h-px flex-1 max-w-24" style={{ backgroundColor: "#b8d8e8" }} />
  </div>
);

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

export function HomePage() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: blogData, isLoading: blogLoading } = useBlog({ perPage: 3 });

  const productList = Array.isArray(products) ? products.slice(0, 8) : [];
  const blogPosts = blogData?.data?.slice(0, 3) ?? [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700&family=Inter+Tight:wght@300;400;500;600&display=swap');
        .arctic-page { font-family: 'Inter Tight', sans-serif; color: #1a2332; background: #ffffff; }
        .arctic-page .font-display { font-family: 'Outfit', sans-serif; }
      `}</style>

      <div className="arctic-page min-h-screen">
        <Header />

        {/* Hero - Vast Open Space */}
        <section className="relative min-h-[85vh] flex items-center justify-center px-6">
          {/* Floating crystals */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[15%] left-[10%]"><IceCrystal size={80} opacity={0.05} /></div>
            <div className="absolute top-[25%] right-[15%]"><IceCrystal size={40} opacity={0.07} /></div>
            <div className="absolute bottom-[20%] left-[20%]"><IceCrystal size={50} opacity={0.04} /></div>
            <div className="absolute bottom-[30%] right-[8%]"><IceCrystal size={100} opacity={0.03} /></div>
            <div className="absolute top-[60%] left-[50%]"><IceCrystal size={30} opacity={0.06} /></div>
          </div>

          <div className="relative text-center max-w-3xl mx-auto">
            <div
              className="inline-block px-5 py-1.5 mb-10 text-xs tracking-[0.3em] uppercase font-medium border"
              style={{
                borderColor: "#b8d8e8",
                color: "#6a8fa8",
                fontFamily: "'Inter Tight', sans-serif",
              }}
            >
              Curated Essentials
            </div>
            <h1
              className="font-display text-5xl md:text-7xl lg:text-8xl font-200 leading-[1.05] tracking-tight"
              style={{ color: "#1a2332" }}
            >
              Clarity in
              <br />
              <span className="font-300" style={{ color: "#6a8fa8" }}>
                every detail
              </span>
            </h1>
            <p
              className="mt-10 text-base font-light leading-relaxed max-w-md mx-auto"
              style={{ color: "#7a8a9a" }}
            >
              Refined products designed with purpose. Nothing more,
              nothing less than what you need.
            </p>
            <div className="mt-14 flex justify-center gap-6">
              <Link
                to="/shop"
                className="font-display px-10 py-3.5 text-sm font-400 tracking-wider transition-all hover:opacity-80"
                style={{ backgroundColor: "#1a2332", color: "#ffffff" }}
              >
                Explore
              </Link>
              <Link
                to="/blog"
                className="font-display px-10 py-3.5 text-sm font-400 tracking-wider border transition-all hover:bg-gray-50"
                style={{ borderColor: "#d0dfe8", color: "#1a2332" }}
              >
                Journal
              </Link>
            </div>
          </div>
        </section>

        <FrostDivider />

        {/* Products Grid */}
        <section className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p
                className="text-xs tracking-[0.3em] uppercase mb-4"
                style={{ color: "#b8d8e8" }}
              >
                Collection
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-300 tracking-tight">
                Featured Products
              </h2>
            </div>

            {productsLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-square mb-4" style={{ backgroundColor: "#f0f7fa" }} />
                    <div className="h-3 w-2/3 mb-2" style={{ backgroundColor: "#f0f7fa" }} />
                    <div className="h-3 w-1/3" style={{ backgroundColor: "#f0f7fa" }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
                {productList.map((product) => (
                  <Link
                    key={product.id}
                    to={`/shop/${product.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-square overflow-hidden mb-5" style={{ backgroundColor: "#f0f7fa" }}>
                      {product.thumbnail ? (
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <IceCrystal size={40} opacity={0.15} />
                        </div>
                      )}
                      {product.discount_percent ? (
                        <div
                          className="absolute top-4 left-4 px-2.5 py-0.5 text-[10px] tracking-widest uppercase"
                          style={{ backgroundColor: "#e8f4f8", color: "#4a7a94" }}
                        >
                          -{product.discount_percent}%
                        </div>
                      ) : null}
                    </div>
                    {product.category && (
                      <p
                        className="text-[10px] tracking-[0.2em] uppercase mb-1.5"
                        style={{ color: "#b8d8e8" }}
                      >
                        {product.category.name}
                      </p>
                    )}
                    <h3
                      className="font-display text-sm font-400 tracking-wide group-hover:opacity-60 transition-opacity"
                      style={{ color: "#1a2332" }}
                    >
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm font-500" style={{ color: "#1a2332" }}>
                        {formatPrice(product.sale_price)}
                      </span>
                      {product.regular_price > product.sale_price && (
                        <span
                          className="text-xs line-through"
                          style={{ color: "#b8c8d8" }}
                        >
                          {formatPrice(product.regular_price)}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="text-center mt-16">
              <Link
                to="/shop"
                className="font-display text-sm tracking-wider border-b pb-0.5 transition-all hover:opacity-60"
                style={{ borderColor: "#b8d8e8", color: "#1a2332" }}
              >
                View all products
              </Link>
            </div>
          </div>
        </section>

        <FrostDivider />

        {/* Minimal Blog */}
        <section className="px-6 pb-20">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <p
                className="text-xs tracking-[0.3em] uppercase mb-4"
                style={{ color: "#b8d8e8" }}
              >
                Thoughts
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-300 tracking-tight">
                Journal
              </h2>
            </div>

            {blogLoading ? (
              <div className="space-y-8">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse border-t pt-8" style={{ borderColor: "#f0f7fa" }}>
                    <div className="h-3 w-24 mb-3" style={{ backgroundColor: "#f0f7fa" }} />
                    <div className="h-4 w-2/3" style={{ backgroundColor: "#f0f7fa" }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y" style={{ borderColor: "#e8f4f8" }}>
                {blogPosts.map((post) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className="group block py-10 first:pt-0"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                      <div className="flex-1">
                        <p
                          className="text-xs tracking-wider uppercase mb-3"
                          style={{ color: "#b8d8e8" }}
                        >
                          {new Date(post.created_at).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                        <h3
                          className="font-display text-xl md:text-2xl font-400 tracking-tight transition-opacity group-hover:opacity-60"
                          style={{ color: "#1a2332" }}
                        >
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p
                            className="mt-3 text-sm font-light leading-relaxed line-clamp-2"
                            style={{ color: "#8a9aaa" }}
                          >
                            {post.excerpt}
                          </p>
                        )}
                        <div
                          className="w-8 h-px mt-5 transition-all group-hover:w-16"
                          style={{ backgroundColor: "#b8d8e8" }}
                        />
                      </div>
                      {post.featured_image && (
                        <div
                          className="w-full md:w-32 md:h-32 flex-shrink-0 overflow-hidden"
                          style={{ backgroundColor: "#f0f7fa" }}
                        >
                          <img
                            src={post.featured_image}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <FrostDivider />

        {/* Newsletter CTA */}
        <section className="px-6 pb-32 pt-8">
          <div
            className="max-w-2xl mx-auto text-center py-20 px-8"
            style={{ backgroundColor: "#f0f7fa" }}
          >
            <IceCrystal size={40} opacity={0.2} />
            <h2 className="font-display text-2xl md:text-3xl font-300 tracking-tight mt-6 mb-3">
              Stay Updated
            </h2>
            <p
              className="text-sm font-light mb-10 max-w-sm mx-auto"
              style={{ color: "#7a8a9a" }}
            >
              Receive carefully curated updates about new arrivals and stories.
              Minimal emails, maximum value.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-5 py-3 text-sm border focus:outline-none transition-colors focus:border-gray-400"
                style={{
                  borderColor: "#d0dfe8",
                  backgroundColor: "#ffffff",
                  fontFamily: "'Inter Tight', sans-serif",
                }}
              />
              <button
                type="submit"
                className="font-display px-8 py-3 text-sm tracking-wider transition-all hover:opacity-80"
                style={{ backgroundColor: "#1a2332", color: "#ffffff" }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;
