
'use client';

export default function AboutHero() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-red-50 to-orange-50">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: `url(https://readdy.ai/api/search-image?query=traditional%20indian%20clothing%20store%20interior%20with%20elegant%20ethnic%20wear%20displays%2C%20warm%20lighting%2C%20wooden%20shelves%20with%20colorful%20sarees%20and%20suits%2C%20peaceful%20shopping%20atmosphere%2C%20soft%20natural%20lighting%2C%20minimal%20modern%20design%20with%20traditional%20elements%2C%20clean%20and%20organized%20layout&width=1200&height=600&seq=about-hero&orientation=landscape)`
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-red-600">Sangini Fashions</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Your trusted destination for authentic ethnic wear in Haldwani city. 
            We bring you the finest collection of traditional Indian clothing with 
            modern elegance and timeless style.
          </p>
        </div>
      </div>
    </section>
  );
}