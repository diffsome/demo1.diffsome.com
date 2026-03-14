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
      {/* Glass header bar */}
      <div className="backdrop-blur-xl bg-white/40 border-b border-white/30 shadow-lg shadow-purple-500/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="h-16 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                <span className="text-white font-bold text-base">D</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                Diffsome
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${
                    isActive(item.to)
                      ? "text-purple-700 bg-purple-500/10 backdrop-blur-sm shadow-sm shadow-purple-500/10"
                      : "text-gray-600 hover:text-purple-600 hover:bg-white/50"
                  }`}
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
                className="relative p-2.5 text-gray-600 hover:text-purple-600 hover:bg-white/50 rounded-xl transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-r from-pink-500 to-violet-500 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow-md shadow-pink-500/30">
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="hidden sm:flex items-center gap-1.5">
                  <Link to="/orders" className="p-2 text-gray-600 hover:text-purple-600 hover:bg-white/50 rounded-xl transition-all" title="My Orders">
                    <Package className="w-5 h-5" />
                  </Link>
                  <Link to="/my/subscriptions" className="p-2 text-gray-600 hover:text-purple-600 hover:bg-white/50 rounded-xl transition-all" title="My Subscriptions">
                    <CreditCard className="w-5 h-5" />
                  </Link>
                  <Link to="/my/downloads" className="p-2 text-gray-600 hover:text-purple-600 hover:bg-white/50 rounded-xl transition-all" title="My Downloads">
                    <Download className="w-5 h-5" />
                  </Link>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/30 ml-1">
                    <div className="w-6 h-6 bg-gradient-to-br from-violet-500 to-pink-500 rounded-full flex items-center justify-center shadow-sm shadow-purple-500/20">
                      <span className="text-white text-xs font-medium">
                        {user?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">
                      {user?.name}
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={handleLogout} className="text-gray-500 hover:text-purple-600 hover:bg-white/50 rounded-xl">
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  size="sm"
                  onClick={() => navigate("/login")}
                  className="hidden sm:flex bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 text-white border-0 rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all"
                >
                  <LogIn className="w-4 h-4 mr-1.5" />
                  Sign In
                </Button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-purple-600 hover:bg-white/50 rounded-xl transition-all"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-white/20">
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                      isActive(item.to)
                        ? "text-purple-700 bg-purple-500/10"
                        : "text-gray-600 hover:text-purple-600 hover:bg-white/40"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                ))}
                <hr className="my-2 border-white/20" />
                {isAuthenticated ? (
                  <>
                    <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-purple-600 hover:bg-white/40 flex items-center gap-2">
                      <Package className="w-4 h-4" /> My Orders
                    </Link>
                    <Link to="/my/subscriptions" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-purple-600 hover:bg-white/40 flex items-center gap-2">
                      <CreditCard className="w-4 h-4" /> My Subscriptions
                    </Link>
                    <Link to="/my/downloads" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-purple-600 hover:bg-white/40 flex items-center gap-2">
                      <Download className="w-4 h-4" /> My Downloads
                    </Link>
                    <button
                      onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                      className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-purple-600 hover:bg-white/40 flex items-center gap-2 w-full text-left"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl text-sm font-medium text-purple-600 bg-purple-500/10 flex items-center gap-2"
                  >
                    <LogIn className="w-4 h-4" /> Sign In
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
