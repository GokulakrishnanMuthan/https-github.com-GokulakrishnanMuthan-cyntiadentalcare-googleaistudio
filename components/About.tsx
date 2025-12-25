
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-dark">Welcome to Cyntia’s Dental Care</h2>
          <div className="w-20 h-1.5 bg-secondary mx-auto rounded-full"></div>
          <p className="text-lg text-gray-600 leading-relaxed">
            Located in the heart of Coimbatore, Cyntia’s Dental Care is committed to providing world-class dental treatments with a gentle touch. We believe that a trip to the dentist should be comfortable, stress-free, and effective.
          </p>
          <div className="grid md:grid-cols-3 gap-8 pt-10">
            <div className="p-6 bg-light rounded-3xl border border-gray-100 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                <svg className="w-6 h-6 text-primary group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              </div>
              <h3 className="font-bold text-lg mb-2">Modern Equipment</h3>
              <p className="text-sm text-gray-500">We use the latest digital X-rays and intraoral cameras for precise diagnosis.</p>
            </div>
            <div className="p-6 bg-light rounded-3xl border border-gray-100 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors">
                <svg className="w-6 h-6 text-secondary group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="font-bold text-lg mb-2">Maximum Hygiene</h3>
              <p className="text-sm text-gray-500">Rigorous 7-step sterilization protocols to ensure your safety and well-being.</p>
            </div>
            <div className="p-6 bg-light rounded-3xl border border-gray-100 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <svg className="w-6 h-6 text-accent group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="font-bold text-lg mb-2">Painless Treatment</h3>
              <p className="text-sm text-gray-500">Expert techniques designed to make every procedure as comfortable as possible.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
