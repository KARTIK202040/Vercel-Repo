
'use client';

export default function ShopInfo() {
  const features = [
    {
      title: "Quality Materials",
      description: "We source only the finest fabrics and materials for our ethnic wear collection",
      icon: "ri-star-fill"
    },
    {
      title: "Expert Craftsmanship",
      description: "Each piece is crafted with attention to detail by skilled artisans",
      icon: "ri-hand-heart-fill"
    },
    {
      title: "Authentic Designs",
      description: "Traditional patterns and motifs that celebrate Indian cultural heritage",
      icon: "ri-palette-fill"
    },
    {
      title: "Perfect Fit",
      description: "We offer tailoring services to ensure every outfit fits perfectly",
      icon: "ri-scissors-fill"
    },
    {
      title: "Affordable Prices",
      description: "Beautiful ethnic wear at prices that won't break the bank",
      icon: "ri-price-tag-3-fill"
    },
    {
      title: "Customer Care",
      description: "Personalized service and styling advice from our experienced team",
      icon: "ri-customer-service-2-fill"
    }
  ];

  return (
    <section className="py-16 bg-red-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose Sangini Fashions?
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            We are committed to providing you with the best ethnic wear shopping experience in Haldwani
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 flex items-center justify-center bg-red-100 rounded-lg mb-4">
                <i className={`${feature.icon} text-red-600 text-xl`}></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}