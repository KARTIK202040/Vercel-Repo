'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import FeaturedCategories from '@/components/FeaturedCategories';
import TrendingProducts from '@/components/TrendingProducts';
import Newsletter from '@/components/Newsletter';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturedCategories />
      <TrendingProducts />
      
      {/* Features Section */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-truck-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-red-800 mb-2 playfair-display">Free Shipping</h3>
              <p className="text-gray-600 crimson-text">Free shipping on orders above ₹999</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-refresh-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-red-800 mb-2 playfair-display">Easy Returns</h3>
              <p className="text-gray-600 crimson-text">30-day easy return policy</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-customer-service-2-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-red-800 mb-2 playfair-display">24/7 Support</h3>
              <p className="text-gray-600 crimson-text">Round-the-clock customer support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-800 mb-4 playfair-display">
              What Our Customers Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto crimson-text text-lg">
              Read what our happy customers have to say about their experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                location: 'Mumbai',
                rating: 5,
                review: 'Absolutely love the quality and designs! The kurta I ordered fits perfectly and the fabric is so comfortable.',
                image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20happy%20Indian%20woman%20customer%20with%20beautiful%20smile%20wearing%20traditional%20earrings%2C%20clean%20background%2C%20customer%20testimonial%20style%20photography&width=100&height=100&seq=customer-1&orientation=squarish'
              },
              {
                name: 'Meera Patel',
                location: 'Delhi',
                rating: 5,
                review: 'The ethnic gown I purchased was exactly as shown in the pictures. Fast delivery and excellent packaging!',
                image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20satisfied%20Indian%20woman%20customer%20with%20warm%20smile%20wearing%20ethnic%20jewelry%2C%20clean%20background%2C%20customer%20testimonial%20photography&width=100&height=100&seq=customer-2&orientation=squarish'
              },
              {
                name: 'Kavya Reddy',
                location: 'Bangalore',
                rating: 5,
                review: 'Great collection and reasonable prices. The sharara set I bought received so many compliments!',
                image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20happy%20Indian%20woman%20customer%20with%20gentle%20smile%20wearing%20traditional%20accessories%2C%20clean%20background%2C%20testimonial%20style%20photography&width=100&height=100&seq=customer-3&orientation=squarish'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-red-50 p-8 rounded-2xl">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover object-top mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-red-800 playfair-display">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.location}</p>
                  </div>
                </div>
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-400"></i>
                  ))}
                </div>
                <p className="text-gray-700 crimson-text italic">"{testimonial.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <Newsletter />
    </div>
  );
}