import { useState } from 'react';
import { Search, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { DateRange } from 'react-day-picker';

interface SearchHeroProps {
  onSearch: (location: string, dates: DateRange | undefined, guests: number) => void;
}

export function SearchHero({ onSearch }: SearchHeroProps) {
  const [location, setLocation] = useState('');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [guests, setGuests] = useState(1);
  const [showGuestPicker, setShowGuestPicker] = useState(false);

  const handleSearch = () => {
    onSearch(location, dateRange, guests);
  };

  return (
    <div className="relative py-12 px-8 bg-gradient-to-br from-[#FAF9F6] to-[#FFF5F0] text-noise">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-[#222222] mb-3 font-[Fraunces]">
          Find your next adventure
        </h1>
        <p className="text-lg text-[#717171] mb-8 font-[Manrope]">
          Discover unique stays and experiences around the world
        </p>

        <div className="bg-white rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-shadow duration-300 p-2 flex flex-col md:flex-row gap-2 md:gap-0 md:divide-x">
          {/* Location */}
          <div className="flex-1 px-6 py-3 flex items-center gap-3">
            <Search className="w-5 h-5 text-[#717171]" />
            <div className="flex-1">
              <label className="text-xs font-semibold text-[#222222] block mb-1">
                Where
              </label>
              <Input
                type="text"
                placeholder="Search destinations"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="border-0 p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0 text-sm placeholder:text-[#717171]"
              />
            </div>
          </div>

          {/* Dates */}
          <Popover>
            <PopoverTrigger asChild>
              <div className="flex-1 px-6 py-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50 rounded-full transition-colors">
                <Calendar className="w-5 h-5 text-[#717171]" />
                <div className="flex-1">
                  <label className="text-xs font-semibold text-[#222222] block mb-1">
                    When
                  </label>
                  <div className="text-sm text-[#717171]">
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, 'MMM d')} - {format(dateRange.to, 'MMM d')}
                        </>
                      ) : (
                        format(dateRange.from, 'MMM d')
                      )
                    ) : (
                      'Add dates'
                    )}
                  </div>
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="range"
                selected={dateRange}
                onSelect={setDateRange}
                numberOfMonths={2}
                className="rounded-md"
              />
            </PopoverContent>
          </Popover>

          {/* Guests */}
          <Popover open={showGuestPicker} onOpenChange={setShowGuestPicker}>
            <PopoverTrigger asChild>
              <div className="flex-1 px-6 py-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50 rounded-full transition-colors">
                <Users className="w-5 h-5 text-[#717171]" />
                <div className="flex-1">
                  <label className="text-xs font-semibold text-[#222222] block mb-1">
                    Who
                  </label>
                  <div className="text-sm text-[#717171]">
                    {guests} {guests === 1 ? 'guest' : 'guests'}
                  </div>
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-80" align="end">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Guests</div>
                    <div className="text-sm text-[#717171]">All ages welcome</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      disabled={guests <= 1}
                    >
                      -
                    </Button>
                    <span className="w-8 text-center font-semibold">{guests}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => setGuests(Math.min(16, guests + 1))}
                      disabled={guests >= 16}
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Search Button */}
          <div className="px-2 py-2 flex items-center">
            <Button
              onClick={handleSearch}
              className="bg-[#FF385C] hover:bg-[#E31C5F] text-white rounded-full h-12 px-8 font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            >
              <Search className="w-5 h-5 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
