import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/core/providers/AuthProvider";
import { useCart } from "@/core/hooks/useCart";
import { Button } from "@/components/ui/button";
import {
  LogIn, LogOut, User, Home, ShoppingBag, BookOpen, ShoppingCart,
  Package, CalendarDays, MessageSquare, CreditCard, Download, Menu, X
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
    { to: "/", label: "Home", icon: Home },
    { to: "/products", label: "Shop", icon: ShoppingBag },
    { to: "/subscriptions", label: "Subscribe", icon: CreditCard },
    { to: "/downloads", label: "Downloads", icon: Download },
    { to: "/blog", label: "Blog", icon: BookOpen },
    { to: "/reservations", label: "Book", icon: CalendarDays },
    { to: "/contact", label: "Contact", icon: MessageSquare },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-md" style={{ backgroundColor: "#6f4e37" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center border-2"
              style={{ borderColor: "#d4a574", backgroundColor: "#5a3e2b" }}
            >
              <span className="font-serif font-bold text-base" style={{ color: "#fdf5e6" }}>D</span>
            </div>
            <span className="font-serif font-semibold text-xl" style={{ color: "#fdf5e6" }}>
              Diffsome
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center gap-1.5 ${
                  isActive(item.to)
                    ? "font-semibold"
                    : "hover:opacity-80"
                }`}
                style={{
                  color: isActive(item.to) ? "#fdf5e6" : "#d4a574",
                  backgroundColor: isActive(item.to) ? "rgba(253,245,230,0.15)" : "transparent",
                }}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Link
              to="/cart"
              className="relative p-2 rounded-lg transition-all hover:opacity-80"
              style={{ color: "#d4a574" }}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1"
                  style={{ backgroundColor: "#722f37" }}
                >
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/orders" className="p-2 rounded-lg transition-all hover:opacity-80" style={{ color: "#d4a574" }} title="My Orders">
                  <Package className="w-5 h-5" />
                </Link>
                <Link to="/my/subscriptions" className="p-2 rounded-lg transition-all hover:opacity-80" style={{ color: "#d4a574" }} title="My Subscriptions">
                  <CreditCard className="w-5 h-5" />
                </Link>
                <Link to="/my/downloads" className="p-2 rounded-lg transition-all hover:opacity-80" style={{ color: "#d4a574" }} title="My Downloads">
                  <Download className="w-5 h-5" />
                </Link>
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full ml-1"
                  style={{ backgroundColor: "rgba(253,245,230,0.15)" }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#d4a574" }}
                  >
                    <span className="text-xs font-medium" style={{ color: "#5a3e2b" }}>
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-medium max-w-[100px] truncate" style={{ color: "#fdf5e6" }}>
                    {user?.name}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg transition-all hover:opacity-80"
                  style={{ color: "#d4a574" }}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={() => navigate("/login")}
                className="hidden sm:flex border-0 font-medium shadow-md"
                style={{ backgroundColor: "#d4a574", color: "#3e2a1a" }}
              >
                <LogIn className="w-4 h-4 mr-1.5" />
                Sign In
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg transition-all hover:opacity-80"
              style={{ color: "#fdf5e6" }}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4" style={{ borderTop: "1px solid rgba(212,165,116,0.3)" }}>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                  style={{
                    color: isActive(item.to) ? "#fdf5e6" : "#d4a574",
                    backgroundColor: isActive(item.to) ? "rgba(253,245,230,0.15)" : "transparent",
                  }}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
              <hr style={{ borderColor: "rgba(212,165,116,0.2)", margin: "8px 0" }} />
              {isAuthenticated ? (
                <>
                  <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2" style={{ color: "#d4a574" }}>
                    <Package className="w-4 h-4" /> My Orders
                  </Link>
                  <Link to="/my/subscriptions" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2" style={{ color: "#d4a574" }}>
                    <CreditCard className="w-4 h-4" /> My Subscriptions
                  </Link>
                  <Link to="/my/downloads" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2" style={{ color: "#d4a574" }}>
                    <Download className="w-4 h-4" /> My Downloads
                  </Link>
                  <button
                    onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                    className="px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2 w-full text-left"
                    style={{ color: "#d4a574" }}
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2"
                  style={{ color: "#fdf5e6", backgroundColor: "rgba(253,245,230,0.15)" }}
                >
                  <LogIn className="w-4 h-4" /> Sign In
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
