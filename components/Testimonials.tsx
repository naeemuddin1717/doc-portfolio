'use client';

import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

/**
 * Patient Testimonials Section
 */
export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Heart Patient',
      text: 'Dr. Doe is incredible! His attention to detail and calm demeanor made me feel so much better during my treatment.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Parent',
      text: 'The best pediatrician we’ve ever had. He truly cares about the kids and takes time to explain everything to parents.',
      rating: 5
    },
    {
      name: 'Emily Davis',
      role: 'Regular Checkup',
      text: 'A professional through and through. The clinic is modern and the staff is very welcoming. Highly recommend!',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Patient Stories" 
          subtitle="Read what our patients have to say about their experiences with Dr. Doe."
        />
        
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 flex flex-col h-full"
            >
              <FaQuoteLeft className="text-blue-300 text-3xl mb-6 opacity-50" />
              <p className="text-lg italic mb-8 flex-grow leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center space-x-1 text-yellow-400 mb-4">
                {[...Array(t.rating)].map((_, i) => <FaStar key={i} />)}
              </div>
              <div>
                <h4 className="font-bold text-xl">{t.name}</h4>
                <p className="text-blue-200 text-sm">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
