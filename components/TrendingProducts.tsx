'use client';

import Link from 'next/link';

export default function TrendingProducts() {
  const products = [
    {
      id: 1,
      name: 'Maroon Silk Kurta',
      price: 2499,
      originalPrice: 3199,
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20maroon%20silk%20kurta%20with%20golden%20embroidery%20and%20traditional%20motifs%2C%20displayed%20on%20elegant%20mannequin%20with%20soft%20studio%20lighting%20and%20cream%20background%2C%20high-end%20ethnic%20fashion%20photography&width=400&height=500&seq=trending-1&orientation=portrait',
      badge: 'Trending',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Golden Anarkali Gown',
      price: 4299,
      originalPrice: 5599,
      image: 'https://readdy.ai/api/search-image?query=Stunning%20golden%20anarkali%20gown%20with%20heavy%20embroidery%20and%20flowing%20silhouette%2C%20displayed%20on%20mannequin%20with%20elegant%20studio%20lighting%20and%20cream%20background%2C%20luxury%20ethnic%20fashion%20photography&width=400&height=500&seq=trending-2&orientation=portrait',
      badge: 'Bestseller',
      rating: 4.9
    },
    {
      id: 3,
      name: 'Printed Sharara Set',
      price: 3199,
      originalPrice: 4099,
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20printed%20sharara%20set%20with%20matching%20dupatta%20in%20vibrant%20colors%2C%20displayed%20on%20mannequin%20with%20soft%20studio%20lighting%20and%20cream%20background%2C%20ethnic%20fashion%20showcase&width=400&height=500&seq=trending-3&orientation=portrait',
      badge: 'New',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Embroidered Crop Top',
      price: 1799,
      originalPrice: 2299,
      image: 'https://readdy.ai/api/search-image?query=Modern%20embroidered%20crop%20top%20with%20traditional%20Indian%20motifs%20and%20contemporary%20cut%2C%20displayed%20on%20mannequin%20with%20elegant%20studio%20lighting%20and%20cream%20background%2C%20fusion%20ethnic%20fashion&width=400&height=500&seq=trending-4&orientation=portrait',
      badge: 'Sale',
      rating: 4.6
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-red-800 mb-4 playfair-display">
            Trending Now
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto crimson-text text-lg">
            Discover what's popular this season - handpicked pieces that our customers love
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    product.badge === 'Trending' ? 'bg-red-800 text-white' :
                    product.badge === 'Bestseller' ? 'bg-yellow-600 text-white' :
                    product.badge === 'New' ? 'bg-green-600 text-white' :
                    'bg-orange-600 text-white'
                  }`}>
                    {product.badge}
                  </span>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors cursor-pointer">
                    <i className="ri-heart-line text-red-800"></i>
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 playfair-display">{product.name}</h3>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`ri-star-${i < Math.floor(product.rating) ? 'fill' : 'line'} text-yellow-400 text-sm`}></i>
                    ))}
                  </div>
                  <span className="text-gray-600 text-sm ml-2">({product.rating})</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-red-800">₹{product.price}</span>
                    <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                  </div>
                  <button className="w-10 h-10 bg-red-800 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer">
                    <i className="ri-shopping-cart-2-line"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/shop" className="inline-block bg-red-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors whitespace-nowrap">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}