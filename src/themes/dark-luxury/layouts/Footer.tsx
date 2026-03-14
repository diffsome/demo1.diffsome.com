import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const links = [
    { to: "/products", label: "Shop" },
    { to: "/subscriptions", label: "Subscribe" },
    { to: "/downloads", label: "Downloads" },
    { to: "/reservations", label: "Reservations" },
    { to: "/blog", label: "Journal" },
    { to: "/contact", label: "Contact" },
  ];
  return (
    <footer className="bg-[#0d0d0d] border-t border-[#d4a853]/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h3 className="text-lg tracking-[0.4em] uppercase font-light text-[#d4a853]">
            Diffsome
          </h3>
          <div className="w-12 h-px bg-[#d4a853]/30 mx-auto mt-4" />
        </div>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-12">
          {links.map((link) => (
            <Link key={link.to} to={link.to}
              className="text-xs tracking-[0.2em] uppercase text-[#f5e6cc]/30 hover:text-[#d4a853] transition-colors duration-300">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="border-t border-[#ffffff]/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#f5e6cc]/20">
            &copy; {currentYear} Diffsome. All rights reserved.
          </p>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#f5e6cc]/20">
            Powered by Diffsome SDK
          </span>
        </div>
      </div>
    </footer>
  );
}
