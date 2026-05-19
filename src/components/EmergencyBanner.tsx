/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { AlertCircle } from 'lucide-react';

export default function EmergencyBanner() {
  return (
    <div className="bg-red-600 text-white text-[10px] py-1 text-center font-bold tracking-widest uppercase relative z-[60]">
      Emergency: 0180-2445566 &bull; Specialist Consultations Mon-Sat 9:00 AM - 8:00 PM
    </div>
  );
}
