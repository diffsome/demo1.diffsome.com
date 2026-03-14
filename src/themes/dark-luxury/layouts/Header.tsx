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
    { to: "/blog", label: "Journal" },
    { to: "/reservations", label: "Reserve" },
    { to: "/contact", label: "Contact" },
  ];
  const isActive = (path: string) => path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0d0d0d] border-b border-[#d4a853]/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="text-xl tracking-[0.3em] uppercase font-light text-[#d4a853] hover:text-[#f5e6cc] transition-colors">
            Diffsome
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}
                className={`relative text-xs tracking-[0.2em] uppercase py-5 transition-colors duration-300 ${
                  isActive(item.to)
                    ? "text-[#d4a853]"
                    : "text-[#f5e6cc]/50 hover:text-[#f5e6cc]"
                }`}>
                {item.label}
                {isActive(item.to) && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-[#d4a853]" />
                )}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative text-[#f5e6cc]/60 hover:text-[#d4a853] transition-colors">
              <ShoppingCart className="w-4 h-4" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#d4a853] text-[#0d0d0d] text-[9px] font-semibold min-w-[16px] h-[16px] flex items-center justify-center rounded-full">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-4">
                <Link to="/orders" className="text-[#f5e6cc]/60 hover:text-[#d4a853] transition-colors">
                  <Package className="w-4 h-4" />
                </Link>
                <span className="text-xs tracking-[0.15em] uppercase text-[#f5e6cc]/40">{user?.name}</span>
                <button onClick={handleLogout} className="text-[#f5e6cc]/40 hover:text-[#d4a853] transition-colors">
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Button onClick={() => navigate("/login")} className="hidden sm:flex items-center gap-2 bg-transparent border border-[#d4a853]/40 text-[#d4a853] text-xs tracking-[0.15em] uppercase px-5 py-2 rounded-none hover:bg-[#d4a853] hover:text-[#0d0d0d] transition-all duration-300">
                <LogIn className="w-3.5 h-3.5" />Login
              </Button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-[#f5e6cc]/60 hover:text-[#d4a853] transition-colors">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#d4a853]/10">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}
                className={`block px-2 py-3 text-xs tracking-[0.2em] uppercase border-b border-[#ffffff]/5 transition-colors ${
                  isActive(item.to)
                    ? "text-[#d4a853]"
                    : "text-[#f5e6cc]/40 hover:text-[#f5e6cc]"
                }`}>
                {item.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <div className="pt-3 mt-1 space-y-2">
                <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2 text-xs tracking-[0.2em] uppercase text-[#f5e6cc]/40 hover:text-[#d4a853]">
                  Orders
                </Link>
                <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="block px-2 py-2 text-xs tracking-[0.2em] uppercase text-[#f5e6cc]/30 hover:text-[#d4a853] w-full text-left">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-3 text-xs tracking-[0.2em] uppercase text-[#d4a853] mt-2">
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
