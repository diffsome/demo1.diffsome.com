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
    { to: "/", label: "Home", icon: Home, color: "bg-[#ff1493]" },
    { to: "/products", label: "Shop", icon: ShoppingBag, color: "bg-[#0066ff]" },
    { to: "/subscriptions", label: "Subscribe", icon: CreditCard, color: "bg-[#32cd32]" },
    { to: "/downloads", label: "Downloads", icon: Download, color: "bg-[#ffed00] text-black" },
    { to: "/blog", label: "Blog", icon: BookOpen, color: "bg-[#ff1493]" },
    { to: "/reservations", label: "Book", icon: CalendarDays, color: "bg-[#0066ff]" },
    { to: "/contact", label: "Contact", icon: MessageSquare, color: "bg-[#32cd32]" },
  ];
  const isActive = (path: string) => path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#ffed00] border-b-4 border-black" style={{ boxShadow: '0 4px 0 black' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="font-black text-3xl tracking-tight text-black hover:text-[#ff1493] transition-colors" style={{ fontFamily: 'Impact, sans-serif' }}>
            <span className="bg-[#ff1493] text-white px-2 mr-1 inline-block" style={{ transform: 'rotate(-2deg)', display: 'inline-block' }}>DIFF</span>
            <span className="bg-[#0066ff] text-white px-2 inline-block" style={{ transform: 'rotate(1deg)', display: 'inline-block' }}>SOME</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}
                className={`px-3 py-1.5 font-extrabold text-xs uppercase tracking-wide border-2 border-black rounded-full transition-all hover:-translate-y-0.5 hover:rotate-1 ${
                  isActive(item.to) ? `${item.color} text-white` : "bg-white text-black hover:bg-[#ff1493] hover:text-white"
                }`}
                style={isActive(item.to) ? { boxShadow: '2px 2px 0 black' } : {}}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/cart" className="relative p-2 bg-white border-2 border-black rounded-full hover:bg-[#ff1493] hover:text-white transition-all hover:-translate-y-0.5" style={{ boxShadow: '2px 2px 0 black' }}>
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#0066ff] text-white text-[10px] font-black min-w-[20px] h-[20px] flex items-center justify-center rounded-full border-2 border-black">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/orders" className="p-2 bg-[#32cd32] border-2 border-black rounded-full text-white hover:rotate-6 transition-all" style={{ boxShadow: '2px 2px 0 black' }}>
                  <Package className="w-5 h-5" />
                </Link>
                <span className="px-3 py-1 bg-[#0066ff] text-white border-2 border-black rounded-full text-xs font-extrabold" style={{ boxShadow: '2px 2px 0 black' }}>{user?.name}</span>
                <button onClick={handleLogout} className="p-2 bg-[#ff1493] border-2 border-black rounded-full text-white hover:rotate-12 transition-all" style={{ boxShadow: '2px 2px 0 black' }}>
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button onClick={() => navigate("/login")} className="hidden sm:flex items-center gap-1 px-4 py-2 bg-[#ff1493] text-white border-2 border-black rounded-full font-extrabold text-xs uppercase hover:-translate-y-0.5 transition-all" style={{ boxShadow: '2px 2px 0 black' }}>
                <LogIn className="w-4 h-4" />LOGIN
              </button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 bg-white border-2 border-black rounded-full" style={{ boxShadow: '2px 2px 0 black' }}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden py-3 border-t-4 border-black space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 font-extrabold text-sm uppercase border-2 border-black rounded-xl transition-all ${
                    isActive(item.to) ? `${item.color} text-white` : "bg-white text-black"
                  }`}
                  style={{ boxShadow: '3px 3px 0 black' }}>
                  <Icon className="w-5 h-5" />{item.label}
                </Link>
              );
            })}
            {isAuthenticated ? (
              <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 bg-[#ff1493] text-white font-extrabold text-sm uppercase border-2 border-black rounded-xl" style={{ boxShadow: '3px 3px 0 black' }}>
                <LogOut className="w-5 h-5" />Logout
              </button>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 bg-[#ff1493] text-white font-extrabold text-sm uppercase border-2 border-black rounded-xl" style={{ boxShadow: '3px 3px 0 black' }}>
                <LogIn className="w-5 h-5" />Login
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
