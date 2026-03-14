import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, CreditCard } from "lucide-react";
import type { ReservationService } from "@diffsome/sdk";

interface ServiceCardProps {
  service: ReservationService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const formatPrice = (price: number) => {
    return "$" + new Intl.NumberFormat("en-US").format(price);
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
  };

  return (
    <div className="group border border-gray-100 hover:border-gray-200 transition-colors duration-500">
      {/* Image area */}
      {service.thumbnail ? (
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={service.thumbnail}
            alt={service.name}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
          />
        </div>
      ) : (
        <div className="aspect-[16/10] flex items-center justify-center" style={{ backgroundColor: "#f7f7f5" }}>
          <span className="text-3xl font-extralight text-gray-200">
            {service.name.charAt(0)}
          </span>
        </div>
      )}

      {/* Content */}
      <div className="p-8 space-y-4">
        <h3 className="text-base font-light tracking-wide text-gray-900 line-clamp-1">
          {service.name}
        </h3>

        {service.description && (
          <div
            className="text-sm font-light text-gray-400 line-clamp-2 tracking-wide [&>p]:m-0"
            dangerouslySetInnerHTML={{ __html: service.description }}
          />
        )}

        <div className="flex flex-wrap gap-6 text-[10px] tracking-[0.2em] uppercase text-gray-400">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3 h-3" strokeWidth={1} />
            {formatDuration(service.duration)}
          </span>
          {service.requires_staff && service.staffs.length > 0 && (
            <span className="flex items-center gap-1.5">
              <Users className="w-3 h-3" strokeWidth={1} />
              {service.staffs.length} staff
            </span>
          )}
          {service.requires_payment && (
            <span className="flex items-center gap-1.5">
              <CreditCard className="w-3 h-3" strokeWidth={1} />
              Payment
            </span>
          )}
        </div>

        {service.requires_payment && (service.deposit ?? 0) > 0 && (
          <p className="text-[10px] tracking-[0.15em] uppercase text-gray-400">
            Deposit {formatPrice(service.deposit!)}
          </p>
        )}

        <div className="pt-4 border-t border-gray-100">
          <span className="text-lg font-light tracking-wider" style={{ color: "#1a1a1a" }}>
            {service.price > 0 ? formatPrice(service.price) : "Complimentary"}
          </span>
        </div>
      </div>

      {/* Book button */}
      <div className="px-8 pb-8">
        <Link to={`/reservations/book/${service.slug}`} className="block">
          <button className="w-full py-3 border border-gray-900 text-xs tracking-[0.25em] uppercase text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-500">
            Book Now
          </button>
        </Link>
      </div>
    </div>
  );
}
