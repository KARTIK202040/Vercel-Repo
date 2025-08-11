
import Link from 'next/link';

export default function GownsPage() {
  const products = [
    {
      id: 1,
      name: "Anarkali Gown",
      price: "₹2,499",
      image: "https://readdy.ai/api/search-image?query=beautiful%20anarkali%20gown%20in%20rich%20colors%2C%20elegant%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20traditional%20indian%20gown%2C%20flowing%20design&width=300&height=400&seq=gown-1&orientation=portrait"
    },
    {
      id: 2,
      name: "Net Embroidered Gown",
      price: "₹3,299",
      image: "https://readdy.ai/api/search-image?query=net%20embroidered%20gown%20with%20intricate%20work%2C%20luxury%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20party%20wear%20gown%2C%20elegant%20design&width=300&height=400&seq=gown-2&orientation=portrait"
    },
    {
      id: 3,
      name: "Silk Floor Length Gown",
      price: "₹2,899",
      image: "https://readdy.ai/api/search-image?query=silk%20floor%20length%20gown%20in%20vibrant%20colors%2C%20premium%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20traditional%20long%20gown%2C%20elegant%20silhouette&width=300&height=400&seq=gown-3&orientation=portrait"
    },
    {
      id: 4,
      name: "Georgette Party Gown",
      price: "₹2,199",
      image: "https://readdy.ai/api/search-image?query=georgette%20party%20gown%20with%20sequin%20work%2C%20glamorous%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20celebration%20gown%2C%20sparkling%20design&width=300&height=400&seq=gown-4&orientation=portrait"
    },
    {
      id: 5,
      name: "Velvet Wedding Gown",
      price: "₹3,999",
      image: "https://readdy.ai/api/search-image?query=velvet%20wedding%20gown%20with%20golden%20embroidery%2C%20bridal%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20luxury%20wedding%20dress%2C%20rich%20fabric&width=300&height=400&seq=gown-5&orientation=portrait"
    },
    {
      id: 6,
      name: "Chiffon Designer Gown",
      price: "₹2,699",
      image: "https://readdy.ai/api/search-image?query=chiffon%20designer%20gown%20with%20beautiful%20draping%2C%20elegant%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20designer%20ethnic%20gown%2C%20flowing%20fabric&width=300&height=400&seq=gown-6&orientation=portrait"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50/30 to-orange-50/20">
      <div className="bg-gradient-to-r from-red-100/40 to-orange-100/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Ethnic Gowns Collection
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Stunning floor-length gowns perfect for special occasions and celebrations
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-80 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-2xl font-bold text-red-600 mb-4">{product.price}</p>
                <div className="flex space-x-3">
                  <Link 
                    href="/contact"
                    className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors text-center whitespace-nowrap cursor-pointer"
                  >
                    Inquire Now
                  </Link>
                  <Link 
                    href="/contact"
                    className="flex-1 border border-red-600 text-red-600 py-2 px-4 rounded-lg hover:bg-red-50 transition-colors text-center whitespace-nowrap cursor-pointer"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link 
            href="/contact"
            className="inline-flex items-center bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            <i className="ri-phone-line w-5 h-5 flex items-center justify-center mr-2"></i>
            Contact Us for More Options
          </Link>
        </div>
      </div>
    </div>
  );
}
