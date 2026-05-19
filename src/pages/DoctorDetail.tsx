/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type FormEvent } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Star, Phone, Globe, Award, CheckCircle2, Calendar, Clock, CreditCard, Wallet, X } from 'lucide-react';
import { doctors, type Doctor } from '../data/doctors';
import { cn } from '../lib/utils';

export default function DoctorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [isBooked, setIsBooked] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    phone1: '',
    phone2: '',
    date: '',
    timeSlot: '',
    paymentMethod: 'upi'
  });

  useEffect(() => {
    const foundDoctor = doctors.find((d) => d.id === id);
    if (foundDoctor) {
      setDoctor(foundDoctor);
      window.scrollTo(0, 0);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  if (!doctor) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    // In a real app, you'd send this to a backend
  };

  const timeSlots = [
    "09:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 01:00 PM",
    "03:00 PM - 04:00 PM",
    "04:00 PM - 05:00 PM",
    "05:00 PM - 06:00 PM"
  ];

  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center space-x-2 text-slate-500 hover:text-blue-600 transition-colors mb-8 group">
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-semibold uppercase tracking-wider text-sm">Back to Doctors</span>
        </Link>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Doctor Info */}
          <div className="lg:col-span-8 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-slate-100 overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[5rem] -mr-8 -mt-8 pointer-events-none" />
              
              <div className="grid md:grid-cols-[280px_1fr] gap-10 items-start">
                <div className="relative group">
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-2xl shadow-xl">
                    <Award size={32} />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      Verified Specialist
                    </div>
                    <h1 className="text-4xl font-extrabold text-blue-950">{doctor.name}</h1>
                    <div className="flex items-center space-x-4">
                      <p className="text-blue-600 font-bold text-lg">{doctor.degree}</p>
                      <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                      <p className="text-slate-500 font-medium">{doctor.specialization}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center space-x-2 text-amber-500">
                      <Star size={20} fill="currentColor" />
                      <span className="font-bold text-slate-800">4.9/5</span>
                      <span className="text-slate-400 font-medium">(120+ Reviews)</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-600">
                      <Clock size={18} className="text-blue-500" />
                      <span className="font-medium">{doctor.experience} Experience</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex items-center space-x-6">
                    <div className="flex items-center space-x-3 group cursor-pointer">
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                        <Phone size={20} />
                      </div>
                      <span className="font-semibold text-slate-700">Call Now</span>
                    </div>
                    <div className="flex items-center space-x-3 group cursor-pointer">
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                        <Globe size={20} />
                      </div>
                      <span className="font-semibold text-slate-700">Profile URL</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 space-y-6">
                <h2 className="text-2xl font-bold text-blue-950">About {doctor.name}</h2>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {doctor.about}
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Compassionate Patient Care",
                    "Advanced Diagnosis Methods",
                    "Patient Satisfaction Guaranteed",
                    "Modern Treatment Procedures"
                  ].map((item) => (
                    <div key={item} className="flex items-center space-x-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <CheckCircle2 className="text-green-500" size={20} />
                      <span className="font-semibold text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-100 sticky top-32"
            >
              <div className="space-y-2 mb-8">
                <h3 className="text-2xl font-bold text-blue-950">Book Appointment</h3>
                <p className="text-slate-500">Fill your details to reserve your slot.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1 hover:text-blue-600 transition-colors">Phone 1</label>
                    <input
                      required
                      type="tel"
                      placeholder="9876543210"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                      value={formData.phone1}
                      onChange={(e) => setFormData({ ...formData, phone1: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">Phone 2</label>
                    <input
                      type="tel"
                      placeholder="Optional"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                      value={formData.phone2}
                      onChange={(e) => setFormData({ ...formData, phone2: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">Address</label>
                  <input
                    required
                    type="text"
                    placeholder="Your locality / area"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1 flex items-center space-x-2">
                    <Calendar size={14} /> 
                    <span>Select Date</span>
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1 flex items-center space-x-2">
                    <Clock size={14} />
                    <span>Time Slot</span>
                  </label>
                  <select
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                  >
                    <option value="">Choose a slot</option>
                    {timeSlots.map(slot => <option key={slot} value={slot}>{slot}</option>)}
                  </select>
                </div>

                <div className="space-y-3 pt-3">
                  <label className="text-sm font-bold text-slate-700">Payment Method</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                      className={cn(
                        "flex items-center justify-center space-x-2 p-4 rounded-2xl border-2 transition-all font-bold",
                        formData.paymentMethod === 'upi' ? "bg-blue-50 border-blue-600 text-blue-600" : "bg-white border-slate-100 text-slate-500"
                      )}
                    >
                      <Wallet size={18} />
                      <span>UPI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                      className={cn(
                        "flex items-center justify-center space-x-2 p-4 rounded-2xl border-2 transition-all font-bold",
                        formData.paymentMethod === 'card' ? "bg-blue-50 border-blue-600 text-blue-600" : "bg-white border-slate-100 text-slate-500"
                      )}
                    >
                      <CreditCard size={18} />
                      <span>Card</span>
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-slate-500 font-medium">Consultation Fee</span>
                    <span className="text-2xl font-black text-blue-950">₹{doctor.fees}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-blue-600 text-white rounded-2xl py-4 font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:shadow-none"
                  >
                    Confirm Appointment
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      <AnimatePresence>
        {isBooked && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-blue-950/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[3rem] p-10 max-w-sm w-full text-center shadow-2xl relative"
            >
              <button 
                onClick={() => setIsBooked(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>
              
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={48} />
              </div>
              
              <h4 className="text-2xl font-black text-blue-950 mb-4">Confirmed!</h4>
              <p className="text-slate-600 leading-relaxed mb-10">
                Your appointment with <span className="font-bold text-blue-600">{doctor.name}</span> has been booked successfully for <span className="font-bold">{formData.date}</span> at <span className="font-bold">{formData.timeSlot}</span>.
              </p>
              
              <button
                onClick={() => {
                  setIsBooked(false);
                  navigate('/');
                }}
                className="w-full bg-blue-600 text-white rounded-2xl py-4 font-bold text-lg hover:bg-blue-700 transition-all"
              >
                Go to Homepage
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
