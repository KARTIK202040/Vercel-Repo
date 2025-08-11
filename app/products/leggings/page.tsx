
import Link from 'next/link';

export default function LeggingsPage() {
  const products = [
    {
      id: 1,
      name: "Cotton Leggings",
      price: "₹399",
      image: "https://readdy.ai/api/search-image?query=cotton%20leggings%20in%20various%20colors%2C%20comfortable%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20everyday%20clothing%2C%20simple%20design&width=300&height=400&seq=leggings-1&orientation=portrait"
    },
    {
      id: 2,
      name: "Palazzo Pants",
      price: "₹699",
      image: "https://readdy.ai/api/search-image?query=palazzo%20pants%20with%20flowing%20fabric%2C%20comfortable%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20wide%20leg%20pants%2C%20elegant%20design&width=300&height=400&seq=palazzo-2&orientation=portrait"
    },
    {
      id: 3,
      name: "Printed Churidar",
      price: "₹599",
      image: "https://readdy.ai/api/search-image?query=printed%20churidar%20with%20beautiful%20patterns%2C%20traditional%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20fitted%20pants%2C%20colorful%20prints&width=300&height=400&seq=churidar-1&orientation=portrait"
    },
    {
      id: 4,
      name: "Silk Leggings",
      price: "₹799",
      image: "https://readdy.ai/api/search-image?query=silk%20leggings%20in%20rich%20colors%2C%20premium%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20luxury%20bottoms%2C%20smooth%20fabric&width=300&height=400&seq=silk-leggings&orientation=portrait"
    },
    {
      id: 5,
      name: "Ethnic Jeggings",
      price: "₹499",
      image: "https://readdy.ai/api/search-image?query=ethnic%20jeggings%20with%20decorative%20elements%2C%20modern%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20comfortable%20pants%2C%20trendy%20design&width=300&height=400&seq=jeggings-1&orientation=portrait"
    },
    {
      id: 6,
      name: "Dhoti Pants",
      price: "₹899",
      image: "https://readdy.ai/api/search-image?query=dhoti%20pants%20with%20traditional%20draping%2C%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20traditional%20pants%2C%20cultural%20clothing&width=300&height=400&seq=dhoti-pants&orientation=portrait"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50/30 to-orange-50/20">
      <div className="bg-gradient-to-r from-red-100/40 to-orange-100/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Leggings & Bottoms Collection
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Comfortable and stylish ethnic leggings, palazzos, and churidars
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
