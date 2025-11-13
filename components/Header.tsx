
import React from 'react';
import { useCart } from '../hooks/useCart';
import { Page } from '../types';
import { ShoppingBagIcon, MenuIcon, XIcon } from './icons/Icons';
import { useState } from 'react';

interface HeaderProps {
  navigateTo: (page: Page) => void;
  currentPage: Page;
}

const Logo: React.FC = () => (
    <div className="flex items-center space-x-2">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-brand-gold">
            <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M2 7L12 12M22 7L12 12M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M17 4.5L7 9.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
        <span className="text-xl md:text-2xl font-serif font-bold text-white">Parisian Agency Group</span>
    </div>
);

const Header: React.FC<HeaderProps> = ({ navigateTo, currentPage }) => {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks: { page: Page; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'services', label: 'Services' },
    { page: 'about', label: 'About Us' },
    { page: 'contact', label: 'Contact' },
  ];

  const NavLink: React.FC<{ page: Page; label: string }> = ({ page, label }) => (
    <button
      onClick={() => {
        navigateTo(page);
        setIsMenuOpen(false);
      }}
      className={`px-4 py-2 text-sm font-medium transition-colors duration-300 ${
        currentPage === page ? 'text-brand-gold' : 'text-gray-300 hover:text-white'
      }`}
    >
      {label}
    </button>
  );

  return (
    <header className="bg-navy shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <button onClick={() => navigateTo('home')}>
          <Logo />
        </button>

        <nav className="hidden md:flex items-center space-x-2">
          {navLinks.map(link => (
            <NavLink key={link.page} page={link.page} label={link.label} />
          ))}
          <button onClick={() => navigateTo('cart')} className="relative text-gray-300 hover:text-white p-2">
            <ShoppingBagIcon />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-brand-red rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </nav>

        <div className="md:hidden flex items-center">
            <button onClick={() => navigateTo('cart')} className="relative text-gray-300 hover:text-white p-2 mr-2">
                <ShoppingBagIcon />
                {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-brand-red rounded-full">
                    {cartCount}
                </span>
                )}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
                {isMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-navy">
          <nav className="flex flex-col items-center py-4">
            {navLinks.map(link => (
              <NavLink key={link.page} page={link.page} label={link.label} />
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
