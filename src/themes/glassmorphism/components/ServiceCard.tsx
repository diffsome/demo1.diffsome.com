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
    <div className="rounded-2xl overflow-hidden backdrop-blur-xl bg-white/30 border border-white/20 shadow-xl shadow-purple-500/10 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1 transition-all duration-500 group">
      {/* Image */}
      {service.thumbnail ? (
        <div className="aspect-video relative overflow-hidden">
          <img
            src={service.thumbnail}
            alt={service.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          {service.requires_payment && (service.deposit ?? 0) > 0 && (
            <span className="absolute top-3 right-3 px-3 py-1 text-xs font-medium text-white bg-white/20 backdrop-blur-md rounded-xl border border-white/30">
              Deposit {formatPrice(service.deposit!)}
            </span>
          )}
        </div>
      ) : (
        <div className="aspect-video relative bg-gradient-to-br from-indigo-100/50 via-purple-100/50 to-pink-100/50 flex items-center justify-center">
          <span className="text-5xl font-light bg-gradient-to-br from-purple-300 to-pink-300 bg-clip-text text-transparent">
            {service.name.charAt(0)}
          </span>
          {service.requires_payment && (service.deposit ?? 0) > 0 && (
            <span className="absolute top-3 right-3 px-3 py-1 text-xs font-medium text-purple-600 bg-white/40 backdrop-blur-md rounded-xl border border-white/30">
              Deposit {formatPrice(service.deposit!)}
            </span>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-5 backdrop-blur-sm bg-white/10">
        <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-1">
          {service.name}
        </h3>

        {service.description && (
          <div
            className="text-sm text-gray-500 mb-3 line-clamp-2 [&>p]:m-0"
            dangerouslySetInnerHTML={{ __html: service.description }}
          />
        )}

        <div className="flex flex-wrap gap-2 text-sm text-gray-500 mb-4">
          <span className="flex items-center gap-1 px-2 py-1 bg-white/30 backdrop-blur-sm rounded-lg text-xs">
            <Clock className="w-3.5 h-3.5" />
            {formatDuration(service.duration)}
          </span>
          {service.requires_staff && service.staffs.length > 0 && (
            <span className="flex items-center gap-1 px-2 py-1 bg-white/30 backdrop-blur-sm rounded-lg text-xs">
              <Users className="w-3.5 h-3.5" />
              {service.staffs.length} staff
            </span>
          )}
          {service.requires_payment && (
            <span className="flex items-center gap-1 px-2 py-1 bg-white/30 backdrop-blur-sm rounded-lg text-xs">
              <CreditCard className="w-3.5 h-3.5" />
              Payment
            </span>
          )}
        </div>

        <div className="pt-3 border-t border-white/20">
          <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
            {service.price > 0 ? formatPrice(service.price) : "Free"}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="p-5 pt-0">
        <Link to={`/reservations/book/${service.slug}`} className="block">
          <button className="w-full py-3 bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 text-white text-sm font-medium rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300">
            Book Now
          </button>
        </Link>
      </div>
    </div>
  );
}
