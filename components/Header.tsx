
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-red-800 to-red-900 rounded-full flex items-center justify-center">
              <i className="ri-flower-line text-white text-xl"></i>
            </div>
            <span className="text-2xl font-bold text-red-800 font-[\'Pacifico\']">Sangini fashions</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-red-800 transition-colors whitespace-nowrap">
              Home
            </Link>
            <div className="relative group">
              <Link href="/shop" className="text-gray-700 hover:text-red-800 transition-colors whitespace-nowrap flex items-center">
                Shop <i className="ri-arrow-down-s-line ml-1"></i>
              </Link>
              <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 mt-2">
                <Link href="/shop/kurtis" className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-800 whitespace-nowrap">
                  Kurtis
                </Link>
                <Link href="/shop/gowns" className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-800 whitespace-nowrap">
                  Ethnic Gowns
                </Link>
                <Link href="/shop/shararas" className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-800 whitespace-nowrap">
                  Shararas
                </Link>
                <Link href="/shop/leggings" className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-800 whitespace-nowrap">
                  Leggings
                </Link>
                <Link href="/shop/crop-tops" className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-800 whitespace-nowrap">
                  Crop Tops
                </Link>
              </div>
            </div>
            <Link href="/about" className="text-gray-700 hover:text-red-800 transition-colors whitespace-nowrap">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-red-800 transition-colors whitespace-nowrap">
              Contact
            </Link>
            <Link href="/reviews" className="text-gray-700 hover:text-red-800 transition-colors whitespace-nowrap">
              Reviews
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-red-800 transition-colors whitespace-nowrap">
              Blog
            </Link>
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="w-10 h-10 flex items-center justify-center text-gray-700 hover:text-red-800 transition-colors cursor-pointer"
            >
              <i className="ri-search-line text-xl"></i>
            </button>
            <Link href="/cart" className="w-10 h-10 flex items-center justify-center text-gray-700 hover:text-red-800 transition-colors relative">
              <i className="ri-shopping-cart-2-line text-xl"></i>
              <span className="absolute -top-1 -right-1 bg-red-800 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-gray-700 hover:text-red-800 transition-colors cursor-pointer"
            >
              <i className={isMenuOpen ? "ri-close-line" : "ri-menu-line"}></i>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="pb-4">
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search for kurtis, gowns, shararas..."
                className="w-full px-4 py-2 pl-10 pr-4 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-red-800"
              />
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="py-2 text-gray-700 hover:text-red-800 transition-colors">
                Home
              </Link>
              <Link href="/shop" className="py-2 text-gray-700 hover:text-red-800 transition-colors">
                Shop
              </Link>
              <Link href="/about" className="py-2 text-gray-700 hover:text-red-800 transition-colors">
                About
              </Link>
              <Link href="/contact" className="py-2 text-gray-700 hover:text-red-800 transition-colors">
                Contact
              </Link>
              <Link href="/reviews" className="py-2 text-gray-700 hover:text-red-800 transition-colors">
                Reviews
              </Link>
              <Link href="/blog" className="py-2 text-gray-700 hover:text-red-800 transition-colors">
                Blog
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
