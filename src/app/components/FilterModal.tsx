import { X, MapPin, Home, Users, IndianRupee } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FilterModal({ isOpen, onClose }: FilterModalProps) {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [propertyType, setPropertyType] = useState<string>('');
  const [genderPreference, setGenderPreference] = useState<string>('');
  const [budgetRange, setBudgetRange] = useState<string>('');

  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Pune',
    'Chennai', 'Hyderabad', 'Kolkata', 'Ahmedabad'
  ];

  const handleBrowseListings = () => {
    // Navigate to search with filters
    const params = new URLSearchParams();
    if (selectedCity) params.append('city', selectedCity);
    if (propertyType) params.append('type', propertyType);
    
    // Map gender preferences to property gender values
    let genderValue = genderPreference;
    if (genderPreference === 'Boys') genderValue = 'Male';
    if (genderPreference === 'Girls') genderValue = 'Female';
    if (genderValue) params.append('gender', genderValue);
    
    if (budgetRange) params.append('budget', budgetRange);
    
    navigate(`/search?${params.toString()}`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <h2 className="text-xl sm:text-2xl font-semibold mb-6 pr-8">
            Find your perfect student accommodation
          </h2>

          {/* City Selection */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-rose-500" />
              <label className="font-medium">Select your city</label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(selectedCity === city ? '' : city)}
                  className={`px-4 py-3 rounded-lg border-2 transition font-medium ${
                    selectedCity === city
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Property Type */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Home className="w-5 h-5 text-rose-500" />
              <label className="font-medium">Property type</label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['PG', 'Hostel'].map((type) => (
                <button
                  key={type}
                  onClick={() => setPropertyType(propertyType === type ? '' : type)}
                  className={`px-4 py-3 rounded-lg border-2 transition font-medium ${
                    propertyType === type
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Gender Preference */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-5 h-5 text-rose-500" />
              <label className="font-medium">Gender preference</label>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['Boys', 'Girls', 'Co-ed'].map((gender) => (
                <button
                  key={gender}
                  onClick={() => setGenderPreference(genderPreference === gender ? '' : gender)}
                  className={`px-4 py-3 rounded-lg border-2 transition font-medium ${
                    genderPreference === gender
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Range */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <IndianRupee className="w-5 h-5 text-rose-500" />
              <label className="font-medium">Budget range (per month)</label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                'Under ₹5,000',
                '₹5,000 - ₹8,000',
                '₹8,000 - ₹12,000',
                'Above ₹12,000'
              ].map((budget) => (
                <button
                  key={budget}
                  onClick={() => setBudgetRange(budgetRange === budget ? '' : budget)}
                  className={`px-4 py-3 rounded-lg border-2 transition font-medium text-sm ${
                    budgetRange === budget
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {budget}
                </button>
              ))}
            </div>
          </div>

          {/* Browse Button */}
          <button
            onClick={handleBrowseListings}
            className="w-full py-4 bg-rose-400 hover:bg-rose-500 text-white font-semibold rounded-lg transition shadow-md hover:shadow-lg"
          >
            Browse Listings
          </button>
        </div>
      </div>
    </div>
  );
}