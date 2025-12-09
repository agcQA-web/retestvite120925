import { Property } from '@/data/mockProperties';
import { Star } from 'lucide-react';

interface MapViewProps {
  properties: Property[];
  onPropertySelect: (property: Property) => void;
}

export function MapView({ properties, onPropertySelect }: MapViewProps) {
  return (
    <div className="relative w-full h-[calc(100vh-300px)] bg-gray-100 rounded-xl overflow-hidden">
      {/* Placeholder Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-green-50 to-yellow-50">
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%">
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="gray"
                strokeWidth="0.5"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Property Markers */}
      <div className="absolute inset-0 p-8">
        {properties.map((property, index) => {
          // Distribute properties across the map
          const x = ((index % 4) * 25 + 10) + (Math.random() * 10);
          const y = (Math.floor(index / 4) * 25 + 10) + (Math.random() * 10);

          return (
            <button
              key={property.id}
              onClick={() => onPropertySelect(property)}
              className="absolute group"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {/* Price Marker */}
              <div className="bg-white hover:bg-[#222222] text-[#222222] hover:text-white font-bold px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border-2 border-[#222222]">
                ${property.price}
              </div>

              {/* Property Preview Card */}
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-64 bg-white rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-40 object-cover rounded-t-xl"
                />
                <div className="p-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-sm line-clamp-1">
                      {property.location}
                    </h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-[#222222] stroke-[#222222]" />
                      <span className="text-xs font-semibold">{property.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#717171] line-clamp-1">
                    {property.title}
                  </p>
                  <p className="text-sm font-bold">
                    ${property.price} <span className="font-normal text-[#717171]">night</span>
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Map Controls Placeholder */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <span className="text-xl">+</span>
        </button>
        <button className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <span className="text-xl">−</span>
        </button>
      </div>
    </div>
  );
}
