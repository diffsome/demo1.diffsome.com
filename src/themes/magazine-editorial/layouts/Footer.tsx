import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const columns = [
    {
      title: "Explore",
      links: [
        { to: "/products", label: "Shop" },
        { to: "/subscriptions", label: "Subscribe" },
        { to: "/downloads", label: "Downloads" },
      ],
    },
    {
      title: "Connect",
      links: [
        { to: "/reservations", label: "Reservations" },
        { to: "/blog", label: "Blog" },
        { to: "/contact", label: "Contact" },
      ],
    },
  ];

  return (
    <footer className="bg-[#2b2d42] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2">
            <h3 className="font-black text-2xl tracking-tight mb-3" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
              DIFFSOME
            </h3>
            <p className="text-sm text-[#8d99ae] leading-relaxed max-w-sm">
              Bold ideas. Beautiful execution. A curated experience for those who appreciate the finer details.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8d99ae] mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-white/60 hover:text-[#e63946] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#8d99ae]">&copy; {currentYear} Diffsome Magazine</p>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#8d99ae]">Powered by Diffsome SDK</span>
        </div>
      </div>
    </footer>
  );
}
