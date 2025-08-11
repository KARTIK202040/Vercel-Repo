
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-red-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <i className="ri-flower-line text-red-800 text-xl"></i>
              </div>
              <span className="text-2xl font-bold font-[\'Pacifico\']">Sangini fashions</span>
            </Link>
            <p className="text-red-100 mb-4 max-w-md">
              Discover the finest collection of ethnic wear for women. From traditional kurtis to elegant gowns, 
              we bring you the best of Indian fashion with modern comfort.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-white"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer">
                <i className="ri-instagram-fill text-white"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer">
                <i className="ri-twitter-fill text-white"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer">
                <i className="ri-youtube-fill text-white"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 playfair-display">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-red-100 hover:text-white transition-colors">Shop</Link></li>
              <li><Link href="/about" className="text-red-100 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-red-100 hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/reviews" className="text-red-100 hover:text-white transition-colors">Reviews</Link></li>
              <li><Link href="/blog" className="text-red-100 hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4 playfair-display">Categories</h3>
            <ul className="space-y-2">
              <li><Link href="/shop/kurtis" className="text-red-100 hover:text-white transition-colors">Kurtis</Link></li>
              <li><Link href="/shop/gowns" className="text-red-100 hover:text-white transition-colors">Ethnic Gowns</Link></li>
              <li><Link href="/shop/shararas" className="text-red-100 hover:text-white transition-colors">Shararas</Link></li>
              <li><Link href="/shop/leggings" className="text-red-100 hover:text-white transition-colors">Leggings</Link></li>
              <li><Link href="/shop/crop-tops" className="text-red-100 hover:text-white transition-colors">Crop Tops</Link></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-red-800 mt-8 pt-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-semibold mb-2 playfair-display">Stay Updated</h3>
            <p className="text-red-100 mb-4">Subscribe to get special offers and style tips</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-2 text-gray-900 rounded-l-lg focus:outline-none text-sm"
              />
              <button className="px-6 py-2 bg-yellow-600 text-white rounded-r-lg hover:bg-yellow-700 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-red-800 mt-8 pt-8 text-center text-red-100">
          <p>&copy; 2024 Sangini fashions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
