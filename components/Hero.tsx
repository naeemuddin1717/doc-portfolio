'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaUserMd, FaCalendarCheck } from 'react-icons/fa';

/**
 * Animated Medical Hero Section
 */
export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-blue-50 via-white to-blue-50 overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold tracking-wide">
              <FaUserMd className="text-lg" />
              <span>Compassionate Care, Expert Solutions</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Providing Better <br />
              <span className="text-blue-600">Healthcare</span> For A <br />
              Brighter Future
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              Dr. John Doe provides world-class medical services with a personalized touch. 
              Trust your health with over 15 years of clinical excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/contact"
                className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                <FaCalendarCheck />
                <span>Book Appointment</span>
              </Link>
              <Link
                href="/services"
                className="flex items-center justify-center space-x-2 bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-blue-50 transition-all shadow-md"
              >
                <span>View Services</span>
              </Link>
            </div>
          </motion.div>

          {/* Visual Element (Placeholder for Doctor Image) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 bg-white p-4 rounded-3xl shadow-2xl border border-blue-50">
              <div className="w-full h-[500px] bg-blue-50 rounded-2xl flex items-center justify-center overflow-hidden">
                {/* Simulated Image / SVG Illustration */}
                <div className="text-blue-200 flex flex-col items-center">
                  <FaUserMd size={200} />
                  <p className="mt-4 text-blue-400 font-medium">Dr. John Doe, M.D.</p>
                </div>
              </div>
              
              {/* Stats Card */}
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-blue-50 flex items-center space-x-4"
              >
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <FaCalendarCheck size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Experience</p>
                  <p className="text-xl font-bold text-gray-900">15+ Years</p>
                </div>
              </motion.div>

              {/* Patient Card */}
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-blue-50"
              >
                <p className="text-blue-600 font-bold text-lg">5000+</p>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Happy Patients</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
