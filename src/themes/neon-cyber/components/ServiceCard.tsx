import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, CreditCard } from "lucide-react";
import type { ReservationService } from "@diffsome/sdk";

interface ServiceCardProps { service: ReservationService; }

export function ServiceCard({ service }: ServiceCardProps) {
  const formatPrice = (price: number) => "$" + new Intl.NumberFormat("en-US").format(price);
  const formatDuration = (minutes: number) => minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h${minutes % 60 > 0 ? ` ${minutes % 60}m` : ""}`;

  return (
    <div className="overflow-hidden rounded-lg border border-cyan-500/20 transition-all hover:border-cyan-400/40" style={{ background: 'rgba(10,10,15,0.8)' }}>
      {service.thumbnail ? (
        <div className="aspect-video overflow-hidden relative" style={{ borderBottom: '1px solid rgba(0,255,245,0.15)' }}>
          <img src={service.thumbnail} alt={service.name} className="w-full h-full object-cover opacity-80" />
        </div>
      ) : (
        <div className="aspect-video flex items-center justify-center" style={{ background: '#111827', borderBottom: '1px solid rgba(0,255,245,0.15)' }}>
          <span className="font-mono text-4xl text-cyan-500/20">{service.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-4">
        <h3 className="font-mono text-sm font-bold text-gray-200 mb-2">{service.name}</h3>
        {service.description && <div className="text-xs font-mono text-gray-500 mb-3 line-clamp-2 [&>p]:m-0" dangerouslySetInnerHTML={{ __html: service.description }} />}
        <div className="flex flex-wrap gap-3 text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-3">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDuration(service.duration)}</span>
          {service.requires_staff && service.staffs.length > 0 && <span className="flex items-center gap-1"><Users className="w-3 h-3" />{service.staffs.length}</span>}
        </div>
        <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid rgba(0,255,245,0.1)' }}>
          <span className="font-mono font-bold text-lg" style={{ color: '#00fff5' }}>{service.price > 0 ? formatPrice(service.price) : "FREE"}</span>
          <Link to={`/reservations/book/${service.slug}`}>
            <Button size="sm" className="font-mono text-xs uppercase tracking-wider border border-cyan-500/50 bg-transparent text-cyan-400 hover:bg-cyan-500/10">Book</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
