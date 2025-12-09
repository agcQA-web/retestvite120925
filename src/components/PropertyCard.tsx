import { useState } from 'react';
import { Heart, Star, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react';
import { Property } from '@/data/mockProperties';
import { Button } from '@/components/ui/button';

interface PropertyCardProps {
  property: Property;
  onWishlistToggle: (propertyId: string) => void;
  isWishlisted: boolean;
  style?: React.CSSProperties;
}

export function PropertyCard({ property, onWishlistToggle, isWishlisted, style }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHeartAnimating, setIsHeartAnimating] = useState(false);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsHeartAnimating(true);
    onWishlistToggle(property.id);
    setTimeout(() => setIsHeartAnimating(false), 400);
  };

  return (
    <div
      className="group cursor-pointer"
      style={style}
      onClick={() => console.log('View property:', property.id)}
    >
      {/* Image Carousel */}
      <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-3 shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-shadow duration-400">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400 ease-out"
          style={{
            filter: 'brightness(0.98) saturate(1.05)',
          }}
        />

        {/* Navigation Arrows */}
        {property.images.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
              onClick={handlePrevImage}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
              onClick={handleNextImage}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </>
        )}

        {/* Image Indicators */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {property.images.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? 'w-6 bg-white'
                    : 'w-1.5 bg-white/60'
                }`}
              />
            ))}
          </div>
        )}

        {/* Wishlist Heart */}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-3 right-3 h-8 w-8 rounded-full bg-transparent hover:bg-white/20 transition-all ${
            isHeartAnimating ? 'scale-125' : 'scale-100'
          }`}
          onClick={handleWishlistClick}
        >
          <Heart
            className={`w-5 h-5 transition-all duration-300 ${
              isWishlisted
                ? 'fill-[#FF385C] stroke-[#FF385C]'
                : 'fill-transparent stroke-white hover:scale-110'
            }`}
          />
        </Button>

        {/* Verified Badge */}
        {property.verified && (
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1 shadow-sm">
            <BadgeCheck className="w-3.5 h-3.5 text-[#00A699]" />
            <span className="text-xs font-semibold text-[#222222]">Verified</span>
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-[#222222] line-clamp-1 flex-1">
            {property.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-[#222222] stroke-[#222222]" />
            <span className="text-sm font-semibold text-[#222222]">
              {property.rating}
            </span>
            <span className="text-sm text-[#717171]">
              ({property.reviewCount})
            </span>
          </div>
        </div>

        <p className="text-sm text-[#717171] line-clamp-1">
          {property.title}
        </p>

        <p className="text-sm text-[#717171]">
          {property.guests} guests · {property.bedrooms} bedrooms · {property.bathrooms} baths
        </p>

        <div className="pt-1">
          <span className="text-base font-bold text-[#222222] font-[Manrope]">
            ${property.price}
          </span>
          <span className="text-sm text-[#717171]"> night</span>
        </div>
      </div>
    </div>
  );
}
