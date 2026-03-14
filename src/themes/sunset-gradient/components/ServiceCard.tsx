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
    <div className="p-[2px] rounded-2xl bg-gradient-to-br from-orange-300/30 via-pink-300/30 to-purple-300/30 hover:from-orange-500 hover:via-pink-500 hover:to-purple-600 transition-all duration-500 group">
      <Card className="overflow-hidden rounded-[14px] border-0 bg-white">
        {service.thumbnail ? (
          <div className="aspect-video relative overflow-hidden">
            <img
              src={service.thumbnail}
              alt={service.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {service.requires_payment && (service.deposit ?? 0) > 0 && (
              <Badge className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white border-0 shadow-md">
                Deposit {formatPrice(service.deposit!)}
              </Badge>
            )}
          </div>
        ) : (
          <div className="aspect-video relative bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 flex items-center justify-center">
            <span className="text-4xl font-bold bg-gradient-to-br from-orange-400 to-pink-400 bg-clip-text text-transparent">
              {service.name.charAt(0)}
            </span>
            {service.requires_payment && (service.deposit ?? 0) > 0 && (
              <Badge className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white border-0 shadow-md">
                Deposit {formatPrice(service.deposit!)}
              </Badge>
            )}
          </div>
        )}

        <CardContent className="p-5">
          <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1 group-hover:text-orange-600 transition-colors">
            {service.name}
          </h3>

          {service.description && (
            <div
              className="text-gray-500 text-sm mb-4 line-clamp-2 [&>p]:m-0"
              dangerouslySetInnerHTML={{ __html: service.description }}
            />
          )}

          <div className="flex flex-wrap gap-3 text-sm text-gray-500">
            <div className="flex items-center gap-1.5 bg-orange-50 px-2.5 py-1 rounded-full">
              <Clock className="w-4 h-4 text-orange-500" />
              <span>{formatDuration(service.duration)}</span>
            </div>
            {service.requires_staff && service.staffs.length > 0 && (
              <div className="flex items-center gap-1.5 bg-pink-50 px-2.5 py-1 rounded-full">
                <Users className="w-4 h-4 text-pink-500" />
                <span>{service.staffs.length} staff</span>
              </div>
            )}
            {service.requires_payment && (
              <div className="flex items-center gap-1.5 bg-purple-50 px-2.5 py-1 rounded-full">
                <CreditCard className="w-4 h-4 text-purple-500" />
                <span>Payment Required</span>
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-orange-100/50">
            <span className="text-xl font-extrabold bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              {service.price > 0 ? formatPrice(service.price) : "Free"}
            </span>
          </div>
        </CardContent>

        <CardFooter className="p-5 pt-0">
          <Link to={`/reservations/book/${service.slug}`} className="w-full">
            <Button className="w-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white border-0 shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/40 transition-all rounded-xl h-11 font-semibold">
              Book Now
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
