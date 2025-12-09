import { useState, useMemo } from 'react';
import { Header } from './Header';
import { SearchHero } from './SearchHero';
import { CategoryFilter } from './CategoryFilter';
import { PropertyGrid } from './PropertyGrid';
import { MapView } from './MapView';
import { MapToggle } from './MapToggle';
import { FiltersDrawer, Filters } from './FiltersDrawer';
import { WishlistView } from './WishlistView';
import { mockProperties, Property } from '@/data/mockProperties';
import { DateRange } from 'react-day-picker';

function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [wishlistedIds, setWishlistedIds] = useState<Set<string>>(new Set());
  const [showMap, setShowMap] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [displayedCount, setDisplayedCount] = useState(12);
  const [isLoading, setIsLoading] = useState(false);
  
  const [searchParams, setSearchParams] = useState<{
    location: string;
    dates: DateRange | undefined;
    guests: number;
  }>({
    location: '',
    dates: undefined,
    guests: 1,
  });

  const [filters, setFilters] = useState<Filters>({
    priceRange: [0, 1000],
    amenities: [],
    propertyTypes: [],
  });

  // Filter properties based on all criteria
  const filteredProperties = useMemo(() => {
    let filtered = mockProperties;

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Price filter
    filtered = filtered.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Amenities filter
    if (filters.amenities.length > 0) {
      filtered = filtered.filter((p) =>
        filters.amenities.every((amenity) => p.amenities.includes(amenity))
      );
    }

    // Guest filter
    filtered = filtered.filter((p) => p.guests >= searchParams.guests);

    return filtered;
  }, [selectedCategory, filters, searchParams.guests]);

  const displayedProperties = filteredProperties.slice(0, displayedCount);
  const hasMore = displayedCount < filteredProperties.length;

  const handleLoadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      setDisplayedCount((prev) => Math.min(prev + 8, filteredProperties.length));
      setIsLoading(false);
    }, 500);
  };

  const handleWishlistToggle = (propertyId: string) => {
    setWishlistedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId);
      } else {
        newSet.add(propertyId);
      }
      return newSet;
    });
  };

  const handleSearch = (
    location: string,
    dates: DateRange | undefined,
    guests: number
  ) => {
    setSearchParams({ location, dates, guests });
  };

  const handlePropertySelect = (property: Property) => {
    console.log('Selected property:', property);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-noise">
      <Header
        wishlistCount={wishlistedIds.size}
        onWishlistClick={() => setShowWishlist(true)}
        onFiltersClick={() => setShowFilters(true)}
      />

      <SearchHero onSearch={handleSearch} />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {showMap ? (
        <div className="max-w-7xl mx-auto px-8 py-12">
          <MapView
            properties={displayedProperties}
            onPropertySelect={handlePropertySelect}
          />
        </div>
      ) : (
        <PropertyGrid
          properties={displayedProperties}
          wishlistedIds={wishlistedIds}
          onWishlistToggle={handleWishlistToggle}
          onLoadMore={handleLoadMore}
          hasMore={hasMore}
          isLoading={isLoading}
        />
      )}

      <MapToggle showMap={showMap} onToggle={() => setShowMap(!showMap)} />

      <FiltersDrawer
        open={showFilters}
        onOpenChange={setShowFilters}
        filters={filters}
        onFiltersChange={setFilters}
        matchingCount={filteredProperties.length}
      />

      <WishlistView
        open={showWishlist}
        onOpenChange={setShowWishlist}
        properties={mockProperties}
        wishlistedIds={wishlistedIds}
        onWishlistToggle={handleWishlistToggle}
      />
    </div>
  );
}

export default Home;
