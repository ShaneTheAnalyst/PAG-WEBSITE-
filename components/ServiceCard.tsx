
import React from 'react';
import { ServicePackage } from '../types';
import { useCart } from '../hooks/useCart';
import { CheckIcon, PlusIcon } from './icons/Icons';

interface ServiceCardProps {
  service: ServicePackage;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const { addToCart, cartItems } = useCart();
  const isInCart = cartItems.some(item => item.id === service.id);

  const tierColors = {
    Silver: 'border-gray-300',
    Gold: 'border-brand-gold',
    Platinum: 'border-navy',
  };

  const buttonColors = {
    Silver: 'bg-gray-600 hover:bg-gray-700',
    Gold: 'bg-brand-gold hover:bg-yellow-600',
    Platinum: 'bg-navy hover:bg-blue-950',
  }

  return (
    <div className={`border-4 ${tierColors[service.tier]} rounded-lg p-6 flex flex-col shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white`}>
      <img src={service.image} alt={service.title} className="rounded-md mb-4 h-48 object-cover" />
      <h3 className="text-2xl font-serif font-bold text-navy">{service.title} - {service.tier}</h3>
      <p className="text-4xl font-bold font-serif my-4 text-navy">${service.price.toLocaleString()}</p>
      <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
      <p className="font-bold text-brand-red mb-4">{service.guarantee}</p>
      <ul className="space-y-2 mb-6 text-gray-700">
        {service.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon className="text-brand-gold mr-2 mt-1 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button
        onClick={() => addToCart(service)}
        disabled={isInCart}
        className={`mt-auto w-full flex items-center justify-center text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 ${isInCart ? 'bg-gray-400 cursor-not-allowed' : buttonColors[service.tier]}`}
      >
        {isInCart ? (
          <>
            <CheckIcon className="mr-2" />
            <span>Added to Cart</span>
          </>
        ) : (
          <>
            <PlusIcon className="mr-2" />
            <span>Add to Cart</span>
          </>
        )}
      </button>
    </div>
  );
};

export default ServiceCard;
