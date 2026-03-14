import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, CreditCard } from "lucide-react";
import type { ReservationService } from "@diffsome/sdk";

interface ServiceCardProps { service: ReservationService; }

export function ServiceCard({ service }: ServiceCardProps) {
  const formatPrice = (price: number) => "$" + new Intl.NumberFormat("en-US").format(price);
  const formatDuration = (minutes: number) => minutes < 60 ? `${minutes} min` : `${Math.floor(minutes/60)}h${minutes%60>0?` ${minutes%60}m`:""}`;

  return (
    <div className="overflow-hidden rounded-3xl transition-all hover:-translate-y-1" style={{ background: '#faf6f0', border: '2px solid #e8ddd0' }}>
      {service.thumbnail ? (
        <div className="aspect-video overflow-hidden"><img src={service.thumbnail} alt={service.name} className="w-full h-full object-cover" /></div>
      ) : (
        <div className="aspect-video flex items-center justify-center" style={{ background: '#f0e8d8' }}>
          <span className="text-4xl font-bold" style={{ color: '#d4b896' }}>{service.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-5">
        <h3 className="font-bold text-lg mb-2" style={{ color: '#6b4c3b' }}>{service.name}</h3>
        {service.description && <div className="text-sm mb-3 line-clamp-2 [&>p]:m-0" style={{ color: '#a08060' }} dangerouslySetInnerHTML={{ __html: service.description }} />}
        <div className="flex flex-wrap gap-2 text-xs mb-3" style={{ color: '#7c8c6e' }}>
          <span className="flex items-center gap-1 px-2 py-1 rounded-full" style={{ background: '#e8ddd0' }}><Clock className="w-3 h-3" />{formatDuration(service.duration)}</span>
          {service.requires_staff && service.staffs.length > 0 && <span className="flex items-center gap-1 px-2 py-1 rounded-full" style={{ background: '#e8ddd0' }}><Users className="w-3 h-3" />{service.staffs.length} staff</span>}
        </div>
        <div className="flex items-center justify-between pt-3" style={{ borderTop: '2px dashed #e8ddd0' }}>
          <span className="font-bold text-xl" style={{ color: '#c4703f' }}>{service.price > 0 ? formatPrice(service.price) : "Free"}</span>
          <Link to={`/reservations/book/${service.slug}`}><Button className="rounded-full text-white" style={{ background: '#c4703f' }}>Book Now</Button></Link>
        </div>
      </div>
    </div>
  );
}
