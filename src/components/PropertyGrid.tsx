import { useEffect, useRef, useState } from 'react';
import { PropertyCard } from './PropertyCard';
import { Property } from '@/data/mockProperties';
import { Skeleton } from '@/components/ui/skeleton';

interface PropertyGridProps {
  properties: Property[];
  wishlistedIds: Set<string>;
  onWishlistToggle: (propertyId: string) => void;
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
}

export function PropertyGrid({
  properties,
  wishlistedIds,
  onWishlistToggle,
  onLoadMore,
  hasMore,
  isLoading,
}: PropertyGridProps) {
  const observerTarget = useRef<HTMLDivElement>(null);
  const [visibleProperties, setVisibleProperties] = useState<Property[]>([]);

  useEffect(() => {
    // Stagger property entrance
    properties.forEach((property, index) => {
      setTimeout(() => {
        setVisibleProperties((prev) => {
          if (prev.find((p) => p.id === property.id)) return prev;
          return [...prev, property];
        });
      }, index * 50);
    });
  }, [properties]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoading, onLoadMore]);

  return (
    <div className="max-w-7xl mx-auto px-8 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {visibleProperties.map((property, index) => (
          <PropertyCard
            key={property.id}
            property={property}
            onWishlistToggle={onWishlistToggle}
            isWishlisted={wishlistedIds.has(property.id)}
            style={{
              animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`,
            }}
          />
        ))}

        {/* Loading Skeletons */}
        {isLoading &&
          Array.from({ length: 8 }).map((_, index) => (
            <div key={`skeleton-${index}`} className="space-y-3">
              <Skeleton className="aspect-[16/10] rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
      </div>

      {/* Intersection Observer Target */}
      <div ref={observerTarget} className="h-10" />

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
