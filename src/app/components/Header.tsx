import { useState } from 'react';
import { Search, Menu, User, Heart } from 'lucide-react';
import { Link } from 'react-router';
import logoImage from 'figma:asset/f38992082972e6905bfdc3d3de8e129a84471cc3.png';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logoImage} alt="Uniliv" className="h-8 w-8 sm:h-10 sm:w-10" />
            <span className="text-2xl sm:text-3xl font-semibold text-gray-900">Uniliv</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-gray-900 transition">
              Home
            </Link>
            <Link to="/search" className="text-gray-700 hover:text-gray-900 transition">
              Browse
            </Link>
            <button className="text-gray-700 hover:text-gray-900 transition">
              About
            </button>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 transition">
              <span className="text-sm">List your property</span>
            </button>
            
            <button className="p-2 rounded-full hover:bg-gray-100 transition">
              <Heart className="w-5 h-5 text-gray-700" />
            </button>

            <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-full hover:shadow-md transition">
              <Menu className="w-4 h-4" />
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}