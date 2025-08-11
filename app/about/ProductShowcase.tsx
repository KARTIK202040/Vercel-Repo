
'use client';

import Link from 'next/link';

export default function ProductShowcase() {
  const products = [
    {
      category: "Kurtis & Tops",
      description: "Elegant everyday wear and festive kurtis in various styles, colors, and patterns",
      image: "https://readdy.ai/api/search-image?query=beautiful%20indian%20woman%20wearing%20colorful%20traditional%20kurti%20with%20embroidery%2C%20standing%20in%20elegant%20clothing%20store%2C%20warm%20lighting%2C%20ethnic%20wear%20display%2C%20professional%20photography%2C%20soft%20natural%20lighting&width=400&height=500&seq=kurti-showcase&orientation=portrait",
      link: "/products/kurtis"
    },
    {
      category: "Ethnic Gowns",
      description: "Stunning floor-length gowns perfect for special occasions and celebrations",
      image: "https://readdy.ai/api/search-image?query=elegant%20indian%20woman%20in%20beautiful%20ethnic%20gown%20with%20golden%20embroidery%2C%20standing%20in%20modern%20clothing%20store%2C%20warm%20lighting%2C%20traditional%20outfit%20display%2C%20professional%20photography&width=400&height=500&seq=gown-showcase&orientation=portrait",
      link: "/products/gowns"
    },
    {
      category: "Shararas & Suits",
      description: "Traditional sharara sets and salwar suits for weddings and festive occasions",
      image: "https://readdy.ai/api/search-image?query=indian%20woman%20wearing%20traditional%20sharara%20set%20with%20dupatta%2C%20standing%20in%20clothing%20store%2C%20ethnic%20wear%20collection%2C%20warm%20lighting%2C%20beautiful%20traditional%20outfit%2C%20professional%20photography&width=400&height=500&seq=sharara-showcase&orientation=portrait",
      link: "/products/shararas"
    },
    {
      category: "Leggings & Bottoms",
      description: "Comfortable and stylish ethnic leggings, palazzos, and churidars",
      image: "https://readdy.ai/api/search-image?query=indian%20woman%20wearing%20ethnic%20leggings%20with%20traditional%20kurti%2C%20standing%20in%20clothing%20store%2C%20comfortable%20ethnic%20wear%2C%20warm%20lighting%2C%20modern%20traditional%20outfit%2C%20professional%20photography&width=400&height=500&seq=leggings-showcase&orientation=portrait",
      link: "/products/leggings"
    },
    {
      category: "Crop Tops",
      description: "Trendy ethnic crop tops that blend modern style with traditional elements",
      image: "https://readdy.ai/api/search-image?query=indian%20woman%20wearing%20trendy%20ethnic%20crop%20top%20with%20traditional%20skirt%2C%20standing%20in%20modern%20clothing%20store%2C%20fusion%20wear%2C%20warm%20lighting%2C%20contemporary%20ethnic%20outfit%2C%20professional%20photography&width=400&height=500&seq=croptop-showcase&orientation=portrait",
      link: "/products/crop-tops"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Product Range
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Discover our extensive collection of ethnic wear designed to make you look and feel beautiful
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Link key={index} href={product.link} className="cursor-pointer">
              <div className="bg-red-50/30 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.category}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{product.category}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex items-center text-red-600 hover:text-red-700 transition-colors">
                    <span className="whitespace-nowrap">View Collection</span>
                    <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center ml-2"></i>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
