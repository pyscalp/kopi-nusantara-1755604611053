import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { navLinks, socialLinks } from '../utils/constants';

const socialIconMap = {
  Facebook: Facebook,
  Instagram: Instagram,
  Twitter: Twitter,
};

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link to="/" className="text-3xl font-bold font-serif mb-4">
            Kopi Nusantara
          </Link>
          <p className="text-sm max-w-xs">
            Kedai kopi artisan dengan biji kopi lokal pilihan dan suasana cozy untuk nongkrong.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="hover:text-accent transition-colors duration-200">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <div className="space-y-2 mb-4">
            <p className="flex items-center justify-center md:justify-start">
              <MapPin size={18} className="mr-2" /> Jl. Kopi Nikmat No. 123, Jakarta
            </p>
            <p className="flex items-center justify-center md:justify-start">
              <Phone size={18} className="mr-2" /> (021) 123-4567
            </p>
            <p className="flex items-center justify-center md:justify-start">
              <Mail size={18} className="mr-2" /> info@kopinusantara.com
            </p>
          </div>
          <div className="flex space-x-4">
            {socialLinks.map((link) => {
              const Icon = socialIconMap[link.icon];
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-accent transition-colors duration-200"
                  aria-label={link.name}
                >
                  {Icon && <Icon size={24} />}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-white border-opacity-20 mt-8 pt-8 text-center text-sm">
        &copy; {new Date().getFullYear()} Kopi Nusantara. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;