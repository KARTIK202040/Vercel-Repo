
'use client';

import Link from 'next/link';

export default function FeaturedCategories() {
  const categories = [
    {
      id: 1,
      name: 'Kurtis',
      description: 'Traditional & Contemporary',
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20Indian%20woman%20model%20wearing%20colorful%20traditional%20kurti%20with%20intricate%20embroidery%20and%20elegant%20patterns%2C%20professional%20fashion%20photography%20with%20soft%20studio%20lighting%20and%20cream%20colored%20background%20for%20ethnic%20fashion%20catalog%20showcase&width=400&height=500&seq=kurti-model-1&orientation=portrait',
      link: '/shop/kurtis'
    },
    {
      id: 2,
      name: 'Ethnic Gowns',
      description: 'Graceful & Elegant',
      image: 'https://readdy.ai/api/search-image?query=Stunning%20Indian%20woman%20model%20wearing%20elegant%20ethnic%20gown%20in%20rich%20maroon%20and%20gold%20colors%20with%20heavy%20embroidery%20and%20traditional%20motifs%2C%20professional%20fashion%20photography%20with%20soft%20studio%20lighting%20and%20cream%20background%20for%20luxury%20fashion%20catalog&width=400&height=500&seq=gown-model-1&orientation=portrait',
      link: '/shop/gowns'
    },
    {
      id: 3,
      name: 'Shararas',
      description: 'Festive & Trendy',
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20Indian%20woman%20model%20wearing%20sharara%20set%20with%20flowing%20palazzo%20pants%20and%20matching%20dupatta%20in%20vibrant%20colors%20with%20golden%20embroidery%2C%20professional%20fashion%20photography%20with%20elegant%20studio%20lighting%20and%20cream%20background%20for%20ethnic%20fashion%20catalog&width=400&height=500&seq=sharara-model-1&orientation=portrait',
      link: '/shop/shararas'
    },
    {
      id: 4,
      name: 'Leggings',
      description: 'Comfort & Style',
      image: 'https://readdy.ai/api/search-image?query=Indian%20woman%20model%20wearing%20ethnic%20leggings%20with%20traditional%20kurti%20and%20comfortable%20churidar%20pants%20in%20various%20colors%20and%20patterns%20with%20traditional%20prints%2C%20professional%20fashion%20photography%20with%20soft%20lighting%20and%20cream%20background%20for%20fashion%20catalog%20showcase&width=400&height=500&seq=legging-model-1&orientation=portrait',
      link: '/shop/leggings'
    },
    {
      id: 5,
      name: 'Crop Tops',
      description: 'Modern & Chic',
      image: 'https://readdy.ai/api/search-image?query=Trendy%20Indian%20woman%20model%20wearing%20ethnic%20crop%20top%20with%20traditional%20embroidery%20and%20modern%20cuts%20paired%20with%20ethnic%20bottom%20wear%2C%20professional%20fashion%20photography%20with%20elegant%20studio%20lighting%20and%20cream%20background%20for%20contemporary%20Indian%20fashion%20catalog&width=400&height=500&seq=crop-model-1&orientation=portrait',
      link: '/shop/crop-tops'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-red-50 to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-red-800 mb-4 playfair-display">
            Shop by Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto crimson-text text-lg">
            Explore our carefully curated collection of ethnic wear, designed to make you feel confident and beautiful
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.link}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="text-2xl font-bold mb-2 playfair-display">{category.name}</h3>
                <p className="text-gray-200 crimson-text">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
