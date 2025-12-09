import { useState } from 'react';
import {
  Heart,
  Share2,
  Star,
  Wifi,
  Car,
  Coffee,
  Tv,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface PropertyHost {
  name: string;
  avatar: string;
  joinedDate: string;
  isSuperhost: boolean;
}

interface PropertyDetailProps {
  id: string;
  title: string;
  location: string;
  host: PropertyHost;
  rating: number;
  reviews: number;
  price: number;
  images: string[];
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: string[];
  description: string;
  highlights: string[];
  onWishlistToggle?: (id: string) => void;
  isWishlisted?: boolean;
}

export default function PropertyDetail({
  id,
  title,
  location,
  host,
  rating,
  reviews,
  price,
  images,
  guests,
  bedrooms,
  beds,
  bathrooms,
  amenities,
  description,
  highlights,
  onWishlistToggle,
  isWishlisted: initialWishlisted = false,
}: PropertyDetailProps) {
  const [isWishlisted, setIsWishlisted] = useState(initialWishlisted);

  const amenityIcons: { [key: string]: any } = {
    Wifi: Wifi,
    'Free parking': Car,
    TV: Tv,
    'Coffee maker': Coffee,
  };

  const handleWishlistClick = () => {
    setIsWishlisted(!isWishlisted);
    onWishlistToggle?.(id);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1
            className="text-2xl font-semibold text-[#222222]"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            {title}
          </h1>
          <div className="flex gap-3">
            <Button variant="ghost" size="sm" className="gap-2">
              <Share2 className="w-4 h-4" />
              Share
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2"
              onClick={handleWishlistClick}
            >
              <Heart
                className={`w-4 h-4 transition-all ${isWishlisted ? 'fill-[#FF385C] text-[#FF385C]' : ''}`}
              />
              Save
            </Button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="grid grid-cols-2 gap-2 rounded-xl overflow-hidden">
          <div className="col-span-1 row-span-2">
            <img
              src={images[0]}
              alt="Main view"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-400"
            />
          </div>
          {images.slice(1).map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`View ${idx + 2}`}
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-400"
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 pb-12">
        <div className="grid grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="col-span-2 space-y-8">
            {/* Title & Host */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2
                    className="text-xl font-semibold text-[#222222] mb-2"
                    style={{ fontFamily: 'Manrope, sans-serif' }}
                  >
                    Entire villa hosted by {host.name}
                  </h2>
                  <div className="flex items-center gap-4 text-[#717171]">
                    <span>{guests} guests</span>
                    <span>·</span>
                    <span>{bedrooms} bedrooms</span>
                    <span>·</span>
                    <span>{beds} beds</span>
                    <span>·</span>
                    <span>{bathrooms} bathrooms</span>
                  </div>
                </div>
                <Avatar className="w-14 h-14">
                  <AvatarImage src={host.avatar} />
                  <AvatarFallback>{host.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
              </div>
              {host.isSuperhost && (
                <Badge className="bg-[#00A699] text-white">Superhost</Badge>
              )}
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h3
                className="text-lg font-semibold text-[#222222] mb-3"
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                About this place
              </h3>
              <p className="text-[#717171] leading-relaxed">
                {description}
              </p>
            </div>

            <Separator />

            {/* Highlights */}
            <div>
              <h3
                className="text-lg font-semibold text-[#222222] mb-4"
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                What this place offers
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-[#FF385C] mt-0.5" />
                    <span className="text-[#222222]">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Amenities */}
            <div>
              <h3
                className="text-lg font-semibold text-[#222222] mb-4"
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                Amenities
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {amenities.map((amenity, idx) => {
                  const Icon = amenityIcons[amenity] || Wifi;
                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#717171]" />
                      <span className="text-[#222222]">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="col-span-1">
            <div className="sticky top-8 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <span
                    className="text-2xl font-bold text-[#222222]"
                    style={{ fontFamily: 'Manrope, sans-serif' }}
                  >
                    ${price}
                  </span>
                  <span className="text-[#717171]"> / night</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#FF385C] text-[#FF385C]" />
                  <span className="font-semibold text-[#222222]">
                    {rating}
                  </span>
                  <span className="text-[#717171]">({reviews})</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="grid grid-cols-2 border border-gray-300 rounded-lg overflow-hidden">
                  <div className="p-3 border-r border-gray-300">
                    <div className="text-xs font-semibold text-[#222222] mb-1">
                      CHECK-IN
                    </div>
                    <div className="text-sm text-[#717171]">Add date</div>
                  </div>
                  <div className="p-3">
                    <div className="text-xs font-semibold text-[#222222] mb-1">
                      CHECKOUT
                    </div>
                    <div className="text-sm text-[#717171]">Add date</div>
                  </div>
                </div>
                <div className="border border-gray-300 rounded-lg p-3">
                  <div className="text-xs font-semibold text-[#222222] mb-1">
                    GUESTS
                  </div>
                  <div className="text-sm text-[#717171]">1 guest</div>
                </div>
              </div>

              <Button className="w-full bg-[#FF385C] hover:bg-[#E31C5F] text-white py-6 text-base font-semibold">
                Reserve
              </Button>

              <p className="text-center text-sm text-[#717171] mt-4">
                You won't be charged yet
              </p>

              <Separator className="my-6" />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#717171] underline">
                    ${price} × 5 nights
                  </span>
                  <span className="text-[#222222]">${price * 5}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#717171] underline">Cleaning fee</span>
                  <span className="text-[#222222]">$75</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#717171] underline">Service fee</span>
                  <span className="text-[#222222]">$315</span>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex justify-between font-semibold text-[#222222]">
                <span>Total</span>
                <span>${price * 5 + 75 + 315}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
