'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-800 to-red-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 playfair-display">
            Get In Touch
          </h1>
          <p className="text-xl text-red-100 max-w-2xl mx-auto crimson-text">
            Have questions about our ethnic wear collection? We'd love to hear from you. 
            Reach out and let's create something beautiful together.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-red-800 mb-6 playfair-display">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-red-800 mb-6 playfair-display">
                Contact Information
              </h2>
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-red-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-red-800 mb-4 playfair-display">
              Visit Our Store
            </h2>
            <p className="text-gray-600 crimson-text">
              Come experience our beautiful collection in person
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.2326!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9c8b3b3b3b3%3A0x3b3b3b3b3b3b3b3b!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890123"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-red-800 mb-4 playfair-display">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 crimson-text">
              Quick answers to common questions about our products and services
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  question: "What is your return policy?",
                  answer: "We offer a 30-day easy return policy. Items must be in original condition with tags attached. Please contact us for return instructions."
                },
                {
                  question: "How long does shipping take?",
                  answer: "Standard shipping takes 5-7 business days. Express shipping (2-3 days) is available for an additional charge. Free shipping on orders above ₹999."
                },
                {
                  question: "Do you offer custom sizing?",
                  answer: "Yes, we offer custom sizing for most of our products. Please contact us with your measurements and we'll help you get the perfect fit."
                },
                {
                  question: "What payment methods do you accept?",
                  answer: "We accept all major credit cards, debit cards, UPI, net banking, and cash on delivery for orders within India."
                },
                {
                  question: "How do I care for my ethnic wear?",
                  answer: "Each product comes with specific care instructions. Generally, we recommend dry cleaning for heavily embroidered items and gentle hand wash for cotton pieces."
                }
              ].map((faq, index) => (
                <div key={index} className="border border-red-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-red-800 mb-3 playfair-display">
                    {faq.question}
                  </h3>
                  <p className="text-gray-700 crimson-text">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}