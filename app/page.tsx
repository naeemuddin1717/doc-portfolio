import Hero from "@/components/Hero";
import DoctorIntro from "@/components/DoctorIntro";
import ServicesPreview from "@/components/ServicesPreview";
import Testimonials from "@/components/Testimonials";

/**
 * Doctor Portfolio Home Page
 */
export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Animation */}
      <Hero />

      {/* Doctor Introduction Section */}
      <DoctorIntro />

      {/* Services Preview Grid */}
      <ServicesPreview />

      {/* Patient Testimonials Section */}
      <Testimonials />

      {/* Call to Action Section */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Prioritize Your Health?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Schedule your appointment today and take the first step towards a healthier lifestyle with Dr. John Doe.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:-translate-y-1"
          >
            Book Your Consultation Now
          </a>
        </div>
      </section>
    </main>
  );
}
