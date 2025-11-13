
import React from 'react';
import { SERVICE_PACKAGES, TESTIMONIALS } from '../constants';
import { Page } from '../types';

interface HomePageProps {
  navigateTo: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigateTo }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] bg-cover bg-center text-white" style={{ backgroundImage: "url('https://picsum.photos/seed/hero-athlete/1920/1080')" }}>
        <div className="absolute inset-0 bg-navy bg-opacity-70"></div>
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-black font-serif mb-4 leading-tight">
            Amplifying Athletes Worldwide
          </h1>
          <p className="text-lg md:text-2xl mb-8 max-w-3xl">
            With a guarantee in elite Social Media Brand Deals, Engagement & Growth.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button onClick={() => navigateTo('services')} className="bg-brand-gold text-navy font-bold py-3 px-8 rounded-lg hover:bg-yellow-600 transition-colors duration-300 text-lg">
              Explore Services
            </button>
            <button onClick={() => navigateTo('contact')} className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-navy transition-colors duration-300 text-lg">
              Book a Consultation
            </button>
          </div>
        </div>
      </section>
      
      {/* Services Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold text-navy mb-4">Our Elite Services</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Tailored social media and brand partnership strategies designed for the modern professional athlete.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICE_PACKAGES.map(service => (
              <div key={service.id} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-2xl font-serif font-bold text-navy mb-2">{service.tier} Package</h3>
                <p className="text-3xl font-bold font-serif my-2 text-brand-red">${service.price.toLocaleString()}</p>
                <p className="text-gray-600">{service.description.substring(0, 100)}...</p>
              </div>
            ))}
          </div>
           <button onClick={() => navigateTo('services')} className="mt-12 bg-navy text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-950 transition-colors duration-300">
            View All Packages
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold text-navy mb-12">Trusted by the Best</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-lg border-l-4 border-brand-gold">
                <p className="text-lg italic text-gray-700 mb-4">"{testimonial.quote}"</p>
                <p className="font-bold text-navy">{testimonial.author}</p>
                <p className="text-gray-500">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-navy text-white">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-serif font-bold mb-4">Ready to Elevate Your Brand?</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                Partner with us to unlock your full potential on and off the field. Let's build your legacy together.
            </p>
            <button onClick={() => navigateTo('contact')} className="bg-brand-gold text-navy font-bold py-3 px-10 rounded-lg hover:bg-yellow-600 transition-colors duration-300 text-xl">
                Get Started
            </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
