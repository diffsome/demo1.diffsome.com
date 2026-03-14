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
    <footer className="border-t border-gray-100 bg-gray-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/20">
                <span className="text-white font-bold text-base">D</span>
              </div>
              <span className="font-semibold text-xl text-gray-900">Diffsome</span>
            </Link>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
              Build amazing digital experiences with our comprehensive platform.
              Subscriptions, digital downloads, reservations, and more.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-gray-900 mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-500 hover:text-violet-600 transition-colors flex items-center gap-2"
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
        <div className="border-t border-gray-100 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {currentYear} Diffsome. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-1.5">
              Powered by
              <span className="gradient-text font-medium">Diffsome SDK</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
