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
    <header className="sticky top-0 z-50 w-full" style={{ background: 'linear-gradient(180deg, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.85) 100%)', backdropFilter: 'blur(20px)' }}>
      <div className="h-[1px] w-full" style={{ background: 'linear-gradient(90deg, transparent, #00fff5, #ff00ff, transparent)' }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center border border-cyan-500/50" style={{ boxShadow: '0 0 15px rgba(0,255,245,0.3)' }}>
              <span className="font-mono font-bold text-cyan-400">D</span>
            </div>
            <span className="font-mono font-bold text-lg tracking-wider" style={{ color: '#00fff5', textShadow: '0 0 10px rgba(0,255,245,0.5)' }}>DIFFSOME</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}
                className={`px-3 py-2 rounded text-xs font-mono uppercase tracking-widest transition-all flex items-center gap-1.5 ${
                  isActive(item.to) ? "text-cyan-400 bg-cyan-400/10 border border-cyan-400/30" : "text-gray-400 hover:text-cyan-300 hover:bg-white/5"
                }`}>
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/cart" className="relative p-2 text-gray-400 hover:text-cyan-400 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 text-xs font-mono font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1" style={{ background: '#ff00ff', color: 'white', boxShadow: '0 0 10px rgba(255,0,255,0.5)' }}>
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/orders" className="p-2 text-gray-400 hover:text-cyan-400 transition-colors"><Package className="w-5 h-5" /></Link>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-500/20 bg-cyan-500/5">
                  <span className="text-xs font-mono text-cyan-400 truncate max-w-[100px]">{user?.name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-gray-400 hover:text-red-400">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button size="sm" onClick={() => navigate("/login")}
                className="hidden sm:flex font-mono text-xs uppercase tracking-wider border border-cyan-500/50 bg-transparent text-cyan-400 hover:bg-cyan-500/10"
                style={{ boxShadow: '0 0 15px rgba(0,255,245,0.2)' }}>
                <LogIn className="w-4 h-4 mr-1.5" /> Jack In
              </Button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-gray-400 hover:text-cyan-400">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-cyan-500/20">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded text-xs font-mono uppercase tracking-widest flex items-center gap-2 ${
                    isActive(item.to) ? "text-cyan-400 bg-cyan-400/10" : "text-gray-400 hover:text-cyan-300"
                  }`}>
                  <item.icon className="w-4 h-4" />{item.label}
                </Link>
              ))}
              {!isAuthenticated && (
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded text-xs font-mono text-cyan-400 bg-cyan-400/10 flex items-center gap-2">
                  <LogIn className="w-4 h-4" />Sign In
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
