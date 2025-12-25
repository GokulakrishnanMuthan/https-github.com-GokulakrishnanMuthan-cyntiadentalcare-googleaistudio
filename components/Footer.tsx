
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-gray-400 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center space-x-2 text-white">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <span className="text-2xl font-bold tracking-tight">Cyntia’s Dental Care</span>
            </div>
            <p className="max-w-md leading-relaxed">
              Cyntia’s Dental Care is widely recognized as the <span className="text-white">best dental clinic in Coimbatore</span>. Our mission is to transform lives through beautiful, healthy smiles using advanced technology and compassionate care.
            </p>
            <div className="flex space-x-4">
              {[1, 2, 3, 4].map(i => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors text-white">
                  <span className="sr-only">Social Link {i}</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" /></svg>
                </a>
              ))}
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white font-bold">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Dental Services</a></li>
              <li><a href="#doctor" className="hover:text-primary transition-colors">Doctor Profile</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Patient Stories</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold">Treatments</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Root Canal Treatment</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Dental Implants</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Clear Aligners</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pediatric Dentistry</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Teeth Whitening</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs space-y-4 md:space-y-0">
          <p>&copy; {new Date().getFullYear()} Cyntia’s Dental Care. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span className="text-gray-600 italic">Dentist in Coimbatore</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
