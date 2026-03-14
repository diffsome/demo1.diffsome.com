import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, Users } from "lucide-react";
import type { ReservationService } from "@diffsome/sdk";

interface ServiceCardProps { service: ReservationService; }

export function ServiceCard({ service }: ServiceCardProps) {
  const formatPrice = (price: number) => "$" + new Intl.NumberFormat("en-US").format(price);
  const formatDuration = (m: number) => m < 60 ? `${m}min` : `${Math.floor(m/60)}h${m%60>0?` ${m%60}m`:""}`;

  return (
    <div className="group bg-[#faf3e8] border-2 border-dashed border-[#3a3a3a]/40 overflow-hidden hover:border-[#9c3d28] transition-all duration-300" style={{ transform: 'rotate(-0.5deg)' }}>
      {service.thumbnail ? (
        <div className="aspect-video overflow-hidden border-b-2 border-dashed border-[#3a3a3a]/30">
          <img src={service.thumbnail} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ filter: 'saturate(0.85)' }} />
        </div>
      ) : (
        <div className="aspect-video flex items-center justify-center border-b-2 border-dashed border-[#3a3a3a]/30 bg-[#f0e6d3]">
          <span className="text-6xl font-serif italic text-[#c49f3c]/30 font-bold">{service.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-5">
        <h3 className="font-serif text-xl font-bold text-[#3a3a3a] mb-2">{service.name}</h3>
        {service.description && (
          <div className="font-serif text-sm italic text-[#3a3a3a]/60 line-clamp-2 mb-3 [&>p]:m-0" dangerouslySetInnerHTML={{ __html: service.description }} />
        )}
        <div className="flex gap-3 text-[11px] text-[#3d6b4f] font-serif mb-4">
          <span className="flex items-center gap-1 border border-dashed border-[#3d6b4f]/40 px-2 py-1 italic"><Clock className="w-3 h-3" />{formatDuration(service.duration)}</span>
          {service.requires_staff && service.staffs.length > 0 && (
            <span className="flex items-center gap-1 border border-dashed border-[#3d6b4f]/40 px-2 py-1 italic"><Users className="w-3 h-3" />{service.staffs.length} artisan{service.staffs.length > 1 ? "s" : ""}</span>
          )}
        </div>
        <div className="flex items-center justify-between pt-4 border-t-2 border-dashed border-[#c49f3c]/40">
          <span className="font-serif text-xl font-bold text-[#9c3d28] italic">{service.price > 0 ? formatPrice(service.price) : "Free"}</span>
          <Link to={`/reservations/book/${service.slug}`}>
            <Button className="bg-[#3d6b4f] text-[#faf3e8] font-serif text-xs italic border-2 border-dashed border-[#3d6b4f] px-5 hover:bg-[#9c3d28] hover:border-[#9c3d28] transition-colors rounded-none">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
