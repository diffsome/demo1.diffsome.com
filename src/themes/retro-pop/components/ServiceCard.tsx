import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, Users } from "lucide-react";
import type { ReservationService } from "@diffsome/sdk";

interface ServiceCardProps { service: ReservationService; }

export function ServiceCard({ service }: ServiceCardProps) {
  const formatPrice = (price: number) => "$" + new Intl.NumberFormat("en-US").format(price);
  const formatDuration = (m: number) => m < 60 ? `${m}min` : `${Math.floor(m/60)}h${m%60>0?` ${m%60}m`:""}`;

  return (
    <div className="group bg-white border-4 border-black rounded-2xl overflow-hidden hover:-translate-y-2 hover:rotate-1 transition-all duration-300" style={{ boxShadow: '6px 6px 0 #0066ff' }}>
      {service.thumbnail ? (
        <div className="aspect-video overflow-hidden border-b-4 border-black">
          <img src={service.thumbnail} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
        </div>
      ) : (
        <div className="aspect-video flex items-center justify-center border-b-4 border-black bg-[#ffed00]">
          <span className="text-7xl font-black text-black/20" style={{ fontFamily: 'Impact, sans-serif' }}>{service.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-5">
        <h3 className="font-black text-xl uppercase mb-2">{service.name}</h3>
        {service.description && (
          <div className="text-sm text-gray-500 line-clamp-2 mb-3 [&>p]:m-0" dangerouslySetInnerHTML={{ __html: service.description }} />
        )}
        <div className="flex gap-3 text-[11px] font-bold text-gray-400 mb-4">
          <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full border border-black/10"><Clock className="w-3 h-3" />{formatDuration(service.duration)}</span>
          {service.requires_staff && service.staffs.length > 0 && (
            <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full border border-black/10"><Users className="w-3 h-3" />{service.staffs.length} staff</span>
          )}
        </div>
        <div className="flex items-center justify-between pt-4 border-t-4 border-[#ffed00]">
          <span className="font-black text-2xl text-[#ff1493]">{service.price > 0 ? formatPrice(service.price) : "FREE"}</span>
          <Link to={`/reservations/book/${service.slug}`}>
            <Button className="bg-[#0066ff] text-white font-extrabold text-xs uppercase border-2 border-black rounded-full px-5 hover:bg-[#ff1493] hover:-translate-y-0.5 transition-all" style={{ boxShadow: '2px 2px 0 black' }}>
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
