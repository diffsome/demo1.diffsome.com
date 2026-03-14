import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const links = [
    { to: "/products", label: "Shop" },
    { to: "/subscriptions", label: "Subscribe" },
    { to: "/downloads", label: "Downloads" },
    { to: "/reservations", label: "Reservations" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" },
  ];
  return (
    <footer style={{ background: "linear-gradient(135deg, #fce4ec 0%, #f3e5f5 30%, #ede7f6 60%, #e8eaf6 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Diffsome
          </h3>
          <p className="text-sm text-purple-400/70 mt-1">Different + Awesome</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {links.map((link) => (
            <Link key={link.to} to={link.to}
              className="px-5 py-2 rounded-full bg-white/60 text-sm font-medium text-purple-500 hover:bg-white hover:shadow-md hover:shadow-purple-200/40 transition-all">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="pt-6 border-t border-purple-200/40 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-sm text-purple-400/60">&copy; {currentYear} Diffsome. All rights reserved.</p>
          <span className="text-sm text-purple-400/60">Powered by Diffsome SDK</span>
        </div>
      </div>
    </footer>
  );
}
