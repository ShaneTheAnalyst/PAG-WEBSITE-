
export interface ServicePackage {
  id: string;
  sku: string;
  tier: 'Silver' | 'Gold' | 'Platinum';
  title: string;
  price: number;
  description: string;
  features: string[];
  guarantee: string;
  image: string;
}

export interface CartItem extends ServicePackage {
  quantity: number;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export type Page = 'home' | 'services' | 'about' | 'contact' | 'cart';
