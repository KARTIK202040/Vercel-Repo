
'use client';

export default function ShopStory() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <div className="space-y-6 text-gray-700">
              <p className="text-lg leading-relaxed">
                Established in the heart of Haldwani, Sangini Fashions has been serving the community 
                with exquisite ethnic wear for years. We believe that every woman deserves to feel 
                beautiful and confident in traditional attire that celebrates our rich cultural heritage.
              </p>
              <p className="text-lg leading-relaxed">
                Our journey began with a simple vision - to provide high-quality, authentic Indian 
                clothing that combines traditional craftsmanship with contemporary design. From elegant 
                kurtis to stunning ethnic gowns, we curate each piece with care and attention to detail.
              </p>
              <p className="text-lg leading-relaxed">
                Located in the bustling city of Haldwani, we have become a trusted name among women 
                who appreciate quality, style, and authenticity. Our commitment to excellence and 
                customer satisfaction has made us a preferred destination for ethnic wear shopping.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://readdy.ai/api/search-image?query=elegant%20indian%20woman%20in%20traditional%20ethnic%20wear%20standing%20in%20beautiful%20clothing%20store%2C%20warm%20lighting%2C%20wooden%20displays%20with%20colorful%20indian%20outfits%2C%20peaceful%20shopping%20environment%2C%20modern%20store%20interior%20with%20traditional%20elements%2C%20professional%20photography%2C%20soft%20natural%20lighting&width=600&height=700&seq=shop-story&orientation=portrait"
              alt="Shop Story"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}