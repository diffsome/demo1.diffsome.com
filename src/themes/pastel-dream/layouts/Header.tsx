import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/core/providers/AuthProvider";
import { useCart } from "@/core/hooks/useCart";
import { Button } from "@/components/ui/button";
import { LogIn, LogOut, Home, ShoppingBag, BookOpen, ShoppingCart, Package, CalendarDays, MessageSquare, CreditCard, Download, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { data: cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cartItemCount = cart?.item_count || 0;
  const handleLogout = () => { logout(); navigate("/"); };
  const navItems = [
    { to: "/", label: "Home", icon: Home },
    { to: "/products", label: "Shop", icon: ShoppingBag },
    { to: "/subscriptions", label: "Subscribe", icon: CreditCard },
    { to: "/downloads", label: "Downloads", icon: Download },
    { to: "/blog", label: "Blog", icon: BookOpen },
    { to: "/reservations", label: "Book", icon: CalendarDays },
    { to: "/contact", label: "Contact", icon: MessageSquare },
  ];
  const isActive = (path: string) => path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full" style={{ background: "linear-gradient(135deg, #fce4ec 0%, #f3e5f5 30%, #e8eaf6 60%, #e0f7fa 100%)" }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform">
            Diffsome
          </Link>
          <nav className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive(item.to)
                    ? "bg-white/80 text-purple-600 shadow-md shadow-purple-200/50"
                    : "text-gray-600 hover:bg-white/50 hover:text-purple-500"
                }`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/cart" className="relative p-2.5 rounded-full bg-white/60 text-purple-500 hover:bg-white hover:shadow-md hover:shadow-pink-200/50 transition-all">
              <ShoppingCart className="w-4 h-4" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-400 to-purple-400 text-white text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/orders" className="p-2.5 rounded-full bg-white/60 text-purple-500 hover:bg-white hover:shadow-md transition-all">
                  <Package className="w-4 h-4" />
                </Link>
                <span className="px-3 py-1 rounded-full bg-white/60 text-sm text-purple-600 font-medium">{user?.name}</span>
                <button onClick={handleLogout} className="p-2.5 rounded-full bg-white/60 text-pink-400 hover:bg-pink-100 hover:text-pink-600 transition-all">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Button onClick={() => navigate("/login")} className="hidden sm:flex items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white text-sm font-medium px-4 py-2 hover:shadow-lg hover:shadow-purple-300/50 transition-all border-0">
                <LogIn className="w-4 h-4" />Login
              </Button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2.5 rounded-full bg-white/60 text-purple-500">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                    isActive(item.to)
                      ? "bg-white/80 text-purple-600 shadow-sm"
                      : "text-gray-600 hover:bg-white/50"
                  }`}>
                  <Icon className="w-4 h-4" />{item.label}
                </Link>
              );
            })}
            {isAuthenticated ? (
              <div className="pt-2 border-t border-white/40 mt-2 space-y-1">
                <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm text-gray-600 hover:bg-white/50">
                  <Package className="w-4 h-4" />Orders
                </Link>
                <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm text-pink-400 hover:bg-pink-50 w-full text-left">
                  <LogOut className="w-4 h-4" />Logout
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm text-purple-500 font-medium bg-white/50 mt-2">
                <LogIn className="w-4 h-4" />Login
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
