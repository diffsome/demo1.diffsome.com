import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, Users } from "lucide-react";
import type { ReservationService } from "@diffsome/sdk";

interface ServiceCardProps { service: ReservationService; }

export function ServiceCard({ service }: ServiceCardProps) {
  const formatPrice = (price: number) => "$" + new Intl.NumberFormat("en-US").format(price);
  const formatDuration = (m: number) => m < 60 ? `${m} min` : `${Math.floor(m/60)}h ${m%60>0?`${m%60}m`:""}`;

  return (
    <div className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
      {service.thumbnail ? (
        <div className="aspect-video overflow-hidden">
          <img src={service.thumbnail} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
      ) : (
        <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-[#f8fbff] to-[#e2e8f0]">
          <span className="text-5xl font-light text-[#60a5fa]/30">{service.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-6">
        <h3 className="text-base font-semibold text-[#1e3a5f] mb-2">{service.name}</h3>
        {service.description && (
          <div className="text-sm text-gray-400 mb-4 line-clamp-2 leading-relaxed [&>p]:m-0" dangerouslySetInnerHTML={{ __html: service.description }} />
        )}
        <div className="flex items-center gap-4 text-xs text-gray-300 mb-5">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{formatDuration(service.duration)}</span>
          {service.requires_staff && service.staffs.length > 0 && (
            <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{service.staffs.length} available</span>
          )}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-xl font-semibold text-[#1e3a5f]">{service.price > 0 ? formatPrice(service.price) : "Free"}</span>
          <Link to={`/reservations/book/${service.slug}`}>
            <Button className="bg-[#0ea5e9] hover:bg-[#0ea5e9]/90 text-white text-sm font-medium rounded-lg px-5">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
