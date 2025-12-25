
import React from 'react';

const Doctor: React.FC = () => {
  return (
    <section id="doctor" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute inset-0 bg-secondary rounded-[3rem] rotate-3 -z-10"></div>
            <img 
              src="https://picsum.photos/600/700?portrait" 
              alt="Dr. Cyntia - Senior Dentist" 
              className="rounded-[3rem] shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl border border-gray-50">
              <div className="flex items-center space-x-1 mb-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <svg key={i} className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-sm font-bold text-dark">5000+ Happy Smiles</p>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-2">
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Lead Dentist</span>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-dark leading-tight">Meet Dr. Cyntia, BDS, MDS</h2>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              With over 12 years of experience in clinical dentistry, Dr. Cyntia specializes in Prosthodontics and Implantology. Her patient-first approach and gentle demeanor have made her one of the most trusted dentists in Coimbatore.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-light p-4 rounded-2xl">
                <p className="text-3xl font-bold text-primary">12+</p>
                <p className="text-sm text-gray-500">Years Exp.</p>
              </div>
              <div className="bg-light p-4 rounded-2xl">
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-gray-500">Certifications</p>
              </div>
            </div>
            <p className="text-gray-500 italic">
              "My goal is to provide a dental experience that is as pleasant as it is professional. I believe everyone deserves a healthy smile they are proud to show off."
            </p>
            <div className="pt-4">
              <a href="#contact" className="inline-flex items-center space-x-2 text-primary font-bold hover:underline">
                <span>View Full Profile</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Doctor;
