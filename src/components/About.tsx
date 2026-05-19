/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { CheckCircle2, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <img
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600"
                alt="Medical Equipment"
                className="w-full rounded-3xl"
              />
              <img
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600"
                alt="Doctor with patient"
                className="w-full h-48 object-cover rounded-3xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="pt-12"
            >
              <img
                src="https://images.unsplash.com/photo-1576091160550-217359f49f4c?auto=format&fit=crop&q=80&w=600"
                alt="Operation theater"
                className="w-full rounded-3xl mb-4"
              />
              <div className="bg-blue-600 text-white p-8 rounded-3xl">
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-sm font-medium opacity-80 uppercase tracking-widest">Years of Excellence</div>
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm">About City Hospital</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-blue-950 leading-tight">
                Committed to your health and well-being.
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                City Hospital Panipat has been a beacon of hope and healing for over 15 years. We provide advanced medical care with a human touch, ensuring that every patient receives personalized attention.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Experienced Medical Professionals",
                "Advanced Diagnostic Lab",
                "Emergency 24x7 Services",
                "Specialized Intensive Care",
                "Patient-First Approach",
                "Modern Surgical Facilities"
              ].map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 flex items-center space-x-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-slate-200">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" />
                  </div>
                ))}
              </div>
              <div className="text-slate-600">
                <span className="font-bold text-slate-900">5000+</span> Happy Patients served.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
