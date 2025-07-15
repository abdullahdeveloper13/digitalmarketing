import React from 'react';
import { FaLinkedinIn, FaTwitter, FaInstagram, FaFacebookF } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-black/50 border-t border-white/10">
      <div className="container-custom py-16">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <span className="text-white font-display font-bold text-xl gradient-text">
              DigitalCraft
            </span>
          </div>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            We are a passionate team of digital experts dedicated to transforming businesses 
            through innovative technology and creative excellence.
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <button onClick={() => scrollToSection('about')} className="text-white/60 hover:text-white transition-colors duration-300 bg-transparent focus:outline-none">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-white/60 hover:text-white transition-colors duration-300 bg-transparent focus:outline-none">
              Services
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="text-white/60 hover:text-white transition-colors duration-300 bg-transparent focus:outline-none">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-white/60 hover:text-white transition-colors duration-300 bg-transparent focus:outline-none">
              Contact
            </button>
          </div>
          
          <div className="flex justify-center space-x-4 mb-8">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 hover:scale-110 transition-all duration-300 shadow-md"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={20} />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 hover:scale-110 transition-all duration-300 shadow-md"
              aria-label="Twitter"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 hover:scale-110 transition-all duration-300 shadow-md"
              aria-label="Instagram"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 hover:scale-110 transition-all duration-300 shadow-md"
              aria-label="Facebook"
            >
              <FaFacebookF size={20} />
            </a>
          </div>
          
          <div className="border-t border-white/10 pt-8">
            <p className="text-white/60 text-sm">
              © {currentYear} DigitalCraft. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 