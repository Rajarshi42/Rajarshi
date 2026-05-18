import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const education = [
    {
      degree: 'Bachelor of Technology',
      field: 'Mechanical Engineering',
      institution: 'Vaignan Institute of Technology',
      period: '2018 - 2022',
      icon: <FaGraduationCap />,
      color: '#6366f1',
    },
    {
      degree: 'Intermediate',
      field: 'MPC',
      institution: 'Junior College',
      period: '2016 - 2018',
      icon: <FaSchool />,
      color: '#a855f7',
    },
    {
      degree: 'Secondary School Certificate',
      field: 'SSC',
      institution: 'High School',
      period: '2015 - 2016',
      icon: <FaSchool />,
      color: '#ec4899',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="education" className="py-12 sm:py-16 md:py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
              <span className="gradient-text">Education</span>
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-accent to-accentPurple mx-auto mb-3 sm:mb-4"></div>
            <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
              My academic journey and qualifications
            </p>
          </motion.div>

          {/* Education Cards */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass rounded-2xl p-4 sm:p-6 glow-effect"
              >
                <div
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full glass flex items-center justify-center text-2xl sm:text-3xl mb-3 sm:mb-4 mx-auto"
                  style={{ color: edu.color }}
                >
                  {edu.icon}
                </div>

                <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 text-center gradient-text">
                  {edu.degree}
                </h3>
                <p className="text-sm sm:text-base text-gray-300 text-center mb-2">{edu.field}</p>
                <p className="text-sm sm:text-base text-gray-400 text-center mb-2">{edu.institution}</p>
                <p className="text-xs sm:text-sm text-accent text-center font-medium">{edu.period}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
