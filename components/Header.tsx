
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-primary tracking-tight">Cyntia’s Dental Care</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">Home</a>
          <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
          <a href="#doctor" className="text-sm font-medium hover:text-primary transition-colors">Doctor</a>
          <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Testimonials</a>
          <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
          <a href="tel:+919876543210" className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg">
            Call Now
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 text-dark">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-4 shadow-xl">
          <a href="#home" onClick={() => setIsMenuOpen(false)} className="block py-2 text-dark font-medium">Home</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)} className="block py-2 text-dark font-medium">Services</a>
          <a href="#doctor" onClick={() => setIsMenuOpen(false)} className="block py-2 text-dark font-medium">Doctor</a>
          <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="block py-2 text-dark font-medium">Testimonials</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block py-2 text-dark font-medium">Contact</a>
          <a href="tel:+919876543210" className="block w-full text-center bg-primary text-white py-3 rounded-xl font-bold">Call Now</a>
        </div>
      )}
    </header>
  );
};

export default Header;
