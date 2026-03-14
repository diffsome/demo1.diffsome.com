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
    { to: "/", label: "HOME" }, { to: "/products", label: "SHOP" },
    { to: "/subscriptions", label: "SUBSCRIBE" }, { to: "/downloads", label: "DOWNLOADS" },
    { to: "/blog", label: "BLOG" }, { to: "/reservations", label: "BOOK" },
    { to: "/contact", label: "CONTACT" },
  ];
  const isActive = (path: string) => path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="font-mono font-black text-2xl uppercase tracking-tighter text-black hover:bg-black hover:text-white px-2 transition-colors">
            DIFFSOME
          </Link>
          <nav className="hidden lg:flex items-center gap-0">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}
                className={`px-3 py-2 font-mono text-xs font-bold uppercase tracking-widest border-l-2 border-black transition-colors ${
                  isActive(item.to) ? "bg-black text-white" : "text-black hover:bg-black hover:text-white"
                }`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-0">
            <Link to="/cart" className="relative p-2 border-l-2 border-black text-black hover:bg-black hover:text-white transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-mono font-bold min-w-[18px] h-[18px] flex items-center justify-center">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center">
                <Link to="/orders" className="p-2 border-l-2 border-black text-black hover:bg-black hover:text-white transition-colors"><Package className="w-5 h-5" /></Link>
                <div className="px-3 py-1 border-l-2 border-black font-mono text-xs font-bold uppercase">{user?.name}</div>
                <button onClick={handleLogout} className="p-2 border-l-2 border-black text-black hover:bg-red-600 hover:text-white transition-colors"><LogOut className="w-4 h-4" /></button>
              </div>
            ) : (
              <button onClick={() => navigate("/login")} className="hidden sm:flex items-center gap-1 px-3 py-2 border-l-2 border-black bg-black text-white font-mono text-xs font-bold uppercase hover:bg-white hover:text-black transition-colors">
                <LogIn className="w-4 h-4" />LOGIN
              </button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 border-l-2 border-black">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden py-2 border-t-4 border-black">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 font-mono text-sm font-bold uppercase border-b-2 border-black ${
                  isActive(item.to) ? "bg-black text-white" : "text-black hover:bg-black hover:text-white"
                }`}>{item.label}</Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
