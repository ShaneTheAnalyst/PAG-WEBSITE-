
import React from 'react';
import { useCart } from '../hooks/useCart';
import { TrashIcon } from '../components/icons/Icons';

const CartPage: React.FC = () => {
  const { cartItems, removeFromCart, cartTotal, clearCart } = useCart();

  const handleCheckout = () => {
    alert(`Proceeding to checkout with a total of $${cartTotal.toLocaleString()}. Thank you for your purchase!`);
    clearCart();
  };

  return (
    <div className="py-16 bg-gray-50 min-h-[60vh]">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-serif font-black text-navy mb-8 text-center">Your Cart</h1>
        {cartItems.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">Your cart is empty.</p>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white shadow-lg rounded-lg">
              <ul className="divide-y divide-gray-200">
                {cartItems.map(item => (
                  <li key={item.id} className="p-6 flex items-center justify-between">
                    <div className="flex items-center">
                      <img src={item.image} alt={item.title} className="h-20 w-20 object-cover rounded-md mr-6" />
                      <div>
                        <h2 className="text-lg font-bold text-navy">{item.title} - {item.tier}</h2>
                        <p className="text-gray-600">Service Package</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                        <p className="text-xl font-bold text-navy mr-6">${item.price.toLocaleString()}</p>
                        <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-brand-red transition-colors">
                            <TrashIcon />
                        </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="p-6 border-t border-gray-200">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-bold text-navy">Total</span>
                  <span className="text-2xl font-black font-serif text-navy">${cartTotal.toLocaleString()}</span>
                </div>
                <button 
                  onClick={handleCheckout} 
                  className="w-full bg-brand-gold text-navy font-bold py-3 px-4 rounded-lg hover:bg-yellow-600 transition-colors duration-300 text-lg">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
