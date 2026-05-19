/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { type Doctor } from '../data/doctors';
import { cn } from '../lib/utils';

interface DoctorCardProps {
  doctor: Doctor;
  index: number;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-white p-5 rounded-3xl shadow-md border border-white hover:shadow-xl transition-all group"
    >
      {/* Image Section */}
      <div className={cn(
        "w-full h-48 rounded-2xl mb-4 flex items-center justify-center overflow-hidden transition-colors duration-500",
        index % 4 === 0 ? "bg-blue-50" : index % 4 === 1 ? "bg-green-50" : index % 4 === 2 ? "bg-red-50" : "bg-purple-50"
      )}>
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:opacity-100 transition-opacity"
        />
      </div>

      {/* Content Section */}
      <div className="space-y-1">
        <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
          {doctor.name}
        </h3>
        <p className={cn(
          "text-[10px] font-bold uppercase tracking-widest mb-1",
          index % 4 === 0 ? "text-blue-500" : index % 4 === 1 ? "text-green-600" : index % 4 === 2 ? "text-red-600" : "text-purple-600"
        )}>
          {doctor.specialization}
        </p>
        
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-50">
          <span className="text-xl font-bold text-slate-900">₹{doctor.fees}</span>
          <Link
            to={`/doctor/${doctor.id}`}
            className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
          >
            Book Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default DoctorCard;
