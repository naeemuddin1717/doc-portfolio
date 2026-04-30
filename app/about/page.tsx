'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import { FaGraduationCap, FaBriefcase, FaStethoscope, FaUserMd } from 'react-icons/fa';

/**
 * About Page - Doctor's Biography and Credentials
 */
export default function AboutPage() {
  const qualifications = [
    { year: '2005 - 2010', degree: 'M.D. in General Medicine', institution: 'Harvard Medical School' },
    { year: '2010 - 2013', degree: 'Residency in Internal Medicine', institution: 'Johns Hopkins Hospital' },
    { year: '2013 - 2015', degree: 'Fellowship in Cardiology', institution: 'Mayo Clinic' },
  ];

  const experience = [
    { period: '2015 - 2018', role: 'Senior Consultant', hospital: 'City Medical Center' },
    { period: '2018 - Present', role: 'Chief of Cardiology', hospital: 'St. Mary’s Specialty Hospital' },
  ];

  const skills = [
    'Advanced Echocardiography',
    'Interventional Cardiology',
    'Preventive Health Screening',
    'Patient Counseling',
    'Clinical Research',
    'Critical Care Medicine'
  ];

  return (
    <main className="min-h-screen pt-20 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Biography Section */}
        <div className="flex flex-col lg:flex-row gap-16 items-start mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:w-1/3 sticky top-24"
          >
            <div className="bg-blue-600 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] flex items-center justify-center text-white">
              <FaUserMd size={200} />
            </div>
            <div className="mt-8 space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">Dr. John Doe</h3>
              <p className="text-blue-600 font-semibold italic text-lg">M.D., F.A.C.C. (Cardiology)</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:w-2/3"
          >
            <SectionHeading title="Doctor's Biography" centered={false} />
            <div className="prose prose-blue lg:prose-xl text-gray-600 space-y-6">
              <p>
                Dr. John Doe is a board-certified cardiologist with over 15 years of experience in providing 
                exceptional patient care. He is widely recognized for his expertise in advanced 
                diagnostic techniques and his holistic approach to cardiovascular health.
              </p>
              <p>
                After graduating with honors from Harvard Medical School, Dr. Doe completed his 
                rigorous residency at Johns Hopkins and further specialized with a fellowship at the 
                Mayo Clinic. His passion for medical excellence is matched only by his dedication 
                to his patients' long-term well-being.
              </p>
              <p>
                Throughout his career, Dr. Doe has been an advocate for preventive medicine, 
                believing that education and early detection are the keys to a healthy life. He 
                regularly participates in international medical conferences and contributes to 
                clinical research in the field of interventional cardiology.
              </p>
            </div>

            {/* Qualifications & Experience Grid */}
            <div className="grid md:grid-cols-2 gap-12 mt-16">
              {/* Qualifications */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3 text-blue-600">
                  <FaGraduationCap size={28} />
                  <h3 className="text-2xl font-bold text-gray-900">Qualifications</h3>
                </div>
                <div className="space-y-6">
                  {qualifications.map((q, i) => (
                    <div key={i} className="relative pl-8 border-l-2 border-blue-100">
                      <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white" />
                      <p className="text-sm font-bold text-blue-600 mb-1">{q.year}</p>
                      <h4 className="text-lg font-bold text-gray-900">{q.degree}</h4>
                      <p className="text-gray-600">{q.institution}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3 text-blue-600">
                  <FaBriefcase size={28} />
                  <h3 className="text-2xl font-bold text-gray-900">Experience</h3>
                </div>
                <div className="space-y-6">
                  {experience.map((e, i) => (
                    <div key={i} className="relative pl-8 border-l-2 border-blue-100">
                      <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white" />
                      <p className="text-sm font-bold text-blue-600 mb-1">{e.period}</p>
                      <h4 className="text-lg font-bold text-gray-900">{e.role}</h4>
                      <p className="text-gray-600">{e.hospital}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div className="mt-16 p-8 bg-blue-50 rounded-2xl">
              <div className="flex items-center space-x-3 text-blue-600 mb-8">
                <FaStethoscope size={28} />
                <h3 className="text-2xl font-bold text-gray-900">Medical Skills</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {skills.map((skill, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-blue-100 font-semibold text-gray-700 text-center">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
