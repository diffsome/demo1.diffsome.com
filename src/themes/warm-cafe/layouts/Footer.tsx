import { Link } from "react-router-dom";
import { CreditCard, Download, ShoppingBag, CalendarDays, BookOpen, MessageSquare } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Features",
      links: [
        { to: "/products", label: "Shop", icon: ShoppingBag },
        { to: "/subscriptions", label: "Subscriptions", icon: CreditCard },
        { to: "/downloads", label: "Digital Downloads", icon: Download },
        { to: "/reservations", label: "Reservations", icon: CalendarDays },
      ],
    },
    {
      title: "Resources",
      links: [
        { to: "/blog", label: "Blog", icon: BookOpen },
        { to: "/contact", label: "Contact", icon: MessageSquare },
      ],
    },
  ];

  return (
    <footer style={{ backgroundColor: "#3e2a1a" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center border-2"
                style={{ borderColor: "#d4a574", backgroundColor: "#5a3e2b" }}
              >
                <span className="font-serif font-bold text-base" style={{ color: "#fdf5e6" }}>D</span>
              </div>
              <span className="font-serif font-semibold text-xl" style={{ color: "#fdf5e6" }}>
                Diffsome
              </span>
            </Link>
            <p className="text-sm max-w-sm leading-relaxed" style={{ color: "#a0856e" }}>
              Build amazing digital experiences with our comprehensive platform.
              Subscriptions, digital downloads, reservations, and more.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-serif font-semibold mb-4" style={{ color: "#fdf5e6" }}>
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm transition-colors flex items-center gap-2 hover:opacity-80"
                      style={{ color: "#a0856e" }}
                    >
                      <link.icon className="w-4 h-4" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(212,165,116,0.2)" }}>
          <p className="text-sm" style={{ color: "#7a6454" }}>
            {currentYear} Diffsome. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm" style={{ color: "#7a6454" }}>
            <span className="flex items-center gap-1.5">
              Powered by
              <span className="font-serif font-medium" style={{ color: "#d4a574" }}>Diffsome SDK</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
