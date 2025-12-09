import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

export interface Filters {
  priceRange: [number, number];
  amenities: string[];
  propertyTypes: string[];
}

interface FiltersDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  matchingCount: number;
}

const amenitiesList = [
  'WiFi',
  'Pool',
  'Kitchen',
  'Parking',
  'Hot Tub',
  'Fireplace',
  'Beach Access',
  'Mountain View',
  'Lake View',
  'Ocean View',
];

const propertyTypesList = [
  'House',
  'Apartment',
  'Villa',
  'Cabin',
  'Cottage',
  'Treehouse',
];

export function FiltersDrawer({
  open,
  onOpenChange,
  filters,
  onFiltersChange,
  matchingCount,
}: FiltersDrawerProps) {
  const [localFilters, setLocalFilters] = useState<Filters>(filters);

  const handlePriceChange = (value: number[]) => {
    setLocalFilters({ ...localFilters, priceRange: [value[0], value[1]] });
  };

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = localFilters.amenities.includes(amenity)
      ? localFilters.amenities.filter((a) => a !== amenity)
      : [...localFilters.amenities, amenity];
    setLocalFilters({ ...localFilters, amenities: newAmenities });
  };

  const handlePropertyTypeToggle = (type: string) => {
    const newTypes = localFilters.propertyTypes.includes(type)
      ? localFilters.propertyTypes.filter((t) => t !== type)
      : [...localFilters.propertyTypes, type];
    setLocalFilters({ ...localFilters, propertyTypes: newTypes });
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    onOpenChange(false);
  };

  const handleClear = () => {
    const clearedFilters: Filters = {
      priceRange: [0, 1000],
      amenities: [],
      propertyTypes: [],
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg overflow-y-auto backdrop-blur-sm"
      >
        <SheetHeader className="border-b pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-2xl font-[Fraunces]">Filters</SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          <SheetDescription>
            Refine your search to find the perfect stay
          </SheetDescription>
        </SheetHeader>

        <div className="py-6 space-y-8">
          {/* Price Range */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-1">Price Range</h3>
              <p className="text-sm text-[#717171]">
                ${localFilters.priceRange[0]} - ${localFilters.priceRange[1]} per night
              </p>
            </div>
            <Slider
              min={0}
              max={1000}
              step={10}
              value={localFilters.priceRange}
              onValueChange={handlePriceChange}
              className="py-4"
            />
          </div>

          {/* Amenities */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Amenities</h3>
            <div className="grid grid-cols-2 gap-4">
              {amenitiesList.map((amenity) => (
                <div key={amenity} className="flex items-center space-x-2">
                  <Checkbox
                    id={`amenity-${amenity}`}
                    checked={localFilters.amenities.includes(amenity)}
                    onCheckedChange={() => handleAmenityToggle(amenity)}
                  />
                  <Label
                    htmlFor={`amenity-${amenity}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {amenity}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Property Types */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Property Type</h3>
            <div className="grid grid-cols-2 gap-4">
              {propertyTypesList.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={`type-${type}`}
                    checked={localFilters.propertyTypes.includes(type)}
                    onCheckedChange={() => handlePropertyTypeToggle(type)}
                  />
                  <Label
                    htmlFor={`type-${type}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t pt-4 pb-6 flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={handleClear}
            className="flex-1"
          >
            Clear all
          </Button>
          <Button
            onClick={handleApply}
            className="flex-1 bg-[#FF385C] hover:bg-[#E31C5F] text-white"
          >
            Show {matchingCount} {matchingCount === 1 ? 'place' : 'places'}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
