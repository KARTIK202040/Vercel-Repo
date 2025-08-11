
'use client';

export default function VisitUs() {
  const storeInfo = [
    {
      title: "Location",
      details: "Main Market, Haldwani, Uttarakhand",
      icon: "ri-map-pin-fill"
    },
    {
      title: "Store Hours",
      details: "Mon - Sat: 10:00 AM - 8:00 PM\nSun: 11:00 AM - 7:00 PM",
      icon: "ri-time-fill"
    },
    {
      title: "Contact",
      details: "Phone: +91 9876543210\nEmail: info@sanginifashions.com",
      icon: "ri-phone-fill"
    },
    {
      title: "Services",
      details: "Custom Tailoring\nPersonal Styling\nHome Delivery",
      icon: "ri-service-fill"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-red-50/40 to-orange-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Visit Our Store in Haldwani
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Come and experience our beautiful collection in person. Our friendly staff is ready to help you find the perfect outfit.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {storeInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-red-100 rounded-lg">
                    <i className={`${info.icon} text-red-600 text-lg`}></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                    <p className="text-gray-600 whitespace-pre-line">{info.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Find Us on Map</h3>
            <div className="w-full h-80 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3442.123456789!2d79.51234567890123!3d29.21234567890123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sHaldwani%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sangini Fashions Location"
              ></iframe>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Experience Traditional Elegance
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              At Sangini Fashions, we don't just sell clothes - we help you discover your style and embrace the beauty of traditional Indian fashion. Visit us today and let us help you find the perfect outfit for any occasion.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full font-medium">
                Quality Assured
              </span>
              <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full font-medium">
                Expert Styling
              </span>
              <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full font-medium">
                Custom Fitting
              </span>
              <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full font-medium">
                Authentic Designs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}