/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Phone, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="footer" className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <Heart className="text-white w-6 h-6 fill-current" />
              </div>
              <span className="text-white text-2xl font-bold tracking-tight">City Hospital</span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Providing premium healthcare services with a focus on compassion, excellence, and patient-centered care in Panipat.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-white text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Doctors', 'Emergency', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-blue-500 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-white text-lg font-semibold">Our Services</h3>
            <ul className="space-y-4">
              <li>24/7 Emergency Care</li>
              <li>Cardiology Specialist</li>
              <li>Eye Care Services</li>
              <li>Dermatology</li>
              <li>Pathology Lab</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-white text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-blue-500 w-5 h-5 shrink-0" />
                <span>Sector 13, Panipat, Haryana, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-blue-500 w-5 h-5 shrink-0" />
                <span>+91 98765-43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="text-blue-500 w-5 h-5 shrink-0" />
                <span>24/7 Emergency Service</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-widest text-slate-500">
          <div className="flex items-center gap-4">
            <span className="text-slate-300">Location:</span> Sector 13, Panipat
            <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
            <span className="text-slate-300">Emergency:</span> +91 98765-43210
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span>&copy; 2024 City Hospital Group. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
