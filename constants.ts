
import { ServicePackage, TeamMember, Testimonial } from './types';

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: '1',
    sku: 'PAG-SILVER-01',
    tier: 'Silver',
    title: 'Social Media Growth',
    price: 2500,
    description: 'Ideal for athletes starting their digital journey. Includes dedicated account management, monthly strategy sessions, and comprehensive analytics to grow your social media presence and engage with your fanbase.',
    features: [
      '1-3 Platform Management',
      '12-15 Posts/Month',
      'Basic Analytics',
      'Community Management (24hr response)',
    ],
    guarantee: 'Guaranteed brand deal with a Tier 3 brand.',
    image: 'https://picsum.photos/seed/silver/600/400',
  },
  {
    id: '2',
    sku: 'PAG-GOLD-01',
    tier: 'Gold',
    title: 'Brand Partnership Accelerator',
    price: 4500,
    description: 'Perfect for established athletes looking to scale their brand presence. Includes everything in silver plus advanced engagement tactics, priority brand matchmaking, and biweekly strategy calls.',
    features: [
      '3-5 Platforms',
      '20-25 Posts/Month',
      'Advanced Analytics & Reporting',
      'Content Calendar Planning',
      'Paid Ad Management (Basic)',
      'Community Management (12hr response)',
    ],
    guarantee: 'Guaranteed brand deal with a Tier 2 brand.',
    image: 'https://picsum.photos/seed/gold/600/400',
  },
  {
    id: '3',
    sku: 'PAG-PLATINUM-01',
    tier: 'Platinum',
    title: 'Elite Global Management',
    price: 7500,
    description: 'Elite package for top-tier professional athletes. Full-service white-glove management including content creation, 24/7 crisis management, exclusive brand partnerships, and global campaign coordination.',
    features: [
      'Unlimited Platforms',
      '30+ Posts/Month',
      'Dedicated Account Manager',
      'Strategy & Influencer Consulting',
      'Comprehensive Paid Campaigns',
      'Priority Support',
    ],
    guarantee: 'Guaranteed brand deal with a Tier 1 brand.',
    image: 'https://picsum.photos/seed/platinum/600/400',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
    {
        name: 'Jean-Pierre Dubois',
        role: 'Founder & CEO',
        bio: 'With over 15 years in sports marketing, Jean-Pierre has a passion for connecting elite athletes with global brands, leveraging a deep understanding of the international market.',
        image: 'https://picsum.photos/seed/jp/400/400',
    },
    {
        name: 'Chloé Laurent',
        role: 'Head of Brand Partnerships',
        bio: 'Chloé specializes in forging lucrative partnerships. Her network spans luxury, tech, and lifestyle brands, ensuring perfect alignment for our clients.',
        image: 'https://picsum.photos/seed/cl/400/400',
    },
    {
        name: 'Antoine Lefèvre',
        role: 'Lead Social Media Strategist',
        bio: 'A data-driven strategist, Antoine excels at crafting viral campaigns and boosting engagement. He is fluent in five languages, managing campaigns across continents.',
        image: 'https://picsum.photos/seed/al/400/400',
    }
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: 'Parisian Agency Group transformed my social media presence. Their strategies doubled my engagement and secured a major brand deal within three months.',
        author: 'Marcus Thorne',
        role: 'Professional Footballer, Premier League',
    },
    {
        quote: 'The team\'s professionalism and global reach are unmatched. They understand the nuances of different markets, which has been crucial for my international brand.',
        author: 'Elena Petrova',
        role: 'Olympic Tennis Player',
    }
];
