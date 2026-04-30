import ServiceCard from "@/components/ServiceCard";
import {
  FaHeartbeat,
  FaUserMd,
  FaBrain,
  FaTooth,
  FaNotesMedical,
  FaStethoscope,
} from "react-icons/fa";

export default function ServicesPage() {
  const services = [
    {
      title: "Cardiology",
      description:
        "Advanced heart care with modern diagnosis and treatment solutions.",
      icon: FaHeartbeat,
    },
    {
      title: "General Checkup",
      description:
        "Routine medical examinations to maintain your overall health.",
      icon: FaUserMd,
    },
    {
      title: "Neurology",
      description:
        "Professional treatment and consultation for neurological disorders.",
      icon: FaBrain,
    },
    {
      title: "Dental Care",
      description:
        "Complete oral healthcare services with advanced dental equipment.",
      icon: FaTooth,
    },
    {
      title: "Medical Tests",
      description:
        "Accurate lab testing and diagnostics for better treatment planning.",
      icon: FaNotesMedical,
    },
    {
      title: "Consultation",
      description:
        "Personalized healthcare consultation with expert medical guidance.",
      icon: FaStethoscope,
    },
  ];

  return (
    <section className="bg-[#f5f9ff] py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="bg-blue-100 text-blue-600 px-5 py-2 rounded-full text-sm font-semibold">
            Our Medical Services
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-[#0f172a] mt-6 leading-tight">
            Healthcare Services <br />
            Designed For You
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-6 text-lg">
            We provide world-class medical services with modern healthcare
            technology and compassionate patient care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-blue-50"
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
                  <Icon className="text-3xl text-blue-600" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-[#0f172a] mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                {/* Button */}
                <button className="mt-6 text-blue-600 font-semibold hover:text-blue-800 transition">
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}