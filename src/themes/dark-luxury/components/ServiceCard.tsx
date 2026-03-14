import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, CreditCard } from "lucide-react";
import type { ReservationService } from "@diffsome/sdk";

interface ServiceCardProps { service: ReservationService; }

export function ServiceCard({ service }: ServiceCardProps) {
  const formatPrice = (price: number) => "$" + new Intl.NumberFormat("en-US").format(price);
  const formatDuration = (m: number) => m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 > 0 ? ` ${m % 60}m` : ""}`;

  return (
    <div className="group bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#d4a853]/30 transition-all duration-500 overflow-hidden">
      {service.thumbnail ? (
        <div className="aspect-video overflow-hidden">
          <img src={service.thumbnail} alt={service.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
        </div>
      ) : (
        <div className="aspect-video flex items-center justify-center bg-[#111111] border-b border-[#2a2a2a]">
          <span className="text-5xl font-extralight text-[#d4a853]/15 tracking-wider">{service.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-6">
        <h3 className="text-base font-light text-[#f5e6cc] tracking-wide mb-2 group-hover:text-[#d4a853] transition-colors duration-300">{service.name}</h3>
        {service.description && (
          <div className="text-sm text-[#f5e6cc]/25 mb-4 line-clamp-2 font-light leading-relaxed [&>p]:m-0" dangerouslySetInnerHTML={{ __html: service.description }} />
        )}
        <div className="flex gap-4 text-[10px] tracking-[0.15em] uppercase text-[#f5e6cc]/20 mb-5">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3 h-3" />{formatDuration(service.duration)}
          </span>
          {service.requires_staff && service.staffs.length > 0 && (
            <span className="flex items-center gap-1.5">
              <Users className="w-3 h-3" />{service.staffs.length} specialist{service.staffs.length > 1 ? "s" : ""}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between pt-5 border-t border-[#ffffff]/5">
          <span className="text-xl font-light text-[#d4a853] tracking-wide">
            {service.price > 0 ? formatPrice(service.price) : "Complimentary"}
          </span>
          <Link to={`/reservations/book/${service.slug}`}>
            <Button className="rounded-none bg-transparent border border-[#d4a853]/40 text-[#d4a853] text-[10px] tracking-[0.2em] uppercase px-5 py-2 hover:bg-[#d4a853] hover:text-[#0d0d0d] transition-all duration-300">
              Reserve
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
