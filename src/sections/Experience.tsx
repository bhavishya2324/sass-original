import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCapIcon, YoutubeIcon, CalendarIcon, MapPinIcon } from 'lucide-react';
const About: React.FC = () => {
  return <section id="doctors" className="py-20 bg-gray-50 dark:bg-gray-800 w-full">

      {/* First Doctor */}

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
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Meet Our Doctors</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto"></div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
          <motion.div className="order-2 md:order-1" initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <h3 className="text-3xl font-semibold mb-4">
          Women's Health Specialist: Dr. Manju Kala

            </h3>
              <p className="text-teal-500  text-xl font-medium mb-4">
               MBBS, DGO - Senior Gynecologist & Obstetrician
                </p>
                <p className="text-gray-600 text-xl dark:text-gray-300 mb-6">
   Dr. Manju Kala is a highly qualified women's health specialist at Shri Ambe Sewa Sadan Hospital. With her extensive training and experience, she provides comprehensive care for all aspects of women's reproductive health.
            </p>
          
          </motion.div>
          <motion.div className="order-1 md:order-2 relative" initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg p-1 shadow-xl">
              <div className="bg-white dark:bg-gray-900 rounded-md p-6">
                <div className="relative h-64 w-full mb-6 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center" >
                  <div className="text-6xl font-bold text-gray-300 dark:text-gray-700">
                    <img src="/images/image1.png" alt="" />
                  </div>
                </div>
              
               
               
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-5 -left-5 w-20 h-20 border-t-4 border-l-4 border-blue-600 rounded-tl-lg"></div>
            <div className="absolute -bottom-5 -right-5 w-20 h-20 border-b-4 border-r-4 border-teal-500 rounded-br-lg"></div>
          </motion.div>
        </div>
      </div>









      {/* Second Doctor */}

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
   
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
          <motion.div className="order-2 md:order-1" initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <h3 className="text-3xl font-semibold mb-4">
       Specialist in Bone & Joint Care Dr. M.G. Verma 


            </h3>
              <p className="text-teal-500  text-xl font-medium mb-4">
             Dr. M.G. Verma - Orthopedic Surgeon & Joint Replacement Specialist
                </p>
                <p className="text-gray-600 text-xl dark:text-gray-300 mb-6">
    Dr. M.G. Verma is a renowned orthopedic surgeon at Shri Ambe Sewa Sadan Hospital, specializing in bone and joint care. With his expertise in joint replacement surgeries, he provides advanced treatment options to improve patients' mobility and quality of life. 
            </p>
          
          </motion.div>
          <motion.div className="order-1 md:order-2 relative" initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg p-1 shadow-xl">
              <div className="bg-white dark:bg-gray-900 rounded-md p-6">
                <div className="relative h-64 w-full mb-6 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center" >
                  <div className="text-6xl font-bold text-gray-300 dark:text-gray-700">
                    <img src="/images/image2.png" alt="" />
                  </div>
                </div>
              
               
               
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-5 -left-5 w-20 h-20 border-t-4 border-l-4 border-blue-600 rounded-tl-lg"></div>
            <div className="absolute -bottom-5 -right-5 w-20 h-20 border-b-4 border-r-4 border-teal-500 rounded-br-lg"></div>
          </motion.div>
        </div>
      </div>












      {/* Third Doctor */}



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
   
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
          <motion.div className="order-2 md:order-1" initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <h3 className="text-3xl font-semibold mb-4">
       Surgeon & laparoscopy Specialist Dr. Shri Ranjan Kala

            </h3>
              <p className="text-teal-500  text-xl font-medium mb-4">
                MBBS, MS - Senior Surgeon & Laparoscopy Specialist
                </p>
                <p className="text-gray-600 text-xl dark:text-gray-300 mb-6">
    Dr. Shri Ranjan Kala is a skilled surgeon at Shri Ambe Sewa Sadan Hospital, specializing in laparoscopic procedures. With his expertise in minimally invasive surgery, he offers advanced treatment options for various surgical conditions, ensuring faster recovery and improved patient outcomes.
            </p>
          
          </motion.div>
          <motion.div className="order-1 md:order-2 relative" initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg p-1 shadow-xl">
              <div className="bg-white dark:bg-gray-900 rounded-md p-6">
                <div className="relative h-64 w-full mb-6 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center" >
                  <div className="text-6xl font-bold text-gray-300 dark:text-gray-700">
                    <img src="/images/image3.png" alt="" />
                  </div>
                </div>
              
               
               
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-5 -left-5 w-20 h-20 border-t-4 border-l-4 border-blue-600 rounded-tl-lg"></div>
            <div className="absolute -bottom-5 -right-5 w-20 h-20 border-b-4 border-r-4 border-teal-500 rounded-br-lg"></div>
          </motion.div>
        </div>
      </div>













{/*  Fourth Doctor */ }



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
         
     
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
          <motion.div className="order-2 md:order-1" initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <h3 className="text-3xl font-semibold mb-4">
        Physcian & I.C.U Specialist: Dr. A.k. Singh


            </h3>
              <p className="text-teal-500  text-xl font-medium mb-4">
                MBBS, MD - Senior Physician & I.C.U Specialist
                </p>
                <p className="text-gray-600 text-xl dark:text-gray-300 mb-6">
    Dr. A.K. Singh is an experienced physician at Shri Ambe Sewa Sadan Hospital, specializing in critical care and intensive care unit (I.C.U) management. With his expertise in handling complex medical cases, he provides comprehensive care to patients in need of specialized attention and monitoring.
            </p>
          
          </motion.div>
          <motion.div className="order-1 md:order-2 relative" initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg p-1 shadow-xl">
              <div className="bg-white dark:bg-gray-900 rounded-md p-6">
                <div className="relative h-64 w-full mb-6 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center" >
                  <div className="text-6xl font-bold text-gray-300 dark:text-gray-700">
                    <img src="/images/image4.png" alt="" />
                  </div>
                </div>
              
               
               
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-5 -left-5 w-20 h-20 border-t-4 border-l-4 border-blue-600 rounded-tl-lg"></div>
            <div className="absolute -bottom-5 -right-5 w-20 h-20 border-b-4 border-r-4 border-teal-500 rounded-br-lg"></div>
          </motion.div>
        </div>
      </div>







    </section>;
};
export default About;
