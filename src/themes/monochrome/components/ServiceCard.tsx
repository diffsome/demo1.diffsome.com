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
    <Card className="overflow-hidden border-2 border-gray-200 hover:border-black transition-all duration-300 rounded-none shadow-none group">
      {service.thumbnail ? (
        <div className="aspect-video relative overflow-hidden border-b-2 border-gray-200 group-hover:border-black transition-colors">
          <img
            src={service.thumbnail}
            alt={service.name}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          {service.requires_payment && (service.deposit ?? 0) > 0 && (
            <Badge className="absolute top-3 right-3 bg-black text-white border-0 rounded-none text-[10px] uppercase tracking-[0.1em]">
              Deposit {formatPrice(service.deposit!)}
            </Badge>
          )}
        </div>
      ) : (
        <div className="aspect-video relative bg-gray-50 flex items-center justify-center border-b-2 border-gray-200 group-hover:border-black transition-colors">
          <span className="text-6xl font-black text-gray-200 group-hover:text-gray-300 transition-colors">
            {service.name.charAt(0)}
          </span>
          {service.requires_payment && (service.deposit ?? 0) > 0 && (
            <Badge className="absolute top-3 right-3 bg-black text-white border-0 rounded-none text-[10px] uppercase tracking-[0.1em]">
              Deposit {formatPrice(service.deposit!)}
            </Badge>
          )}
        </div>
      )}

      <CardContent className="p-5">
        <h3 className="font-black text-lg text-black mb-2 line-clamp-1 uppercase tracking-wide">
          {service.name}
        </h3>

        {service.description && (
          <div
            className="text-gray-400 text-sm mb-4 line-clamp-2 [&>p]:m-0 font-light"
            dangerouslySetInnerHTML={{ __html: service.description }}
          />
        )}

        <div className="flex flex-wrap gap-4 text-[11px] text-gray-400 uppercase tracking-[0.1em]">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{formatDuration(service.duration)}</span>
          </div>
          {service.requires_staff && service.staffs.length > 0 && (
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{service.staffs.length} staff</span>
            </div>
          )}
          {service.requires_payment && (
            <div className="flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Payment Required</span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t-2 border-gray-100">
          <span className="text-3xl font-black text-black tracking-tight">
            {service.price > 0 ? formatPrice(service.price) : "Free"}
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Link to={`/reservations/book/${service.slug}`} className="w-full">
          <Button className="w-full bg-black text-white hover:bg-gray-800 border-0 rounded-none h-12 text-xs font-bold uppercase tracking-[0.2em]">
            Book Now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
