import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-orange-500">SR FITNESS</span>
            </h3>
            <p className="text-gray-400 mb-6">
              Transform your life with our comprehensive fitness programs. From strength training to personal coaching, we're here to help you achieve your fitness goals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">Home</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">Services</a></li>
              <li><a href="#plans" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">Membership Plans</a></li>
              <li><a href="#trainers" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">Trainers</a></li>
              <li><a href="#facilities" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">Facilities</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-400">Strength Training</span></li>
              <li><span className="text-gray-400">Cardio</span></li>
              <li><span className="text-gray-400">Fat Loss Program</span></li>
              <li><span className="text-gray-400">Diet Solution</span></li>
              <li><span className="text-gray-400">Personal Training</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" />
                <span className="text-gray-400 text-sm">Flat No 16, 2nd Floor, Above Raymond Showroom, Near Radhika Theatre, Mahesh Nagar, ECIL, Hyderabad</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+91 9848835356</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+91 9948985015</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" />
                <span className="text-gray-400 text-sm">sr.fitnesshub7@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 SR FITNESS. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-200">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;