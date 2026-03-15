import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { CategoryTabs } from '../components/CategoryTabs';
import { PropertySection } from '../components/PropertySection';
import { properties } from '../data/properties';
import exampleImage from 'figma:asset/4944fd2aab64f0617bc5e91da61f33c1ee3f5024.png';

export function Home() {
  // Filter properties by city
  const bangaloreProperties = properties.filter(p => p.city === 'Bangalore').slice(0, 4);
  const delhiProperties = properties.filter(p => p.city === 'Delhi' || p.city === 'Goa').slice(0, 4);
  const mumbaProperties = properties.filter(p => p.city === 'Mumbai' || p.city === 'Pune').slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <SearchBar />
      </div>

      {/* Categories */}
      <div className="px-4 sm:px-6 lg:px-8">
        <CategoryTabs />
      </div>

      {/* Property Sections */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-[1760px] mx-auto">
        <PropertySection
          title="Popular accommodations in Bangalore"
          properties={bangaloreProperties}
          link="/search?city=Bangalore"
        />

        <PropertySection
          title="Available next month in Delhi & Goa"
          properties={delhiProperties}
          link="/search"
        />

        <PropertySection
          title="Premium stays in Mumbai & Pune"
          properties={mumbaProperties}
          link="/search"
        />
      </div>

      {/* Inspiration Section */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-[1760px] mx-auto py-12 border-t border-gray-200 mt-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">
          Inspiration for your student life
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl overflow-hidden cursor-pointer group">
            <img
              src={exampleImage}
              alt="Student accommodation"
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="py-4">
              <h3 className="font-medium text-gray-900 mb-1">Finding the perfect PG</h3>
              <p className="text-sm text-gray-600">Tips for students moving to a new city</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-12 py-8 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-[1760px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold mb-4">About Uniliv</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:underline">How it works</a></li>
                <li><a href="#" className="hover:underline">Our story</a></li>
                <li><a href="#" className="hover:underline">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:underline">Help Center</a></li>
                <li><a href="#" className="hover:underline">Safety information</a></li>
                <li><a href="#" className="hover:underline">Contact us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Property Owners</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:underline">List your property</a></li>
                <li><a href="#" className="hover:underline">Resources</a></li>
                <li><a href="#" className="hover:underline">Community forum</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Cities</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:underline">Bangalore</a></li>
                <li><a href="#" className="hover:underline">Mumbai</a></li>
                <li><a href="#" className="hover:underline">Delhi</a></li>
                <li><a href="#" className="hover:underline">Pune</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-300 mt-8 pt-8 text-sm text-gray-600 text-center">
            © 2026 Uniliv. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
