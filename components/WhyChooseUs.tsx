
import React from 'react';

const features = [
  {
    title: 'Experienced Dentist',
    text: 'Highly qualified specialists with years of clinical success.',
    icon: '🦷'
  },
  {
    title: 'Painless Treatment',
    text: 'Latest pain-management techniques for your comfort.',
    icon: '✨'
  },
  {
    title: 'Hygienic Clinic',
    text: 'World-class sterilization standards for total safety.',
    icon: '🧼'
  },
  {
    title: 'Affordable Care',
    text: 'Transparent pricing with flexible payment options.',
    icon: '💰'
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold">Why Choose Cyntia’s Dental?</h2>
          <p className="text-blue-100 max-w-2xl mx-auto">We set the gold standard for dental care in Coimbatore.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="text-center p-8 bg-white/10 backdrop-blur-md rounded-[2.5rem] border border-white/20 hover:bg-white/20 transition-all">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-blue-100 text-sm leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
