import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, Users } from "lucide-react";
import type { ReservationService } from "@diffsome/sdk";

interface ServiceCardProps { service: ReservationService; }

export function ServiceCard({ service }: ServiceCardProps) {
  const formatPrice = (price: number) => "$" + new Intl.NumberFormat("en-US").format(price);
  const formatDuration = (m: number) => m < 60 ? `${m} min` : `${Math.floor(m/60)}h ${m%60>0?` ${m%60}m`:""}`;

  return (
    <div className="group">
      {service.thumbnail ? (
        <div className="aspect-[4/3] overflow-hidden bg-[#f0f0ec] mb-4">
          <img src={service.thumbnail} alt={service.name} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
        </div>
      ) : (
        <div className="aspect-[4/3] flex items-center justify-center bg-[#f0f0ec] mb-4">
          <span className="font-black text-7xl text-[#2b2d42]/10 tracking-tighter" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            {service.name.charAt(0)}
          </span>
        </div>
      )}
      <div>
        <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-[#8d99ae] font-bold mb-2">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDuration(service.duration)}</span>
          {service.requires_staff && service.staffs.length > 0 && (
            <span className="flex items-center gap-1"><Users className="w-3 h-3" />{service.staffs.length} Staff</span>
          )}
        </div>
        <h3 className="text-lg font-black text-[#2b2d42] tracking-tight mb-2 group-hover:text-[#e63946] transition-colors" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          {service.name}
        </h3>
        {service.description && (
          <div className="text-sm text-[#8d99ae] mb-4 line-clamp-2 leading-relaxed [&>p]:m-0" dangerouslySetInnerHTML={{ __html: service.description }} />
        )}
        <div className="flex items-center justify-between pt-4 border-t border-[#2b2d42]/10">
          <span className="text-xl font-black text-[#2b2d42]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            {service.price > 0 ? formatPrice(service.price) : "Complimentary"}
          </span>
          <Link to={`/reservations/book/${service.slug}`}>
            <Button className="bg-[#2b2d42] hover:bg-[#e63946] text-white text-[10px] tracking-[0.2em] uppercase font-bold px-6 py-2 rounded-none transition-colors">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
