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
    <footer className="bg-black text-white border-t-2 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="font-black text-4xl tracking-tighter text-white uppercase">
                Diffsome
              </span>
            </Link>
            <p className="text-xs text-gray-500 max-w-sm leading-relaxed tracking-wide">
              Build amazing digital experiences with our comprehensive platform.
              Subscriptions, digital downloads, reservations, and more.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-gray-400 mb-6">
                {section.title}
              </h3>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-[0.1em]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-gray-600 uppercase tracking-[0.15em]">
            &copy; {currentYear} Diffsome. All rights reserved.
          </p>
          <div className="text-[11px] text-gray-600 uppercase tracking-[0.15em]">
            Powered by{" "}
            <span className="text-white font-bold">Diffsome SDK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
