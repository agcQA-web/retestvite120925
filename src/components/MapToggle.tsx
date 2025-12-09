import { Map } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MapToggleProps {
  showMap: boolean;
  onToggle: () => void;
}

export function MapToggle({ showMap, onToggle }: MapToggleProps) {
  return (
    <Button
      onClick={onToggle}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#222222] hover:bg-[#000000] text-white rounded-full px-6 py-6 shadow-[0_6px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 backdrop-blur-md"
      style={{
        backdropFilter: 'blur(10px)',
        background: 'rgba(34, 34, 34, 0.95)',
      }}
    >
      <Map className="w-5 h-5 mr-2" />
      {showMap ? 'Show list' : 'Show map'}
    </Button>
  );
}
