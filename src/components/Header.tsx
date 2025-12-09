import { Heart, User, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  wishlistCount: number;
  onWishlistClick: () => void;
  onFiltersClick: () => void;
}

export function Header({
  wishlistCount,
  onWishlistClick,
  onFiltersClick,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-[#FF385C] text-3xl font-bold font-[Fraunces]">
            airbnb
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Filters Button */}
          <Button
            variant={"destructive"}
            onClick={onFiltersClick}
            className="rounded-full gap-2 hover:shadow-md transition-shadow"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </Button>

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onWishlistClick}
            className="relative rounded-full hover:bg-gray-100"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-[#FF385C]"
              >
                {wishlistCount}
              </Badge>
            )}
          </Button>

          {/* User Menu */}
          <Button
            variant="outline"
            className="rounded-full gap-2 pl-2 pr-3 hover:shadow-md transition-shadow"
          >
            <div className="w-8 h-8 rounded-full bg-[#717171] flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </Button>
        </div>
      </div>
    </header>
  );
}
