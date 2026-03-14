import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const links = [
    { to: "/products", label: "SHOP" },
    { to: "/subscriptions", label: "SUBSCRIBE" },
    { to: "/downloads", label: "DOWNLOADS" },
    { to: "/reservations", label: "RESERVE" },
    { to: "/blog", label: "BLOG" },
    { to: "/contact", label: "CONTACT" },
  ];

  return (
    <footer style={{ background: '#0a0a0f', borderTop: '1px solid rgba(0,255,245,0.15)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-cyan-500/50 flex items-center justify-center" style={{ boxShadow: '0 0 10px rgba(0,255,245,0.3)' }}>
              <span className="font-mono font-bold text-cyan-400 text-sm">D</span>
            </div>
            <span className="font-mono text-sm tracking-widest" style={{ color: '#00fff5' }}>DIFFSOME</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-6">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="text-xs font-mono tracking-[0.2em] text-gray-500 hover:text-cyan-400 transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,0,255,0.1)' }}>
          <p className="text-xs font-mono text-gray-600">&copy; {currentYear} Diffsome. All rights reserved.</p>
          <span className="text-xs font-mono text-gray-600">Powered by <span style={{ color: '#ff00ff', textShadow: '0 0 5px rgba(255,0,255,0.5)' }}>Diffsome SDK</span></span>
        </div>
      </div>
    </footer>
  );
}
