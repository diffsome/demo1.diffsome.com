import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const links = [
    { to: "/products", label: "Shop", color: "bg-[#ff1493]" },
    { to: "/subscriptions", label: "Subscribe", color: "bg-[#0066ff]" },
    { to: "/downloads", label: "Downloads", color: "bg-[#32cd32]" },
    { to: "/reservations", label: "Book", color: "bg-[#ffed00] text-black" },
    { to: "/blog", label: "Blog", color: "bg-[#ff1493]" },
    { to: "/contact", label: "Contact", color: "bg-[#0066ff]" },
  ];

  return (
    <footer className="bg-black text-white py-12 border-t-4 border-[#ffed00]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-4xl font-black tracking-tight" style={{ fontFamily: 'Impact, sans-serif' }}>
            <span className="text-[#ff1493]">DIFF</span><span className="text-[#0066ff]">SOME</span>
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {links.map((link) => (
            <Link key={link.to} to={link.to}
              className={`${link.color} text-white px-5 py-2 font-extrabold text-xs uppercase border-2 border-white rounded-full hover:-translate-y-1 hover:rotate-2 transition-all`}
              style={{ boxShadow: '3px 3px 0 rgba(255,255,255,0.3)' }}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="text-center space-y-2 pt-6 border-t-2 border-white/20">
          <p className="font-extrabold text-sm">&copy; {currentYear} DIFFSOME</p>
          <p className="text-xs text-[#ffed00] font-bold">Powered by Diffsome SDK</p>
        </div>
      </div>
    </footer>
  );
}
