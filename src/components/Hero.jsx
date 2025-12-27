import { Phone, MessageCircle } from 'lucide-react';

function Hero() {
  return (
    <div className="relative h-[600px] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1562/italian-landscape-mountains-nature.jpg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h2 className="text-lg md:text-xl font-medium mb-2 tracking-wide">The hidden World</h2>
        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
          Open your eyes to<br />Shangri La
        </h1>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="tel:+923214106223"
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-md font-semibold transition text-lg"
          >
            <Phone size={20} />
            Call Now
          </a>
          <a
            href="https://wa.me/923214106223"
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-md font-semibold transition text-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default Hero;
