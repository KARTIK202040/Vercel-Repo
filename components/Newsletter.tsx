'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setIsVisible(false);
    setEmail('');
  };

  return (
    <>
      {/* Newsletter Popup */}
      {isVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-red-800 to-red-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-mail-line text-white text-2xl"></i>
              </div>
              
              <h3 className="text-2xl font-bold text-red-800 mb-4 playfair-display">
                Stay in Style!
              </h3>
              <p className="text-gray-600 mb-6 crimson-text">
                Subscribe to our newsletter for exclusive offers, style tips, and early access to new collections.
              </p>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-800 text-sm"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-800 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors whitespace-nowrap"
                >
                  Subscribe Now
                </button>
              </form>
              
              <p className="text-xs text-gray-500 mt-4">
                You can unsubscribe at any time. Privacy policy applies.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-red-800 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 transition-colors cursor-pointer z-40"
      >
        <i className="ri-mail-line text-xl"></i>
      </button>
    </>
  );
}