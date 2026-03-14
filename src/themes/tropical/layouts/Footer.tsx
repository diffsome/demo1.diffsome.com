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
    <footer className="bg-[#2d6a4f] relative overflow-hidden">
      {/* Decorative wave top */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#20c997] via-[#ffd43b] to-[#ff6b6b]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#20c997] rounded-2xl flex items-center justify-center">
                <span className="text-white font-extrabold text-lg">D</span>
              </div>
              <span className="font-extrabold text-xl text-white">Diffsome</span>
            </Link>
            <p className="text-sm text-white/50 max-w-sm leading-relaxed">
              Build amazing digital experiences with our comprehensive platform.
              Subscriptions, digital downloads, reservations, and more.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold text-[#ffd43b] mb-5 text-sm uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/60 hover:text-[#20c997] transition-colors duration-300 flex items-center gap-2.5 group"
                    >
                      <link.icon className="w-4 h-4 group-hover:text-[#ffd43b] transition-colors" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            &copy; {currentYear} Diffsome. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-white/40">
            <span className="flex items-center gap-1.5">
              Powered by
              <span className="text-[#20c997] font-bold">Diffsome SDK</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
