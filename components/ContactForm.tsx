'use client';

import { motion } from 'framer-motion';
import { FaPaperPlane } from 'react-icons/fa';

/**
 * Appointment Focused Contact Form
 */
export default function ContactForm() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border border-blue-50"
    >
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Book An Appointment</h3>
      <form className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Full Name</label>
            <input 
              type="text" 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" 
              placeholder="John Doe" 
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Email Address</label>
            <input 
              type="email" 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" 
              placeholder="john@example.com" 
              required
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Phone Number</label>
            <input 
              type="tel" 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" 
              placeholder="+1 (555) 000-0000" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Service Needed</label>
            <select className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none appearance-none">
              <option>General Checkup</option>
              <option>Cardiology Consultation</option>
              <option>Pediatric Care</option>
              <option>Neurology Specialist</option>
              <option>Others</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">Your Message</label>
          <textarea 
            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none min-h-[150px]" 
            placeholder="Tell us about your concern..."
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full flex items-center justify-center space-x-3 bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
        >
          <FaPaperPlane />
          <span>Confirm Appointment</span>
        </button>
      </form>
    </motion.div>
  );
}
