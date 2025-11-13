
import React from 'react';
import { Page } from '../types';
import { TwitterIcon, InstagramIcon, LinkedinIcon } from './icons/Icons';

interface FooterProps {
  navigateTo: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-white mt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">Parisian Agency Group</h3>
            <p className="text-gray-400">Amplifying Athletes Worldwide.</p>
            <div className="flex space-x-4 mt-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><TwitterIcon /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><InstagramIcon /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><LinkedinIcon /></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigateTo('home')} className="text-gray-400 hover:text-white">Home</button></li>
              <li><button onClick={() => navigateTo('services')} className="text-gray-400 hover:text-white">Services</button></li>
              <li><button onClick={() => navigateTo('about')} className="text-gray-400 hover:text-white">About Us</button></li>
              <li><button onClick={() => navigateTo('contact')} className="text-gray-400 hover:text-white">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
             <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; {year} Parisian Agency Group. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
