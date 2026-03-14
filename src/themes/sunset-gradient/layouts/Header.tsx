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
    <header className="sticky top-0 z-50 w-full">
      {/* Gradient top bar */}
      <div className="h-1.5 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600" />
      <div className="bg-white/95 backdrop-blur-md border-b border-orange-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-500/30">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Diffsome
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${
                    isActive(item.to)
                      ? "text-white bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 shadow-md shadow-pink-500/25"
                      : "text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2.5 text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-full transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs font-bold rounded-full min-w-[20px] h-[20px] flex items-center justify-center px-1 shadow-md">
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="hidden sm:flex items-center gap-1.5">
                  <Link
                    to="/orders"
                    className="p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-all"
                    title="My Orders"
                  >
                    <Package className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/my/subscriptions"
                    className="p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-all"
                    title="My Subscriptions"
                  >
                    <CreditCard className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/my/downloads"
                    className="p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-all"
                    title="My Downloads"
                  >
                    <Download className="w-5 h-5" />
                  </Link>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-orange-50 to-pink-50 rounded-full ml-1 border border-orange-200/50">
                    <div className="w-7 h-7 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center shadow-sm">
                      <span className="text-white text-xs font-bold">
                        {user?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">
                      {user?.name}
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={handleLogout} className="text-gray-500 hover:text-pink-600 rounded-full">
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  size="sm"
                  onClick={() => navigate("/login")}
                  className="hidden sm:flex bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white border-0 shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/40 transition-all rounded-full px-5"
                >
                  <LogIn className="w-4 h-4 mr-1.5" />
                  Sign In
                </Button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-full transition-all"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-orange-100/50">
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2.5 ${
                      isActive(item.to)
                        ? "text-white bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 shadow-md"
                        : "text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                ))}
                <hr className="my-2 border-orange-100" />
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/orders"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-orange-600 hover:bg-orange-50 flex items-center gap-2.5"
                    >
                      <Package className="w-4 h-4" />
                      My Orders
                    </Link>
                    <Link
                      to="/my/subscriptions"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-orange-600 hover:bg-orange-50 flex items-center gap-2.5"
                    >
                      <CreditCard className="w-4 h-4" />
                      My Subscriptions
                    </Link>
                    <Link
                      to="/my/downloads"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-orange-600 hover:bg-orange-50 flex items-center gap-2.5"
                    >
                      <Download className="w-4 h-4" />
                      My Downloads
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-pink-600 hover:bg-pink-50 flex items-center gap-2.5 w-full text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 flex items-center gap-2.5 shadow-md"
                  >
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </Link>
                )}
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
