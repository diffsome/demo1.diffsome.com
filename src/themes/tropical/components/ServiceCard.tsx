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
    <Card className="overflow-hidden hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300 rounded-3xl border-2 border-teal-100 bg-white group hover:-translate-y-1">
      {service.thumbnail ? (
        <div className="aspect-video relative overflow-hidden">
          <img
            src={service.thumbnail}
            alt={service.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {service.requires_payment && (service.deposit ?? 0) > 0 && (
            <Badge className="absolute top-3 right-3 bg-[#ffd43b] text-gray-900 border-0 rounded-full font-bold shadow-md">
              Deposit {formatPrice(service.deposit!)}
            </Badge>
          )}
        </div>
      ) : (
        <div className="aspect-video relative bg-gradient-to-br from-[#f0fffe] via-[#e6fff9] to-[#f0fffe] flex items-center justify-center">
          <span className="text-5xl font-extrabold text-[#20c997]/30">
            {service.name.charAt(0)}
          </span>
          {service.requires_payment && (service.deposit ?? 0) > 0 && (
            <Badge className="absolute top-3 right-3 bg-[#ffd43b] text-gray-900 border-0 rounded-full font-bold shadow-md">
              Deposit {formatPrice(service.deposit!)}
            </Badge>
          )}
        </div>
      )}

      <CardContent className="p-5">
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-1 group-hover:text-[#0ca678] transition-colors">
          {service.name}
        </h3>

        {service.description && (
          <div
            className="text-gray-500 text-sm mb-4 line-clamp-2 [&>p]:m-0"
            dangerouslySetInnerHTML={{ __html: service.description }}
          />
        )}

        <div className="flex flex-wrap gap-2 text-sm">
          <div className="flex items-center gap-1.5 bg-[#20c997]/10 text-[#0ca678] px-3 py-1.5 rounded-full font-medium">
            <Clock className="w-4 h-4" />
            <span>{formatDuration(service.duration)}</span>
          </div>
          {service.requires_staff && service.staffs.length > 0 && (
            <div className="flex items-center gap-1.5 bg-[#ffd43b]/20 text-amber-700 px-3 py-1.5 rounded-full font-medium">
              <Users className="w-4 h-4" />
              <span>{service.staffs.length} staff</span>
            </div>
          )}
          {service.requires_payment && (
            <div className="flex items-center gap-1.5 bg-[#ff6b6b]/10 text-[#ff6b6b] px-3 py-1.5 rounded-full font-medium">
              <CreditCard className="w-4 h-4" />
              <span>Payment</span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-teal-100">
          <span className="text-2xl font-extrabold text-[#0ca678]">
            {service.price > 0 ? formatPrice(service.price) : "Free"}
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Link to={`/reservations/book/${service.slug}`} className="w-full">
          <Button className="w-full bg-[#0ca678] text-white hover:bg-[#099268] border-0 shadow-lg shadow-teal-500/20 hover:shadow-xl transition-all rounded-2xl h-12 font-bold text-sm">
            Book Now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
