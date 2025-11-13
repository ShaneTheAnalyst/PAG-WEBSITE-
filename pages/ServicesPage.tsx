
import React from 'react';
import { SERVICE_PACKAGES } from '../constants';
import ServiceCard from '../components/ServiceCard';

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif font-black text-navy">Our Service Packages</h1>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
            Choose the perfect package to accelerate your growth, or contact us for a custom solution. Each package is designed to deliver measurable results and elevate your professional brand.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICE_PACKAGES.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
