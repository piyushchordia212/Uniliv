import { Search, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FilterModal } from './FilterModal';

interface SearchBarProps {
  variant?: 'default' | 'compact';
}

export function SearchBar({ variant = 'default' }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  if (variant === 'compact') {
    return (
      <>
        <form onSubmit={handleSearch} className="w-full">
          <div className="flex items-center gap-3 px-4 py-3 bg-white rounded-full border border-gray-300 shadow-sm hover:shadow-md transition">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by city, area, or property name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none text-sm placeholder:text-gray-500"
            />
          </div>
        </form>
        <FilterModal isOpen={showFilterModal} onClose={() => setShowFilterModal(false)} />
      </>
    );
  }

  return (
    <>
      <div className="w-full max-w-3xl mx-auto">
        <form onSubmit={handleSearch} className="mb-4">
          <div className="bg-white rounded-full shadow-lg border border-gray-200 p-2">
            <div className="flex items-center gap-2">
              <Search className="w-5 h-5 text-gray-400 ml-4" />
              <input
                type="text"
                placeholder="Start your search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none px-2 py-2 text-sm sm:text-base"
              />
              <button
                type="submit"
                className="bg-rose-500 text-white p-3 rounded-full hover:bg-rose-600 transition"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
        
        {/* Advanced Filter Button */}
        <div className="text-center">
          <button
            onClick={() => setShowFilterModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-full hover:border-gray-400 transition shadow-sm hover:shadow-md font-medium"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Find accommodation with filters</span>
          </button>
        </div>
      </div>
      
      <FilterModal isOpen={showFilterModal} onClose={() => setShowFilterModal(false)} />
    </>
  );
}