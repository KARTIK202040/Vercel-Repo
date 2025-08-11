'use client';

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      {/* Store Location */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center flex-shrink-0">
            <i className="ri-map-pin-line text-white text-xl"></i>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-800 mb-2 playfair-display">
              Store Location
            </h3>
            <p className="text-gray-700 crimson-text">
              123 Fashion Street, Linking Road<br />
              Bandra West, Mumbai 400050<br />
              Maharashtra, India
            </p>
          </div>
        </div>
      </div>

      {/* Phone */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center flex-shrink-0">
            <i className="ri-phone-line text-white text-xl"></i>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-800 mb-2 playfair-display">
              Phone Number
            </h3>
            <p className="text-gray-700 crimson-text">
              <a href="tel:+919876543210" className="hover:text-red-800 transition-colors">
                +91 98765 43210
              </a>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Mon - Sat: 10:00 AM - 8:00 PM
            </p>
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center flex-shrink-0">
            <i className="ri-mail-line text-white text-xl"></i>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-800 mb-2 playfair-display">
              Email Address
            </h3>
            <p className="text-gray-700 crimson-text">
              <a href="mailto:info@sanginifashions.com" className="hover:text-red-800 transition-colors">
                info@sanginifashions.com
              </a>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              We'll respond within 24 hours
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
            <i className="ri-whatsapp-line text-white text-xl"></i>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-800 mb-2 playfair-display">
              WhatsApp
            </h3>
            <p className="text-gray-700 crimson-text">
              <a href="https://wa.me/919876543210" className="hover:text-red-800 transition-colors">
                +91 98765 43210
              </a>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Quick support & order updates
            </p>
          </div>
        </div>
      </div>

      {/* Store Hours */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center flex-shrink-0">
            <i className="ri-time-line text-white text-xl"></i>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-800 mb-2 playfair-display">
              Store Hours
            </h3>
            <div className="text-gray-700 crimson-text space-y-1">
              <p>Monday - Saturday: 10:00 AM - 8:00 PM</p>
              <p>Sunday: 11:00 AM - 6:00 PM</p>
              <p className="text-sm text-gray-500 mt-2">
                Closed on major holidays
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center flex-shrink-0">
            <i className="ri-share-line text-white text-xl"></i>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-800 mb-2 playfair-display">
              Follow Us
            </h3>
            <p className="text-gray-700 crimson-text mb-3">
              Stay updated with our latest collections
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-white"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors cursor-pointer">
                <i className="ri-instagram-fill text-white"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors cursor-pointer">
                <i className="ri-twitter-fill text-white"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer">
                <i className="ri-youtube-fill text-white"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}