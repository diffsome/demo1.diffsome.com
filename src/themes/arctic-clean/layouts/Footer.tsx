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
    <footer className="bg-[#f0f7ff] border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div>
            <h3 className="text-lg font-semibold text-[#1e3a5f] tracking-tight mb-2">diffsome</h3>
            <p className="text-sm text-gray-400 max-w-xs">Clean, modern, and beautifully simple.</p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="text-sm text-gray-400 hover:text-[#0ea5e9] transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-200/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-300">&copy; {currentYear} Diffsome. All rights reserved.</p>
          <span className="text-xs text-gray-300">Powered by Diffsome SDK</span>
        </div>
      </div>
    </footer>
  );
}
