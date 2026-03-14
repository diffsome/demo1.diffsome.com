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
    <footer className="relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-500/30">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="font-bold text-xl text-white">Diffsome</span>
            </Link>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Build amazing digital experiences with our comprehensive platform.
              Subscriptions, digital downloads, reservations, and more.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2.5 group"
                    >
                      <link.icon className="w-4 h-4 group-hover:text-pink-400 transition-colors" />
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
          <p className="text-sm text-gray-500">
            &copy; {currentYear} Diffsome. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              Powered by
              <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent font-semibold">
                Diffsome SDK
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
