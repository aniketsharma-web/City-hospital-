/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Doctor {
  id: string;
  name: string;
  degree: string;
  specialization: string;
  fees: number;
  image: string;
  experience: string;
  about: string;
}

export const doctors: Doctor[] = [
  {
    id: "harsh-sharma",
    name: "Dr. Harsh Sharma",
    degree: "MBBS",
    specialization: "General Physician",
    fees: 500,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=500",
    experience: "10+ Years",
    about: "Dr. Harsh Sharma is a highly experienced General Physician dedicated to providing comprehensive healthcare. He specializes in diagnosing and treating a wide range of adult illnesses and is committed to patient well-being through personalized care plans."
  },
  {
    id: "paras-verma",
    name: "Dr. Paras Verma",
    degree: "MD, Ophthalmology",
    specialization: "Eye Specialist",
    fees: 500,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=500",
    experience: "8+ Years",
    about: "Dr. Paras Verma is a renowned Eye Specialist with expertise in modern ophthalmic procedures. His focus is on providing advanced eye care services, from routine check-ups to complex surgeries, ensuring the best vision for all his patients."
  },
  {
    id: "rajat-kumar",
    name: "Dr. Rajat Kumar",
    degree: "MD, Cardiology",
    specialization: "Heart Specialist",
    fees: 500,
    image: "https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&q=80&w=400&h=500",
    experience: "12+ Years",
    about: "Dr. Rajat Kumar is a leading Cardiologist known for his precise diagnosis and advanced treatment of heart conditions. With over a decade of experience, he is passionate about cardiovascular health and preventive cardiology."
  },
  {
    id: "dinesh",
    name: "Dr. Dinesh",
    degree: "MD, Dermatology",
    specialization: "Skin Specialist",
    fees: 500,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=500",
    experience: "7+ Years",
    about: "Dr. Dinesh is a specialist in Dermatology and Cosmetology, offering expert treatments for various skin, hair, and nail conditions. He combines medical expertise with aesthetic sensitivity to help patients achieve healthy, glowing skin."
  }
];
