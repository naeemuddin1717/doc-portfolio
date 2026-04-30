'use client';

import ServiceCard from './ServiceCard';
import SectionHeading from './SectionHeading';
import { FaHeartbeat, FaMicroscope, FaBaby, FaBrain, FaXRay, FaDna } from 'react-icons/fa';

/**
 * Preview of Medical Services on Homepage
 */
export default function ServicesPreview() {
  const services = [
    { 
      title: 'Cardiology', 
      description: 'Comprehensive heart care including diagnostics, treatment, and preventive strategies.',
      icon: <FaHeartbeat size={28} />,
      delay: 0.1
    },
    { 
      title: 'Pediatrics', 
      description: 'Specialized medical care for infants, children, and adolescents in a friendly environment.',
      icon: <FaBaby size={28} />,
      delay: 0.2
    },
    { 
      title: 'Neurology', 
      description: 'Expert diagnosis and treatment of disorders affecting the brain and nervous system.',
      icon: <FaBrain size={28} />,
      delay: 0.3
    },
    { 
      title: 'Diagnostics', 
      description: 'Advanced laboratory and imaging services for accurate and timely diagnosis.',
      icon: <FaMicroscope size={28} />,
      delay: 0.4
    },
    { 
      title: 'Radiology', 
      description: 'Cutting-edge imaging technologies including X-rays, MRI, and CT scans.',
      icon: <FaXRay size={28} />,
      delay: 0.5
    },
    { 
      title: 'Genetics', 
      description: 'Personalized medical insights through advanced genetic testing and counseling.',
      icon: <FaDna size={28} />,
      delay: 0.6
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Our Medical Services" 
          subtitle="We provide a wide range of specialized medical services to ensure the best health outcomes for our patients."
        />
        <div className="grid gap-8 mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard 
              key={i} 
              title={s.title} 
              description={s.description} 
              icon={s.icon}
              delay={s.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
