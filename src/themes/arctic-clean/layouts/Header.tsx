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
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold tracking-tight text-[#1e3a5f] hover:text-[#0ea5e9] transition-colors">
            diffsome
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}
                className={`text-sm font-medium transition-colors ${
                  isActive(item.to)
                    ? "text-[#0ea5e9]"
                    : "text-gray-400 hover:text-[#1e3a5f]"
                }`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/cart" className="relative p-2 text-gray-400 hover:text-[#0ea5e9] transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#0ea5e9] text-white text-[10px] font-medium min-w-[18px] h-[18px] flex items-center justify-center rounded-full">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/orders" className="p-2 text-gray-400 hover:text-[#0ea5e9] transition-colors">
                  <Package className="w-5 h-5" />
                </Link>
                <span className="text-sm text-[#1e3a5f] font-medium">{user?.name}</span>
                <button onClick={handleLogout} className="p-2 text-gray-300 hover:text-red-400 transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Button onClick={() => navigate("/login")} variant="ghost" className="hidden sm:flex items-center gap-1.5 text-sm text-[#0ea5e9] hover:bg-[#0ea5e9]/5 font-medium">
                <LogIn className="w-4 h-4" />Sign In
              </Button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-gray-400">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <div className="space-y-1">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                    isActive(item.to)
                      ? "bg-[#0ea5e9]/5 text-[#0ea5e9] font-medium"
                      : "text-gray-500 hover:bg-gray-50"
                  }`}>
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </div>
            {isAuthenticated ? (
              <div className="mt-4 pt-4 border-t border-gray-100 px-4 flex items-center justify-between">
                <span className="text-sm text-[#1e3a5f]">{user?.name}</span>
                <button onClick={handleLogout} className="text-sm text-red-400">Sign Out</button>
              </div>
            ) : (
              <div className="mt-4 pt-4 border-t border-gray-100 px-4">
                <Button onClick={() => { navigate("/login"); setMobileMenuOpen(false); }} className="w-full bg-[#0ea5e9] hover:bg-[#0ea5e9]/90 text-white">
                  <LogIn className="w-4 h-4 mr-2" />Sign In
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
