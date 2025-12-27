import { MapPin, Phone, PhoneCall, Mail, Facebook, Twitter, Instagram } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Pakistan Travel Places</h3>
            <p className="text-gray-300 mb-4">
              Pakistan, where your journey begins. Discover your next great place, find trips and know about the famous travel destinations of Pakistan.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-gray-700 hover:bg-green-500 p-2 rounded-full transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-gray-700 hover:bg-green-500 p-2 rounded-full transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-gray-700 hover:bg-green-500 p-2 rounded-full transition">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-green-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-gray-300 hover:text-green-400 transition">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#packages" className="text-gray-300 hover:text-green-400 transition">
                  Tour Packages
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-green-400 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-green-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>City Sightseeing Tours</li>
              <li>Group & Corporate Tours</li>
              <li>Camping & Hiking Adventures</li>
              <li>Family Travel Packages</li>
              <li>Solo Travel Options</li>
              <li>Honeymoon Tours</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                <p className="text-gray-300">
                  8-B, Iqbal Avenue Phase 1, Nazaria-e-Pakistan Rd, Lahore
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-green-400 flex-shrink-0" />
                <a href="tel:+923214106223" className="text-gray-300 hover:text-green-400 transition">
                  +92 321 410 6223
                </a>
              </div>
              <div className="flex items-center gap-3">
                <PhoneCall className="w-5 h-5 text-green-400 flex-shrink-0" />
                <a href="tel:+92423518393" className="text-gray-300 hover:text-green-400 transition">
                  +92 423 5183 937
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-400 flex-shrink-0" />
                <a href="mailto:info@pakistantravelplaces.com" className="text-gray-300 hover:text-green-400 transition">
                  info@pakistantravelplaces.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2018-2020 Pakistan Travel Places. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Developed by Suave Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
