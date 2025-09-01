import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AwardIcon, CheckCircleIcon, CalendarIcon, ExternalLinkIcon, ChevronRightIcon, BadgeCheckIcon, BookOpenIcon, TrophyIcon } from 'lucide-react';
const Certifications: React.FC = () => {
  const [activeCert, setActiveCert] = useState<number | null>(null);
  const certifications = [{
    title: 'Doctor Manju Kala',
    issuer: 'Women Health Specialist',
    date: '2025-Present',
    skills: [' DGO - Senior Gynecologist', 'MBBS', ' Obstetrician', 'Women\'s Health'],
    color: 'blue',
  
    description: '   Comprehensive care for all aspects of women\'s reproductive health.',
    achievements: ['Provided prenatal and postnatal care to expectant mothers', 'Performed routine gynecological exams and screenings', 'Managed high-risk pregnancies and complications', 'Educated patients on reproductive health and family planning']
  }, {
    title: 'Doctor Shri Ranjan Kala',
    issuer: 'Surgeon & laparoscopy Specialist ',
    date: '2025-Present',
    skills: [' MS - Senior Surgeon ', 'MBBS', ' Laparoscopy Specialist', 'Critical Care'],
    color: 'yellow',
    
  
    description: ' Dr. Shri Ranjan Kala is a skilled surgeon at Shri Ambe Sewa Sadan Hospital, specializing in laparoscopic procedures. With his expertise in minimally invasive surgery and Expert in minimally invasive surgical techniques and patient care. ',
    achievements: ['Performed over 500 successful laparoscopic surgeries', 'Reduced patient recovery time through minimally invasive techniques', 'Collaborated with multidisciplinary teams for complex surgical cases', 'Provided preoperative and postoperative care to ensure optimal patient outcomes']
  }, {
    title: 'Doctor A.K. Singh',
    issuer: 'Physcian & I.C.U Specialist',
    date: '2025-Present',
    skills: ['MD - Senior Physician', 'MBBS', 'I.C.U Specialist', 'Critical Care'],
    color: 'red',
   
    description: ' Experienced in managing critically ill patients in the Intensive Care Unit (ICU).',
    achievements: [' Managed a diverse range of critical care cases in the ICU', 'Implemented evidence-based protocols to improve patient outcomes', 'Collaborated with multidisciplinary teams for comprehensive patient care', 'Provided education and training to junior staff on critical care practices']
  }, {
    title: 'Doctor M.G. Verma',
    issuer: 'Specialist in Bone & Joint Care ',
    date: '2025-Present',
    skills: ['Bones Specialist', 'Joint Care Specialist', 'MBBS', 'Orthopedic Surgeon'],
    color: 'green',
    
    description: 'Expert in diagnosing and treating musculoskeletal conditions, including fractures, arthritis, and sports injuries.' ,
    achievements: [' Performed over 300 successful orthopedic surgeries', 'Developed personalized treatment plans for patients with musculoskeletal conditions', 'Collaborated with physical therapists for comprehensive rehabilitation', 'Educated patients on injury prevention and bone health']
  }];
  return <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-800 w-full">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-16" initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5
      }}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Meet Our Expert Doctors   
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto"></div>
          
        </motion.div>
        <div className="max-w-6xl mx-auto">
          {/* Certification Timeline */}
      
          {/* Certification Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => <motion.div key={index} className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-md border border-gray-200 dark:border-gray-700" initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} whileHover={{
            y: -5,
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          }}>
                <div className={`h-2 bg-${cert.color}-500`}></div>
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-4">
                    <motion.div className={`p-3 rounded-full bg-${cert.color}-100 dark:bg-${cert.color}-900 flex-shrink-0`} whileHover={{
                  rotate: 360
                }} transition={{
                  duration: 0.5
                }}>
                      <AwardIcon size={24} className={`text-${cert.color}-500`} />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-semibold">{cert.title}</h3>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                        <span className="mr-2">{cert.issuer}</span>
                        <span className="mx-2">•</span>
                        <CalendarIcon size={14} className="mr-1" />
                        <span>{cert.date}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    {cert.skills.map((skill, i) => <div key={i} className="flex items-center">
                        <CheckCircleIcon size={14} className="text-teal-500 mr-2" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {skill}
                        </span>
                      </div>)}
                  </div>
                  {/* Expandable Achievements */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
                    <motion.button onClick={() => setActiveCert(activeCert === index ? null : index)} className="flex items-center justify-between w-full text-sm font-medium text-left" whileHover={{
                  x: 3
                }}>
                      <span className="flex items-center">
                        <BadgeCheckIcon size={16} className={`text-${cert.color}-500 mr-1`} />
                        Key Achievements
                      </span>
                      <ChevronRightIcon size={16} className={`transform transition-transform ${activeCert === index ? 'rotate-90' : ''}`} />
                    </motion.button>
                    <AnimatePresence>
                      {activeCert === index && <motion.div initial={{
                    height: 0,
                    opacity: 0
                  }} animate={{
                    height: 'auto',
                    opacity: 1
                  }} exit={{
                    height: 0,
                    opacity: 0
                  }} transition={{
                    duration: 0.3
                  }} className="overflow-hidden">
                          <ul className="pl-6 mt-3 space-y-2">
                            {cert.achievements.map((achievement, i) => <motion.li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start" initial={{
                        opacity: 0,
                        x: -10
                      }} animate={{
                        opacity: 1,
                        x: 0
                      }} transition={{
                        delay: i * 0.1
                      }}>
                                <span className="w-1 h-1 rounded-full bg-gray-400 dark:bg-gray-600 mt-2 mr-2 flex-shrink-0"></span>
                                {achievement}
                              </motion.li>)}
                          </ul>
                        </motion.div>}
                    </AnimatePresence>
                  </div>
                
                </div>
              </motion.div>)}
          </div>
          {/* Certification Progress */}
          
        </div>
      </div>
    </section>;
};
export default Certifications;