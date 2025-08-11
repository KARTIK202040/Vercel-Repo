'use client';

import Link from 'next/link';

export default function HeroSection() {
  return (
    <section 
      className="relative h-screen bg-cover bg-center bg-no-repeat ethnic-pattern"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Beautiful%20Indian%20woman%20wearing%20elegant%20maroon%20and%20gold%20ethnic%20kurta%20with%20traditional%20jewelry%20in%20a%20luxurious%20palace%20setting%20with%20warm%20golden%20lighting%2C%20rich%20fabrics%2C%20and%20ornate%20decorations%2C%20creating%20a%20sophisticated%20and%20regal%20atmosphere%20perfect%20for%20ethnic%20fashion%20branding&width=1920&height=1080&seq=hero-ethnic-1&orientation=landscape')`
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="w-full max-w-2xl text-left">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 playfair-display leading-tight">
            Timeless
            <span className="block text-yellow-400">Ethnic Elegance</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 crimson-text leading-relaxed">
            Discover our exquisite collection of traditional Indian wear - from graceful kurtis to stunning ethnic gowns, 
            crafted with love and attention to detail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/shop" className="inline-block bg-red-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors text-center whitespace-nowrap">
              Shop Collection
            </Link>
            <Link href="/about" className="inline-block border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-red-800 transition-colors text-center whitespace-nowrap">
              Our Story
            </Link>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <i className="ri-arrow-down-line text-2xl"></i>
      </div>
    </section>
  );
}