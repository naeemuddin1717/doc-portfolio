import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaTwitter, FaLinkedinIn, FaFacebookF } from 'react-icons/fa';

/**
 * Professional Medical Footer
 */
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand and About */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">
              Dr. <span className="text-blue-500">Health</span>Care
            </h3>
            <p className="text-sm leading-relaxed">
              Dedicated to providing exceptional medical care with a focus on compassion, innovation, and patient well-being.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500 transition-colors"><FaFacebookF /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><FaTwitter /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-blue-500 transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-blue-500 transition-colors">About Me</a></li>
              <li><a href="/services" className="hover:text-blue-500 transition-colors">Medical Services</a></li>
              <li><a href="/contact" className="hover:text-blue-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-blue-500" />
                <span>123 Medical Plaza, Health City, HC 45678</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhoneAlt className="text-blue-500" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-blue-500" />
                <span>contact@drhealthcare.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Working Hours</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span>Mon - Fri:</span>
                <span className="text-white">9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span className="text-white">10:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-red-400">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Dr. HealthCare Portfolio. All rights reserved. Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
}
