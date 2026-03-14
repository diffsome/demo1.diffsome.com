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
    <footer className="relative">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-50/50 to-purple-50/50" />

      <div className="relative">
        <div className="backdrop-blur-sm border-t border-white/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="col-span-2">
                <Link to="/" className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                    <span className="text-white font-bold text-base">D</span>
                  </div>
                  <span className="font-bold text-xl bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                    Diffsome
                  </span>
                </Link>
                <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
                  Build amazing digital experiences with our comprehensive platform.
                  Subscriptions, digital downloads, reservations, and more.
                </p>
              </div>

              {/* Links */}
              {footerLinks.map((section) => (
                <div key={section.title}>
                  <h3 className="font-semibold text-gray-800 mb-4">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          className="text-sm text-gray-500 hover:text-purple-600 transition-colors flex items-center gap-2"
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
            <div className="border-t border-white/30 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-400">
                {currentYear} Diffsome. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1.5">
                  Powered by
                  <span className="font-semibold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                    Diffsome SDK
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
