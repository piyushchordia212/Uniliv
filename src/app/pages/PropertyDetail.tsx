import { useParams, Link } from 'react-router';
import { Header } from '../components/Header';
import { properties } from '../data/properties';
import { ArrowLeft, Star, Wifi, Wind, UtensilsCrossed, Sparkles, Zap, MapPin, Users, Calendar, Share, Heart, Play, Maximize, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';

export function PropertyDetail() {
  const { id } = useParams();
  const property = properties.find(p => p.id === id);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  if (!property) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-2xl font-semibold mb-4">Property not found</h1>
          <Link to="/" className="text-rose-500 hover:underline">
            Return to home
          </Link>
        </div>
      </div>
    );
  }

  const amenityIcons: Record<string, any> = {
    'WiFi': Wifi,
    'AC': Wind,
    'Meals': UtensilsCrossed,
    'Laundry': Sparkles,
    'Power Backup': Zap,
  };

  const openGallery = (index: number) => {
    setGalleryIndex(index);
    setShowGallery(true);
  };

  const nextImage = () => {
    setGalleryIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setGalleryIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-sm mb-6 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          Back to search
        </Link>

        {/* Property Title */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold mb-2">{property.name}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-gray-900 text-gray-900" />
              <span className="font-medium">{property.rating}</span>
              <span className="text-gray-600">({property.reviewCount} reviews)</span>
            </div>
            <span className="text-gray-600">•</span>
            <div className="flex items-center gap-1 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{property.area}, {property.city}</span>
            </div>
          </div>
        </div>

        {/* Property Images Gallery */}
        <div className="mb-8">
          <div className="grid grid-cols-4 gap-2 rounded-2xl overflow-hidden h-[400px] sm:h-[500px]">
            {/* Main Image */}
            <div 
              className="col-span-4 sm:col-span-2 row-span-2 cursor-pointer relative group"
              onClick={() => openGallery(0)}
            >
              <img
                src={property.images[0]}
                alt="Main property"
                className="w-full h-full object-cover group-hover:brightness-95 transition"
              />
            </div>

            {/* Side Images */}
            {property.images.slice(1, 5).map((image, index) => (
              <div 
                key={index}
                className="col-span-2 sm:col-span-1 cursor-pointer relative group"
                onClick={() => openGallery(index + 1)}
              >
                <img
                  src={image}
                  alt={`Property ${index + 2}`}
                  className="w-full h-full object-cover group-hover:brightness-95 transition"
                />
              </div>
            ))}
          </div>

          {/* View Controls */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setShowGallery(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium"
            >
              <Maximize className="w-4 h-4" />
              Show all {property.images.length} photos
            </button>
            
            {property.videoUrl && (
              <button
                onClick={() => setShowVideo(true)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium"
              >
                <Play className="w-4 h-4" />
                Watch video tour
              </button>
            )}
            
            {property.has360View && (
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
                <Maximize className="w-4 h-4" />
                360° View
              </button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Type and Details */}
            <div className="border-b border-gray-200 pb-8">
              <h2 className="text-xl font-semibold mb-4">
                {property.type} hosted by Uniliv
              </h2>
              <div className="flex flex-wrap gap-4 text-gray-600">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{property.occupancy} Occupancy</span>
                </div>
                <span>•</span>
                <span>{property.gender} only</span>
                <span>•</span>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>Available: {property.availableFrom}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-lg font-semibold mb-3">About this place</h3>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-lg font-semibold mb-4">What this place offers</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.amenities.map((amenity) => {
                  const Icon = amenityIcons[amenity] || Wifi;
                  return (
                    <div key={amenity} className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-gray-700" />
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Location */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Location</h3>
              <p className="text-gray-600">{property.area}, {property.city}</p>
              <div className="mt-4 bg-gray-100 rounded-2xl h-64 flex items-center justify-center text-gray-500">
                Map placeholder
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 border border-gray-200 rounded-2xl p-6 shadow-lg">
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-semibold">
                    ₹{property.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-gray-600">/ month</span>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-gray-900 text-gray-900" />
                  <span className="font-medium">{property.rating}</span>
                  <span className="text-gray-600">({property.reviewCount} reviews)</span>
                </div>
              </div>

              <button className="w-full bg-rose-500 text-white py-3 rounded-lg font-medium hover:bg-rose-600 transition mb-3">
                Reserve
              </button>

              <p className="text-center text-sm text-gray-600 mb-4">
                You won't be charged yet
              </p>

              <div className="space-y-3 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Security deposit</span>
                  <span className="font-medium">₹{(property.price * 2).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Service fee</span>
                  <span className="font-medium">₹{Math.round(property.price * 0.1).toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 mt-4">
                <div className="flex justify-between font-semibold">
                  <span>Total before taxes</span>
                  <span>₹{(property.price + Math.round(property.price * 0.1)).toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                  <Share className="w-4 h-4" />
                  <span className="text-sm">Share</span>
                </button>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
                  <span className="text-sm">Save</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      {showGallery && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative max-w-4xl w-full h-full">
            <button
              onClick={() => setShowGallery(false)}
              className="absolute top-4 right-4 text-white bg-gray-800 bg-opacity-75 rounded-full p-2 hover:bg-gray-900 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-full">
              <img
                src={property.images[galleryIndex]}
                alt={`Property ${galleryIndex + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-75 rounded-full p-2 hover:bg-gray-900 transition"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-75 rounded-full p-2 hover:bg-gray-900 transition"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative max-w-4xl w-full h-full">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-4 right-4 text-white bg-gray-800 bg-opacity-75 rounded-full p-2 hover:bg-gray-900 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-full">
              <iframe
                src={property.videoUrl}
                title="Property Video Tour"
                className="w-full h-full"
                allow="autoplay; fullscreen"
                frameBorder="0"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}