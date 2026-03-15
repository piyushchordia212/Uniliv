import { Heart, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import type { Property } from '../data/properties';
import { ImageCarousel } from './ImageCarousel';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(property.isFavorite || false);

  return (
    <Link to={`/property/${property.id}`} className="group cursor-pointer">
      <div className="relative aspect-square rounded-2xl overflow-hidden mb-3">
        <ImageCarousel images={property.images} className="w-full h-full" />
        
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white hover:scale-110 transition z-10"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? 'fill-rose-500 text-rose-500' : 'text-gray-700'
            }`}
          />
        </button>

        {/* Guest Favorite Badge */}
        {property.isGuestFavorite && (
          <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-medium shadow z-10">
            Guest favourite
          </div>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-gray-900 line-clamp-1">{property.name}</h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-gray-900 text-gray-900" />
            <span className="text-sm">{property.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-600">
          {property.area}, {property.city}
        </p>
        
        <p className="text-sm text-gray-600">
          {property.occupancy} • {property.gender}
        </p>
        
        <div className="flex items-baseline gap-1 mt-2">
          <span className="font-medium text-gray-900">₹{property.price.toLocaleString('en-IN')}</span>
          <span className="text-sm text-gray-600">/ month</span>
        </div>
      </div>
    </Link>
  );
}