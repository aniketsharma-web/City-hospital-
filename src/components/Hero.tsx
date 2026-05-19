/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Phone, ShieldCheck, Stethoscope, ChevronRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-0 items-center">
          {/* Content Panel */}
          <div className="lg:col-span-6 py-12">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold tracking-widest uppercase rounded-full mb-6"
            >
              Excellence in Healthcare
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6"
            >
              Welcome to <br />
              <span className="text-blue-600">City Hospital</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-500 mb-10 max-w-xl leading-relaxed"
            >
              24/7 Emergency & Specialist Healthcare Services. Providing expert medical care in Panipat with a dedicated team of specialists.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#doctors"
                className="px-8 py-4 bg-slate-900 text-white font-bold rounded-xl shadow-xl hover:bg-slate-800 transition-all text-center"
              >
                Book Appointment
              </a>
              <a
                href="tel:+919876543210"
                className="px-8 py-4 border border-slate-200 bg-white font-bold rounded-xl text-slate-700 hover:bg-slate-50 transition-all text-center"
              >
                Emergency Contact
              </a>
            </motion.div>
          </div>

          {/* Image/Stats Panel */}
          <div className="lg:col-span-6 lg:pl-12 hidden lg:block">
            <div className="relative">
              <div className="bg-slate-100/50 rounded-[2.5rem] p-8 aspect-square flex flex-col justify-between">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200"
                  alt="Hospital Interior"
                  className="w-full h-2/3 object-cover rounded-3xl shadow-lg border border-white"
                />
                
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-2xl font-bold text-blue-600">24/7</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Service</div>
                  </div>
                  <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <div className="text-2xl font-bold text-blue-600">50+</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Staff Members</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
