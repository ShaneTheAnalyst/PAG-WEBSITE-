
import React from 'react';
import { TEAM_MEMBERS } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <div>
      <section className="bg-navy text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-serif font-black">About Parisian Agency Group</h1>
          <p className="text-xl text-gray-300 mt-4 max-w-3xl mx-auto">
            We are a premier social media marketing agency dedicated to elevating the digital presence of professional athletes worldwide.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img src="https://picsum.photos/seed/about-us/800/600" alt="Agency meeting" className="rounded-lg shadow-xl"/>
          </div>
          <div>
            <h2 className="text-4xl font-serif font-bold text-navy mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our mission is to empower athletes to build authentic, powerful, and profitable personal brands. We bridge the gap between athletic excellence and digital influence, creating meaningful connections with fans and securing strategic brand partnerships that resonate on a global scale.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With deep expertise in sports marketing, social media analytics, and international markets, we provide a white-glove service that handles every aspect of an athlete's digital journey.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-navy">Meet Our Experts</h2>
            <p className="text-lg text-gray-600 mt-2">The minds behind your success.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map(member => (
              <div key={member.name} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition-shadow duration-300">
                <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-brand-gold"/>
                <h3 className="text-xl font-bold text-navy">{member.name}</h3>
                <p className="text-brand-red font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
