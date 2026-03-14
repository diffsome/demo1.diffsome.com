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
    <footer className="bg-[#3a3a3a] text-[#faf3e8] border-t-2 border-dashed border-[#c49f3c]">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <span className="font-serif text-2xl italic font-bold text-[#c49f3c]">Diffsome</span>
          <p className="text-xs tracking-[0.3em] uppercase text-[#faf3e8]/50 mt-1">Handcrafted with care</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {links.map((link) => (
            <Link key={link.to} to={link.to}
              className="block text-center py-3 px-4 border-2 border-dashed border-[#faf3e8]/20 rounded font-serif text-sm italic text-[#faf3e8]/70 hover:text-[#c49f3c] hover:border-[#c49f3c] transition-colors"
              style={{ transform: 'rotate(-0.3deg)' }}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="border-t-2 border-dashed border-[#faf3e8]/20 pt-6 text-center space-y-1">
          <p className="font-serif text-sm italic">&copy; {currentYear} Diffsome</p>
          <p className="text-xs text-[#c49f3c]/70">Powered by Diffsome SDK</p>
        </div>
      </div>
    </footer>
  );
}
