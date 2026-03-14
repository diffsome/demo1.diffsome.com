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
    <header className="sticky top-0 z-50 w-full" style={{ background: '#faf6f0', borderBottom: '2px solid #e8ddd0' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#c4703f' }}>
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <span className="font-bold text-xl" style={{ color: '#6b4c3b' }}>Diffsome</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive(item.to) ? "text-white" : "hover:bg-white/60"
                }`}
                style={isActive(item.to) ? { background: '#c4703f', color: 'white' } : { color: '#6b4c3b' }}>
                <item.icon className="w-4 h-4" />{item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/cart" className="relative p-2 rounded-full transition-colors" style={{ color: '#6b4c3b' }}>
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1" style={{ background: '#c4703f' }}>
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/orders" className="p-2 rounded-full" style={{ color: '#6b4c3b' }}><Package className="w-5 h-5" /></Link>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: '#e8ddd0' }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#7c8c6e' }}>
                    <span className="text-white text-xs font-bold">{user?.name?.charAt(0).toUpperCase()}</span>
                  </div>
                  <span className="text-sm font-medium max-w-[100px] truncate" style={{ color: '#6b4c3b' }}>{user?.name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} style={{ color: '#6b4c3b' }}><LogOut className="w-4 h-4" /></Button>
              </div>
            ) : (
              <Button size="sm" onClick={() => navigate("/login")} className="hidden sm:flex rounded-full text-white border-0" style={{ background: '#c4703f' }}>
                <LogIn className="w-4 h-4 mr-1.5" />Sign In
              </Button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 rounded-full" style={{ color: '#6b4c3b' }}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden py-4" style={{ borderTop: '2px solid #e8ddd0' }}>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-2xl text-sm font-medium flex items-center gap-2`}
                  style={isActive(item.to) ? { background: '#c4703f', color: 'white' } : { color: '#6b4c3b' }}>
                  <item.icon className="w-4 h-4" />{item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
