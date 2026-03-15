import { ArrowRight } from 'lucide-react';
import { PropertyCard } from './PropertyCard';
import type { Property } from '../data/properties';

interface PropertySectionProps {
  title: string;
  properties: Property[];
  link?: string;
}

export function PropertySection({ title, properties, link }: PropertySectionProps) {
  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">{title}</h2>
        {link && (
          <button className="flex items-center gap-2 text-sm font-medium hover:underline">
            Show all
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
