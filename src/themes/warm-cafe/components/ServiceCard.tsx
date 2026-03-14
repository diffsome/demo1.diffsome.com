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
    <div
      className="group rounded-xl overflow-hidden border-2 hover:shadow-lg transition-all duration-300"
      style={{ borderColor: "#e8ddd0", backgroundColor: "#fdf5e6" }}
    >
      {/* Image */}
      {service.thumbnail ? (
        <div className="aspect-video relative overflow-hidden">
          <img
            src={service.thumbnail}
            alt={service.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {service.requires_payment && (service.deposit ?? 0) > 0 && (
            <span
              className="absolute top-3 right-3 px-3 py-1 text-xs font-medium rounded-full"
              style={{ backgroundColor: "#d4a574", color: "#3e2a1a" }}
            >
              Deposit {formatPrice(service.deposit!)}
            </span>
          )}
        </div>
      ) : (
        <div className="aspect-video relative flex items-center justify-center" style={{ backgroundColor: "#f5f0e8" }}>
          <span className="text-4xl font-serif italic" style={{ color: "#d4a574" }}>
            {service.name.charAt(0)}
          </span>
          {service.requires_payment && (service.deposit ?? 0) > 0 && (
            <span
              className="absolute top-3 right-3 px-3 py-1 text-xs font-medium rounded-full"
              style={{ backgroundColor: "#d4a574", color: "#3e2a1a" }}
            >
              Deposit {formatPrice(service.deposit!)}
            </span>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        <h3 className="font-serif font-semibold text-lg mb-2 line-clamp-1" style={{ color: "#3e2a1a" }}>
          {service.name}
        </h3>

        {service.description && (
          <div
            className="text-sm mb-3 line-clamp-2 [&>p]:m-0"
            style={{ color: "#a0856e" }}
            dangerouslySetInnerHTML={{ __html: service.description }}
          />
        )}

        <div className="flex flex-wrap gap-3 text-sm mb-4" style={{ color: "#a0856e" }}>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {formatDuration(service.duration)}
          </span>
          {service.requires_staff && service.staffs.length > 0 && (
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {service.staffs.length} staff
            </span>
          )}
          {service.requires_payment && (
            <span className="flex items-center gap-1">
              <CreditCard className="w-4 h-4" />
              Payment
            </span>
          )}
        </div>

        <div className="pt-3" style={{ borderTop: "2px solid #e8ddd0" }}>
          <span className="text-xl font-serif font-bold" style={{ color: "#6f4e37" }}>
            {service.price > 0 ? formatPrice(service.price) : "Free"}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 pb-5">
        <Link to={`/reservations/book/${service.slug}`} className="block">
          <button
            className="w-full py-3 rounded-lg text-sm font-semibold transition-all duration-300 hover:opacity-90"
            style={{ backgroundColor: "#6f4e37", color: "#fdf5e6" }}
          >
            Book Now
          </button>
        </Link>
      </div>
    </div>
  );
}
