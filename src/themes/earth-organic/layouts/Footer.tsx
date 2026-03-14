import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const links = [
    { to: "/products", label: "Shop" }, { to: "/subscriptions", label: "Subscriptions" },
    { to: "/downloads", label: "Downloads" }, { to: "/reservations", label: "Reservations" },
    { to: "/blog", label: "Blog" }, { to: "/contact", label: "Contact" },
  ];

  return (
    <footer style={{ background: '#f0e8d8', borderTop: '3px solid #c4703f' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ background: '#c4703f' }}>
            <span className="text-white font-bold text-2xl">D</span>
          </div>
          <p className="text-sm mb-6 max-w-md" style={{ color: '#6b4c3b' }}>Crafted with care. Built for creators who want something different and awesome.</p>
          <nav className="flex flex-wrap justify-center gap-4 mb-8">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="px-4 py-2 rounded-full text-sm font-medium transition-colors" style={{ color: '#6b4c3b', background: '#faf6f0' }}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="w-full pt-6" style={{ borderTop: '2px dashed #d4b896' }}>
            <p className="text-xs" style={{ color: '#a08060' }}>&copy; {currentYear} Diffsome. All rights reserved.</p>
            <p className="text-xs mt-1" style={{ color: '#a08060' }}>Powered by <span style={{ color: '#7c8c6e', fontWeight: 600 }}>Diffsome SDK</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
