/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import Hero from '../components/Hero';
import About from '../components/About';
import Stats from '../components/Stats';
import DoctorCard from '../components/DoctorCard';
import { doctors } from '../data/doctors';

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <Stats />
      <About />
      
      {/* Doctors Section */}
      <section id="doctors" className="py-24 bg-slate-100/50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-2">Our Specialists</h2>
              <h3 className="text-3xl font-extrabold text-slate-900 leading-tight">
                Meet Our Expert Teams
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doctor, index) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white space-y-8">
          <h2 className="text-4xl md:text-5xl font-extrabold">Need Help in Emergency?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Our emergency medical team is available 24/7 to provide immediate care. 
            Contact us anytime for urgent medical assistance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
            <a
              href="tel:+919876543210"
              className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all shadow-xl active:scale-95"
            >
              Call Now: +91 98765-43210
            </a>
            <div className="text-2xl font-bold opacity-80">OR</div>
            <a
              href="#footer"
              className="border-2 border-white text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white/10 transition-all active:scale-95"
            >
              Visit Location
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
