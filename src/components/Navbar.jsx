import { useState } from 'react';
import { Menu, X, Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHoneymoon, setShowHoneymoon] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-gray-800 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <a href="tel:+923214106223" className="flex items-center gap-2 hover:text-green-400 transition">
              <Phone size={16} />
              <span>+92 321 410 6223</span>
            </a>
            <a href="mailto:info@pakistantravelplaces.com" className="flex items-center gap-2 hover:text-green-400 transition">
              <Mail size={16} />
              <span>info@pakistantravelplaces.com</span>
            </a>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-green-400 transition">
              <Facebook size={18} />
            </a>
            <a href="#" className="hover:text-green-400 transition">
              <Twitter size={18} />
            </a>
            <a href="#" className="hover:text-green-400 transition">
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <span className="text-2xl font-bold text-gray-800">Pakistan Travel Places</span>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-green-500 font-medium transition">
              Home
            </a>
            <a href="#destinations" className="text-gray-700 hover:text-green-500 font-medium transition">
              Destinations
            </a>
            <a href="#packages" className="text-gray-700 hover:text-green-500 font-medium transition">
              Packages
            </a>
            <div
              className="relative"
              onMouseEnter={() => setShowHoneymoon(true)}
              onMouseLeave={() => setShowHoneymoon(false)}
            >
              <button className="text-gray-700 hover:text-green-500 font-medium transition">
                Honeymoon Tours
              </button>
              {showHoneymoon && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2">
                  <a href="#economics" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-500">
                    Economics
                  </a>
                  <a href="#standard" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-500">
                    Standard
                  </a>
                  <a href="#luxury" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-500">
                    Luxury
                  </a>
                </div>
              )}
            </div>
            <a href="#blog" className="text-gray-700 hover:text-green-500 font-medium transition">
              Blog
            </a>
            <a href="#about" className="text-gray-700 hover:text-green-500 font-medium transition">
              About Us
            </a>
            <a href="#contact" className="text-gray-700 hover:text-green-500 font-medium transition">
              Contact
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-green-500"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <a href="#home" className="block py-2 text-gray-700 hover:text-green-500 font-medium">
              Home
            </a>
            <a href="#destinations" className="block py-2 text-gray-700 hover:text-green-500 font-medium">
              Destinations
            </a>
            <a href="#packages" className="block py-2 text-gray-700 hover:text-green-500 font-medium">
              Packages
            </a>
            <a href="#honeymoon" className="block py-2 text-gray-700 hover:text-green-500 font-medium">
              Honeymoon Tours
            </a>
            <a href="#blog" className="block py-2 text-gray-700 hover:text-green-500 font-medium">
              Blog
            </a>
            <a href="#about" className="block py-2 text-gray-700 hover:text-green-500 font-medium">
              About Us
            </a>
            <a href="#contact" className="block py-2 text-gray-700 hover:text-green-500 font-medium">
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
