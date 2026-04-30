'use client';

import { motion } from 'framer-motion';
import { FaUserMd, FaCheckCircle } from 'react-icons/fa';

/**
 * Doctor Introduction Section for Homepage
 */
export default function DoctorIntro() {
  const points = [
    'Board Certified Specialist',
    'Over 15 Years of Clinical Experience',
    'Specialized in Advanced Diagnostics',
    'Compassionate Patient Care Approach'
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex items-center gap-16">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 mb-12 lg:mb-0 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl bg-blue-50 border-8 border-white">
              <div className="h-[450px] flex items-center justify-center text-blue-100">
                <FaUserMd size={300} />
              </div>
            </div>
            {/* Decoration */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-600 rounded-full opacity-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-full opacity-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Meet the Doctor</h4>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Dr. John Doe, M.D.</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Dr. John Doe is a highly respected medical professional dedicated to providing 
              comprehensive healthcare solutions. With a career spanning over 15 years, he has 
              helped thousands of patients achieve better health outcomes through precise 
              diagnostics and compassionate care.
            </p>
            
            <ul className="space-y-4 mb-10">
              {points.map((point, index) => (
                <li key={index} className="flex items-center space-x-3 text-gray-700 font-medium">
                  <FaCheckCircle className="text-blue-600 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg">
              Read Full Biography
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
