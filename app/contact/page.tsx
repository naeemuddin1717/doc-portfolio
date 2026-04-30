import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

export default function ContactPage() {
  return (
    <section className="bg-[#f5f9ff] py-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="bg-blue-100 text-blue-600 px-5 py-2 rounded-full text-sm font-semibold">
            Contact Us
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-[#0f172a] mt-6">
            Get In Touch
          </h1>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Contact our clinic for appointments, medical consultation, and
            healthcare support.
          </p>
        </div>

        {/* Contact Info */}
        <div className="space-y-8">
          {/* Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-[#0f172a] mb-8">
              Contact Information
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Phone */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <FaPhoneAlt className="text-blue-600 text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-lg text-[#0f172a]">
                    Phone Number
                  </h3>

                  <p className="text-gray-600 mt-1">
                    +92 300 1234567
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <FaEnvelope className="text-blue-600 text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-lg text-[#0f172a]">
                    Email Address
                  </h3>

                  <p className="text-gray-600 mt-1">
                    contact@drhealthcare.com
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <FaMapMarkerAlt className="text-blue-600 text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-lg text-[#0f172a]">
                    Clinic Address
                  </h3>

                  <p className="text-gray-600 mt-1">
                    123 Healthcare Street, Karachi, Pakistan
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <FaClock className="text-blue-600 text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-lg text-[#0f172a]">
                    Working Hours
                  </h3>

                  <p className="text-gray-600 mt-1">
                    Mon - Sat: 9:00 AM - 8:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18..."
              width="100%"
              height="350"
              loading="lazy"
              className="border-0"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}