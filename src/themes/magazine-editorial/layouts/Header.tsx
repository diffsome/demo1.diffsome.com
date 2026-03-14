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
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop" },
    { to: "/subscriptions", label: "Subscribe" },
    { to: "/downloads", label: "Downloads" },
    { to: "/blog", label: "Blog" },
    { to: "/reservations", label: "Book" },
    { to: "/contact", label: "Contact" },
  ];
  const isActive = (path: string) => path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fafaf8] border-b border-[#2b2d42]/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="font-black text-3xl tracking-tight text-[#2b2d42] hover:text-[#e63946] transition-colors" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            DIFFSOME
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative p-1 text-[#2b2d42] hover:text-[#e63946] transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#e63946] text-white text-[9px] font-bold min-w-[16px] h-[16px] flex items-center justify-center rounded-full">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-3">
                <Link to="/orders" className="p-1 text-[#2b2d42] hover:text-[#e63946] transition-colors">
                  <Package className="w-5 h-5" />
                </Link>
                <span className="text-xs tracking-[0.15em] uppercase text-[#8d99ae] font-medium">{user?.name}</span>
                <button onClick={handleLogout} className="p-1 text-[#8d99ae] hover:text-[#e63946] transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Button onClick={() => navigate("/login")} variant="ghost" className="hidden sm:flex items-center gap-1.5 text-xs tracking-[0.15em] uppercase text-[#2b2d42] hover:text-[#e63946] hover:bg-transparent font-medium">
                <LogIn className="w-4 h-4" />Sign In
              </Button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-1 text-[#2b2d42]">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <nav className="hidden lg:flex items-center justify-center gap-0 border-t border-[#2b2d42]/10 -mx-6 px-6">
          {navItems.map((item, i) => (
            <Link key={item.to} to={item.to}
              className={`px-5 py-3 text-xs tracking-[0.2em] uppercase font-medium transition-colors ${
                isActive(item.to)
                  ? "text-[#e63946]"
                  : "text-[#8d99ae] hover:text-[#2b2d42]"
              } ${i > 0 ? "border-l border-[#2b2d42]/5" : ""}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#2b2d42]/10">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}
                className={`block px-2 py-3 text-xs tracking-[0.2em] uppercase font-medium border-b border-[#2b2d42]/5 last:border-0 ${
                  isActive(item.to) ? "text-[#e63946]" : "text-[#8d99ae] hover:text-[#2b2d42]"
                }`}>
                {item.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <div className="mt-4 pt-4 border-t border-[#2b2d42]/10 flex items-center justify-between">
                <span className="text-xs tracking-[0.15em] uppercase text-[#8d99ae]">{user?.name}</span>
                <button onClick={handleLogout} className="text-xs tracking-[0.15em] uppercase text-[#e63946]">Sign Out</button>
              </div>
            ) : (
              <div className="mt-4 pt-4 border-t border-[#2b2d42]/10">
                <Button onClick={() => { navigate("/login"); setMobileMenuOpen(false); }} className="w-full bg-[#2b2d42] hover:bg-[#e63946] text-white text-xs tracking-[0.15em] uppercase">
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
