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
    <footer style={{ backgroundColor: "#fcfcfa" }}>
      <div className="h-px w-full bg-gray-200" />
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-16">
        {/* Single centered line of links */}
        <nav className="flex flex-wrap items-center justify-center gap-8 mb-12">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-xs tracking-[0.2em] uppercase text-gray-400 hover:text-gray-900 transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Thin line */}
        <div className="h-px w-16 bg-gray-200 mx-auto mb-12" />

        {/* Copyright - minimal */}
        <div className="text-center space-y-3">
          <p className="text-[11px] tracking-[0.15em] text-gray-400">
            {currentYear} Diffsome. All rights reserved.
          </p>
          <p className="text-[10px] tracking-[0.1em] text-gray-300">
            Powered by Diffsome SDK
          </p>
        </div>
      </div>
    </footer>
  );
}
