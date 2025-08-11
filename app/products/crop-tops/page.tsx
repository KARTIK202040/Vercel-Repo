
import Link from 'next/link';

export default function CropTopsPage() {
  const products = [
    {
      id: 1,
      name: "Ethnic Crop Top",
      price: "₹799",
      image: "https://readdy.ai/api/search-image?query=ethnic%20crop%20top%20with%20traditional%20embroidery%2C%20modern%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20trendy%20indian%20clothing%2C%20fusion%20wear&width=300&height=400&seq=crop-top-1&orientation=portrait"
    },
    {
      id: 2,
      name: "Mirror Work Crop Top",
      price: "₹999",
      image: "https://readdy.ai/api/search-image?query=mirror%20work%20crop%20top%20with%20sparkles%2C%20festive%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20party%20wear%20top%2C%20glamorous%20design&width=300&height=400&seq=mirror-crop-top&orientation=portrait"
    },
    {
      id: 3,
      name: "Silk Crop Top",
      price: "₹1,299",
      image: "https://readdy.ai/api/search-image?query=silk%20crop%20top%20in%20rich%20colors%2C%20premium%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20luxury%20ethnic%20top%2C%20elegant%20design&width=300&height=400&seq=silk-crop-top&orientation=portrait"
    },
    {
      id: 4,
      name: "Cotton Crop Top",
      price: "₹599",
      image: "https://readdy.ai/api/search-image?query=cotton%20crop%20top%20with%20prints%2C%20comfortable%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20casual%20ethnic%20top%2C%20everyday%20wear&width=300&height=400&seq=cotton-crop-top&orientation=portrait"
    },
    {
      id: 5,
      name: "Sequin Crop Top",
      price: "₹1,499",
      image: "https://readdy.ai/api/search-image?query=sequin%20crop%20top%20with%20shimmer%2C%20party%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20celebration%20top%2C%20sparkling%20design&width=300&height=400&seq=sequin-crop-top&orientation=portrait"
    },
    {
      id: 6,
      name: "Embroidered Crop Top",
      price: "₹899",
      image: "https://readdy.ai/api/search-image?query=embroidered%20crop%20top%20with%20intricate%20work%2C%20traditional%20ethnic%20wear%2C%20professional%20product%20photography%2C%20white%20background%2C%20detailed%20embroidery%2C%20beautiful%20design&width=300&height=400&seq=embroidered-crop-top&orientation=portrait"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50/30 to-orange-50/20">
      <div className="bg-gradient-to-r from-red-100/40 to-orange-100/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Crop Tops Collection
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Trendy ethnic crop tops that blend modern style with traditional elements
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
