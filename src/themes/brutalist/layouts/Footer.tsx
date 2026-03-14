import { Link } from "react-router-dom";
export function Footer() {
  const currentYear = new Date().getFullYear();
  const links = [
    { to: "/products", label: "SHOP" }, { to: "/subscriptions", label: "SUBSCRIBE" },
    { to: "/downloads", label: "DOWNLOADS" }, { to: "/reservations", label: "BOOK" },
    { to: "/blog", label: "BLOG" }, { to: "/contact", label: "CONTACT" },
  ];
  return (
    <footer className="bg-black text-white border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-0">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="border border-white/20 p-4 font-mono text-xs font-bold uppercase tracking-widest text-center hover:bg-white hover:text-black transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mt-8 pt-4 border-t-2 border-white/30 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-widest">&copy; {currentYear} DIFFSOME</p>
          <span className="font-mono text-xs uppercase tracking-widest">POWERED BY DIFFSOME SDK</span>
        </div>
      </div>
    </footer>
  );
}
