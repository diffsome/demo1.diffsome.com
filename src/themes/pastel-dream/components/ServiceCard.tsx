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
    <div className="group bg-white/70 rounded-2xl overflow-hidden border-2 border-purple-100 hover:border-pink-200 hover:shadow-xl hover:shadow-purple-200/30 hover:-translate-y-1 transition-all duration-300">
      {service.thumbnail ? (
        <div className="aspect-video overflow-hidden">
          <img src={service.thumbnail} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
      ) : (
        <div className="aspect-video flex items-center justify-center" style={{ background: "linear-gradient(135deg, #a8e6cf 0%, #c8b6e2 50%, #f4a8c7 100%)" }}>
          <span className="text-5xl font-bold text-white/60">{service.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-5">
        <h3 className="font-semibold text-gray-700 text-lg mb-2 group-hover:text-purple-600 transition-colors">{service.name}</h3>
        {service.description && (
          <div className="text-sm text-gray-400 mb-3 line-clamp-2 [&>p]:m-0" dangerouslySetInnerHTML={{ __html: service.description }} />
        )}
        <div className="flex gap-3 text-xs text-purple-400/70 mb-4">
          <span className="flex items-center gap-1 bg-purple-50 px-3 py-1 rounded-full">
            <Clock className="w-3 h-3" />{formatDuration(service.duration)}
          </span>
          {service.requires_staff && service.staffs.length > 0 && (
            <span className="flex items-center gap-1 bg-pink-50 px-3 py-1 rounded-full">
              <Users className="w-3 h-3" />{service.staffs.length} staff
            </span>
          )}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-purple-100/50">
          <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            {service.price > 0 ? formatPrice(service.price) : "Free"}
          </span>
          <Link to={`/reservations/book/${service.slug}`}>
            <Button className="rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white text-sm font-medium px-5 hover:shadow-lg hover:shadow-purple-300/40 transition-all border-0">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
