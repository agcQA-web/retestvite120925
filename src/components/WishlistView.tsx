import { X } from 'lucide-react';
import { Property } from '@/data/mockProperties';
import { PropertyCard } from './PropertyCard';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

interface WishlistViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  properties: Property[];
  wishlistedIds: Set<string>;
  onWishlistToggle: (propertyId: string) => void;
}

export function WishlistView({
  open,
  onOpenChange,
  properties,
  wishlistedIds,
  onWishlistToggle,
}: WishlistViewProps) {
  const wishlistedProperties = properties.filter((p) => wishlistedIds.has(p.id));

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-2xl overflow-y-auto"
      >
        <SheetHeader className="border-b pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-2xl font-[Fraunces]">
              Wishlist ({wishlistedProperties.length})
            </SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </SheetHeader>

        <div className="py-6">
          {wishlistedProperties.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">💙</div>
              <h3 className="text-xl font-semibold mb-2">No saved properties yet</h3>
              <p className="text-[#717171]">
                Start exploring and save your favorite places
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {wishlistedProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onWishlistToggle={onWishlistToggle}
                  isWishlisted={true}
                />
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
