import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/core/providers/AuthProvider";
import { useCart } from "@/core/hooks/useCart";
import { Button } from "@/components/ui/button";
import {
  LogIn, LogOut, ShoppingCart, Package, CreditCard, Download, Menu, X
} from "lucide-react";
import { useState } from "react";

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { data: cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemCount = cart?.item_count || 0;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop" },
    { to: "/subscriptions", label: "Subscribe" },
    { to: "/downloads", label: "Downloads" },
    { to: "/blog", label: "Blog" },
    { to: "/reservations", label: "Book" },
    { to: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full" style={{ backgroundColor: "#fcfcfa" }}>
      {/* Top thin line accent */}
      <div className="h-px w-full bg-red-700" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* Logo - centered */}
        <div className="flex items-center justify-center py-8">
          <Link to="/" className="group">
            <span
              className="text-2xl tracking-[0.3em] uppercase font-light"
              style={{ color: "#1a1a1a" }}
            >
              Diffsome
            </span>
          </Link>
        </div>

        {/* Hairline separator */}
        <div className="h-px w-full bg-gray-200" />

        {/* Navigation - centered, minimal */}
        <div className="flex items-center justify-between py-4">
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-8">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 pb-1 ${
                  isActive(item.to)
                    ? "text-red-700 border-b border-red-700"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              className="relative text-gray-500 hover:text-gray-900 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" strokeWidth={1} />
              {cartItemCount > 0 && (
                <span
                  className="absolute -top-2 -right-2 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center"
                  style={{ backgroundColor: "#b91c1c" }}
                >
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-4">
                <Link to="/orders" className="text-gray-500 hover:text-gray-900 transition-colors" title="My Orders">
                  <Package className="w-4 h-4" strokeWidth={1} />
                </Link>
                <Link to="/my/subscriptions" className="text-gray-500 hover:text-gray-900 transition-colors" title="My Subscriptions">
                  <CreditCard className="w-4 h-4" strokeWidth={1} />
                </Link>
                <Link to="/my/downloads" className="text-gray-500 hover:text-gray-900 transition-colors" title="My Downloads">
                  <Download className="w-4 h-4" strokeWidth={1} />
                </Link>
                <div className="flex items-center gap-2 border-l border-gray-200 pl-4">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center border border-gray-300"
                  >
                    <span className="text-[10px] tracking-widest" style={{ color: "#1a1a1a" }}>
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs tracking-wider text-gray-600 max-w-[80px] truncate">
                    {user?.name}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-gray-900 transition-colors"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1} />
                </button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/login")}
                className="hidden sm:flex text-xs tracking-[0.15em] uppercase text-gray-600 hover:text-red-700 hover:bg-transparent"
              >
                <LogIn className="w-3.5 h-3.5 mr-1.5" strokeWidth={1} />
                Sign In
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-gray-500 hover:text-gray-900 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1} /> : <Menu className="w-5 h-5" strokeWidth={1} />}
            </button>
          </div>
        </div>

        {/* Hairline separator */}
        <div className="h-px w-full bg-gray-200" />
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-6 py-8" style={{ backgroundColor: "#fcfcfa" }}>
          <nav className="flex flex-col items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-xs tracking-[0.2em] uppercase transition-colors ${
                  isActive(item.to) ? "text-red-700" : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="h-px w-16 bg-gray-200 my-2" />
            {isAuthenticated ? (
              <>
                <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="text-xs tracking-[0.2em] uppercase text-gray-500 hover:text-gray-900">
                  My Orders
                </Link>
                <Link to="/my/subscriptions" onClick={() => setMobileMenuOpen(false)} className="text-xs tracking-[0.2em] uppercase text-gray-500 hover:text-gray-900">
                  My Subscriptions
                </Link>
                <Link to="/my/downloads" onClick={() => setMobileMenuOpen(false)} className="text-xs tracking-[0.2em] uppercase text-gray-500 hover:text-gray-900">
                  My Downloads
                </Link>
                <button
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  className="text-xs tracking-[0.2em] uppercase text-gray-400 hover:text-gray-900"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs tracking-[0.2em] uppercase text-red-700"
              >
                Sign In
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
