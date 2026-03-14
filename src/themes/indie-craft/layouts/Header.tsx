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
    <header className="sticky top-0 z-50 w-full bg-[#faf3e8] border-b-2 border-dashed border-[#3a3a3a]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="font-serif text-2xl font-bold text-[#9c3d28] hover:text-[#3d6b4f] transition-colors italic tracking-wide">
            Diffsome
            <span className="block text-[9px] not-italic tracking-[0.3em] text-[#c49f3c] font-normal uppercase">Handcrafted Goods</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}
                className={`px-3 py-1.5 font-serif text-sm transition-colors ${
                  isActive(item.to)
                    ? "text-[#9c3d28] font-bold border-b-2 border-dashed border-[#9c3d28]"
                    : "text-[#3a3a3a] hover:text-[#9c3d28] hover:border-b-2 hover:border-dashed hover:border-[#c49f3c]"
                }`}>
                <span className="italic">{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/cart" className="relative p-2 text-[#3a3a3a] hover:text-[#9c3d28] transition-colors border-2 border-dashed border-[#3a3a3a]/30 rounded hover:border-[#9c3d28]">
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#9c3d28] text-white text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/orders" className="p-2 text-[#3d6b4f] hover:text-[#9c3d28] transition-colors">
                  <Package className="w-5 h-5" />
                </Link>
                <span className="px-3 py-1 text-xs font-serif italic text-[#3a3a3a] border-2 border-dashed border-[#c49f3c] rounded">{user?.name}</span>
                <button onClick={handleLogout} className="p-2 text-[#3a3a3a] hover:text-[#9c3d28] transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button onClick={() => navigate("/login")} className="hidden sm:flex items-center gap-1 px-4 py-2 bg-[#9c3d28] text-white font-serif text-xs italic rounded hover:bg-[#3d6b4f] transition-colors">
                <LogIn className="w-4 h-4" />Sign In
              </button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-[#3a3a3a] border-2 border-dashed border-[#3a3a3a]/30 rounded">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden py-3 border-t-2 border-dashed border-[#3a3a3a]/30 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 font-serif text-sm transition-colors rounded ${
                    isActive(item.to) ? "text-[#9c3d28] bg-[#9c3d28]/5 font-bold" : "text-[#3a3a3a] hover:bg-[#c49f3c]/10"
                  }`}>
                  <Icon className="w-4 h-4" /><span className="italic">{item.label}</span>
                </Link>
              );
            })}
            <div className="border-t-2 border-dashed border-[#3a3a3a]/20 pt-2 mt-2">
              {isAuthenticated ? (
                <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 font-serif text-sm italic text-[#9c3d28]">
                  <LogOut className="w-4 h-4" />Sign Out
                </button>
              ) : (
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 font-serif text-sm italic text-[#9c3d28]">
                  <LogIn className="w-4 h-4" />Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
