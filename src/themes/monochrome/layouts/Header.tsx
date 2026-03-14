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
    <header className="sticky top-0 z-50 w-full bg-white border-b-2 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-20 flex items-center justify-between">
          {/* Logo - large bold text */}
          <Link to="/" className="hover:opacity-60 transition-opacity">
            <span className="font-black text-3xl tracking-tighter text-black uppercase">
              Diffsome
            </span>
          </Link>

          {/* Desktop Navigation - thin uppercase links */}
          <nav className="hidden lg:flex items-center gap-0">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-all duration-200 border-b-2 ${
                  isActive(item.to)
                    ? "text-black border-black"
                    : "text-gray-500 border-transparent hover:text-black hover:border-gray-300"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-600 hover:text-black transition-colors"
            >
              <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/orders"
                  className="p-2 text-gray-500 hover:text-black transition-colors"
                  title="My Orders"
                >
                  <Package className="w-5 h-5" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/my/subscriptions"
                  className="p-2 text-gray-500 hover:text-black transition-colors"
                  title="My Subscriptions"
                >
                  <CreditCard className="w-5 h-5" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/my/downloads"
                  className="p-2 text-gray-500 hover:text-black transition-colors"
                  title="My Downloads"
                >
                  <Download className="w-5 h-5" strokeWidth={1.5} />
                </Link>
                <div className="flex items-center gap-2 px-3 py-1.5 border border-black ml-2">
                  <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-black max-w-[80px] truncate uppercase tracking-wide">
                    {user?.name}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-black hover:bg-transparent"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.5} />
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={() => navigate("/login")}
                className="hidden sm:flex bg-black text-white hover:bg-gray-800 border-0 rounded-none text-xs uppercase tracking-[0.15em] font-medium px-6 h-9"
              >
                <LogIn className="w-3.5 h-3.5 mr-2" strokeWidth={1.5} />
                Sign In
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-black hover:opacity-60 transition-opacity"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-6 border-t-2 border-black">
            <nav className="flex flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-2 py-4 text-xs font-medium uppercase tracking-[0.2em] transition-all border-b border-gray-200 ${
                    isActive(item.to)
                      ? "text-black font-bold"
                      : "text-gray-500 hover:text-black"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-b border-gray-200" />
              {isAuthenticated ? (
                <>
                  <Link
                    to="/orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-2 py-4 text-xs font-medium uppercase tracking-[0.2em] text-gray-500 hover:text-black border-b border-gray-200"
                  >
                    My Orders
                  </Link>
                  <Link
                    to="/my/subscriptions"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-2 py-4 text-xs font-medium uppercase tracking-[0.2em] text-gray-500 hover:text-black border-b border-gray-200"
                  >
                    My Subscriptions
                  </Link>
                  <Link
                    to="/my/downloads"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-2 py-4 text-xs font-medium uppercase tracking-[0.2em] text-gray-500 hover:text-black border-b border-gray-200"
                  >
                    My Downloads
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="px-2 py-4 text-xs font-medium uppercase tracking-[0.2em] text-gray-500 hover:text-black w-full text-left"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-4 px-6 py-3 bg-black text-white text-xs font-medium uppercase tracking-[0.2em] text-center"
                >
                  Sign In
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
