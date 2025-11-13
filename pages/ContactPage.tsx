
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the form data to a server
        console.log('Form submitted:', formData);
        setSubmitted(true);
    };

    return (
        <div className="py-16 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-serif font-black text-navy">Get in Touch</h1>
                    <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
                        Have questions or ready to start? Fill out the form below or use our contact details to reach out. We offer a complimentary 30-minute consultation.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-xl">
                    {submitted ? (
                        <div className="text-center py-12">
                            <h2 className="text-3xl font-bold text-navy mb-4">Thank You!</h2>
                            <p className="text-gray-700">Your message has been sent. Our team will get back to you within 24 hours.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Full Name</label>
                                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"/>
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email Address</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"/>
                                </div>
                            </div>
                            <div className="mb-6">
                                <label htmlFor="subject" className="block text-gray-700 font-bold mb-2">Subject</label>
                                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"/>
                            </div>
                            <div className="mb-6">
                                <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Message</label>
                                <textarea id="message" name="message" rows={6} value={formData.message} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"></textarea>
                            </div>
                            <div className="text-center">
                                <button type="submit" className="bg-navy text-white font-bold py-3 px-10 rounded-lg hover:bg-blue-950 transition-colors duration-300 text-lg">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
