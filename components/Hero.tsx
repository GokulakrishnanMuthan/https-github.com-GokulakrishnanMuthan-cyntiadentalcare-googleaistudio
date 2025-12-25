
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-white to-blue-50 py-16 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span>Premier Clinic in Coimbatore</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-dark leading-tight">
            Gentle & Advanced <span className="text-primary">Dental Care</span> in Coimbatore
          </h1>
          <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
            Healthy smiles for your whole family. Experience pain-free treatments with the latest modern technology at Cyntia’s Dental Care.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="#contact" className="px-8 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all text-center">
              Book Appointment
            </a>
            <a href="tel:+919876543210" className="px-8 py-4 bg-white text-primary border-2 border-primary font-bold rounded-2xl hover:bg-primary hover:text-white transition-all text-center">
              Call Now
            </a>
          </div>
          <div className="flex items-center space-x-4 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://picsum.photos/100/100?sig=${i}`} className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="User" />
              ))}
            </div>
            <p className="text-sm text-gray-500 font-medium">Joined by 1000+ happy families</p>
          </div>
        </div>
        <div className="relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100/50 rounded-full blur-3xl -z-10"></div>
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500 border-8 border-white">
            <img 
              src="https://picsum.photos/800/600?dentist" 
              alt="Cyntia’s Dental Care Clinic" 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-secondary text-white p-6 rounded-3xl shadow-xl hidden md:block">
            <p className="text-2xl font-bold">100%</p>
            <p className="text-xs uppercase font-bold opacity-80">Pain-Free Record</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
