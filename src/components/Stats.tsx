/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Users, UserCheck, Clock, CheckCircle2 } from 'lucide-react';

const stats = [
  {
    icon: <Clock className="w-8 h-8" />,
    value: "24/7",
    label: "Emergency Service",
    color: "bg-red-50 text-red-600"
  },
  {
    icon: <Users className="w-8 h-8" />,
    value: "50+",
    label: "Staff Members",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: <UserCheck className="w-8 h-8" />,
    value: "10+",
    label: "Specialist Doctors",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: <CheckCircle2 className="w-8 h-8" />,
    value: "100%",
    label: "Patient Satisfaction",
    color: "bg-green-50 text-green-600"
  }
];

export default function Stats() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center lg:items-start space-y-4"
            >
              <div className="text-3xl font-extrabold text-blue-600">{stat.value}</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
