import { MapPin, DollarSign, Leaf, Zap, Check, Users, Shield, Settings, Tag } from 'lucide-react';

function Home() {
  const features = [
    {
      icon: <MapPin className="w-12 h-12 text-green-500" />,
      title: '50+ Destinations',
      description: 'Explore amazing destinations'
    },
    {
      icon: <DollarSign className="w-12 h-12 text-green-500" />,
      title: 'Best Price Guarantee',
      description: 'Affordable tour packages'
    },
    {
      icon: <Leaf className="w-12 h-12 text-green-500" />,
      title: 'Eco Friendly Tourism',
      description: 'Sustainable travel practices'
    },
    {
      icon: <Zap className="w-12 h-12 text-green-500" />,
      title: 'Super Fast Booking',
      description: 'Quick and easy reservations'
    }
  ];

  const upcomingTours = [
    {
      title: '3 Days Snow Trip to Malam Jabba, Bahrain, Kalam Swat Valley',
      price: 'Rs 10,500 - 11,500',
      image: 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Luxury Autumn Tour to Hunza',
      price: 'Rs 22,000 - 23,000',
      image: 'https://images.pexels.com/photos/1743165/pexels-photo-1743165.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Cherry Blossom Trip to Hunza Valley',
      price: 'Rs 17,500',
      image: 'https://images.pexels.com/photos/2387532/pexels-photo-2387532.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const popularPackages = [
    {
      title: 'Neelam Valley Taobat (Kashmir)',
      price: 'Rs 10,500',
      image: 'https://images.pexels.com/photos/1743366/pexels-photo-1743366.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Ratti Gali Lake camping',
      price: 'Rs 11,500',
      image: 'https://images.pexels.com/photos/2259232/pexels-photo-2259232.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Shogran/Siri Paye Meadows',
      price: 'Rs 7,000',
      image: 'https://images.pexels.com/photos/1670732/pexels-photo-1670732.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const destinations = [
    {
      name: 'Skardu',
      tours: '4 tours',
      image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      name: 'Shogran Valley',
      tours: '5 tours',
      image: 'https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      name: 'Neelum Valley',
      tours: '5 tours',
      image: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      name: 'Hunza',
      tours: '7 tours',
      image: 'https://images.pexels.com/photos/1612351/pexels-photo-1612351.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      name: 'Fairy Meadows',
      tours: '0 tours',
      image: 'https://images.pexels.com/photos/1531660/pexels-photo-1531660.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const whyBookWithUs = [
    {
      icon: <Users className="w-12 h-12 text-green-500" />,
      title: 'Caring Staff',
      description: 'Our dedicated team ensures exceptional service'
    },
    {
      icon: <Shield className="w-12 h-12 text-green-500" />,
      title: 'Secure Payment',
      description: 'Safe and encrypted payment methods'
    },
    {
      icon: <Settings className="w-12 h-12 text-green-500" />,
      title: 'Tour Customization',
      description: 'Tailored experiences for your needs'
    },
    {
      icon: <Tag className="w-12 h-12 text-green-500" />,
      title: 'Discounted Pricing',
      description: 'Best deals and competitive rates'
    }
  ];

  return (
    <div>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Pakistan's Leading Tourism Company
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Discover Pakistan through our carefully curated tour packages originating from major cities including Lahore, Islamabad, and Karachi. We offer valued touristy plans with complete travel services at accessible pricing.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Comprehensive travel packages from major cities</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Professional guides and support staff</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Affordable and transparent pricing</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Safe and memorable travel experiences</span>
                </li>
              </ul>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/1574273/pexels-photo-1574273.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Pakistan Tourism"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Upcoming Tours</h2>
          <p className="text-gray-600 text-center mb-12">Explore our exciting tour packages</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingTours.map((tour, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <img src={tour.image} alt={tour.title} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{tour.title}</h3>
                  <p className="text-green-600 font-bold text-xl mb-4">{tour.price}</p>
                  <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-md font-semibold transition">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Popular Packages</h2>
          <p className="text-gray-600 text-center mb-12">Most loved destinations by our travelers</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularPackages.map((pkg, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <img src={pkg.image} alt={pkg.title} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{pkg.title}</h3>
                  <p className="text-green-600 font-bold text-xl mb-4">{pkg.price}</p>
                  <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-md font-semibold transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="destinations" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Top Destinations</h2>
          <p className="text-gray-600 text-center mb-12">Discover the beauty of Pakistan</p>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {destinations.map((destination, index) => (
              <div key={index} className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition group cursor-pointer">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{destination.name}</h3>
                  <p className="text-sm">{destination.tours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Why Book With Us</h2>
          <p className="text-gray-600 text-center mb-12">Your trusted travel partner</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyBookWithUs.map((item, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="flex justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
