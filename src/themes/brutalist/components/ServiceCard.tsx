import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, Users } from "lucide-react";
import type { ReservationService } from "@diffsome/sdk";
interface ServiceCardProps { service: ReservationService; }
export function ServiceCard({ service }: ServiceCardProps) {
  const formatPrice = (price: number) => "$" + new Intl.NumberFormat("en-US").format(price);
  const formatDuration = (m: number) => m < 60 ? `${m}MIN` : `${Math.floor(m/60)}H${m%60>0?`${m%60}M`:""}`;
  return (
    <div className="border-4 border-black bg-white hover:bg-black hover:text-white transition-all group">
      {service.thumbnail ? (
        <div className="aspect-video overflow-hidden border-b-4 border-black"><img src={service.thumbnail} alt={service.name} className="w-full h-full object-cover group-hover:grayscale" /></div>
      ) : (
        <div className="aspect-video flex items-center justify-center border-b-4 border-black bg-gray-100 group-hover:bg-gray-900">
          <span className="font-mono text-6xl font-black text-gray-200 group-hover:text-gray-700">{service.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-4">
        <h3 className="font-mono font-black text-lg uppercase mb-2">{service.name}</h3>
        {service.description && <div className="font-mono text-xs mb-3 line-clamp-2 text-gray-500 group-hover:text-gray-300 [&>p]:m-0" dangerouslySetInnerHTML={{ __html: service.description }} />}
        <div className="flex gap-3 font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-3">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDuration(service.duration)}</span>
          {service.requires_staff && service.staffs.length > 0 && <span className="flex items-center gap-1"><Users className="w-3 h-3" />{service.staffs.length}</span>}
        </div>
        <div className="flex items-center justify-between pt-3 border-t-4 border-current">
          <span className="font-mono font-black text-2xl">{service.price > 0 ? formatPrice(service.price) : "FREE"}</span>
          <Link to={`/reservations/book/${service.slug}`}>
            <Button className="font-mono text-xs font-bold uppercase border-2 border-current bg-transparent hover:bg-white hover:text-black rounded-none">BOOK</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
