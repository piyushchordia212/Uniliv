import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { PropertyCard } from '../components/PropertyCard';
import { properties, cities } from '../data/properties';
import { SlidersHorizontal, X } from 'lucide-react';
import { FilterModal } from '../components/FilterModal';

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const urlCity = searchParams.get('city') || '';
  const urlType = searchParams.get('type') || '';
  const urlGender = searchParams.get('gender') || '';
  
  const [showFilters, setShowFilters] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filters, setFilters] = useState({
    city: urlCity || 'all',
    type: urlType || 'all',
    gender: urlGender || 'all',
    minPrice: 25000,
    maxPrice: 50000,
    occupancy: 'all',
  });

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      // Search query filter
      if (query) {
        const searchLower = query.toLowerCase();
        const matchesSearch = 
          property.name.toLowerCase().includes(searchLower) ||
          property.city.toLowerCase().includes(searchLower) ||
          property.area.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // City filter
      if (filters.city !== 'all' && property.city !== filters.city) return false;
      
      // Type filter
      if (filters.type !== 'all' && property.type !== filters.type) return false;
      
      // Gender filter
      if (filters.gender !== 'all' && property.gender !== filters.gender) return false;
      
      // Price filter
      if (property.price < filters.minPrice || property.price > filters.maxPrice) return false;
      
      // Occupancy filter
      if (filters.occupancy !== 'all' && property.occupancy !== filters.occupancy) return false;

      return true;
    });
  }, [query, filters]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Search Bar */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 border-b border-gray-200">
        <div className="max-w-2xl mx-auto">
          <SearchBar variant="compact" />
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-[1760px] mx-auto">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold mb-1">
                {filteredProperties.length} stays found
              </h1>
              {query && (
                <p className="text-gray-600">
                  Search results for "{query}"
                </p>
              )}
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-sm font-medium">Filters</span>
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* City Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">City</label>
                  <select
                    value={filters.city}
                    onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="all">All Cities</option>
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                {/* Type Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">Type</label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="all">All Types</option>
                    <option value="PG">PG</option>
                    <option value="Hostel">Hostel</option>
                  </select>
                </div>

                {/* Gender Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">Gender</label>
                  <select
                    value={filters.gender}
                    onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="all">All</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Co-ed">Co-ed</option>
                  </select>
                </div>

                {/* Occupancy Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">Occupancy</label>
                  <select
                    value={filters.occupancy}
                    onChange={(e) => setFilters({ ...filters, occupancy: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="all">All</option>
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Triple">Triple</option>
                    <option value="Multiple">Multiple</option>
                  </select>
                </div>

                {/* Price Range */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Price Range: ₹{filters.minPrice.toLocaleString('en-IN')} - ₹{filters.maxPrice.toLocaleString('en-IN')}
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="range"
                      min="25000"
                      max="50000"
                      step="1000"
                      value={filters.minPrice}
                      onChange={(e) => setFilters({ ...filters, minPrice: Number(e.target.value) })}
                      className="flex-1"
                    />
                    <input
                      type="range"
                      min="25000"
                      max="50000"
                      step="1000"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setFilters({
                    city: 'all',
                    type: 'all',
                    gender: 'all',
                    minPrice: 25000,
                    maxPrice: 50000,
                    occupancy: 'all',
                  })}
                  className="px-4 py-2 text-sm font-medium hover:underline"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}

          {/* Results Grid */}
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-2">No properties found</p>
              <p className="text-gray-500 text-sm">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}