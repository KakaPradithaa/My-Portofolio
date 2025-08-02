// src/components/sections/SkillsSection.js
import Image from 'next/image';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const skillContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const skillItemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function SkillsSection({ skills }) {
  return (
    <section id="keahlian" className="py-20 px-6">
      <motion.div
        className="container mx-auto max-w-6xl bg-gray-800 rounded-lg shadow-xl p-6 md:p-12 mt-8" // p-6 untuk HP
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.h2 variants={sectionVariants} className="text-4xl md:text-5xl font-extrabold text-white mb-8 md:mb-12 text-center"> {/* text-4xl untuk HP */}
          Keahlian Saya
        </motion.h2>

        <motion.div
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6 md:gap-8 justify-items-center" // grid-cols-3 untuk HP
          variants={skillContainerVariants}
        >
          {skills.length > 0 ? (
            skills.map((skill) => (
              <motion.div key={skill.id} variants={skillItemVariants} className="flex flex-col items-center text-center">
                <div className="relative w-16 h-16 md:w-24 md:h-24 mb-2 md:mb-3 overflow-hidden bg-gray-700 p-2 shadow-lg flex items-center justify-center border border-gray-600 rounded-md"> {/* w-16 h-16 untuk HP */}
                  {skill.logo ? (
                    <Image
                      src={skill.logo}
                      alt={skill.name}
                      fill
                      style={{ objectFit: 'contain' }}
                      sizes="64px"
                      onError={(e) => { e.target.srcset = ''; e.target.src = 'https://placehold.co/100x100/555555/FFFFFF?text=Logo'; }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-xs text-gray-600">No Logo</div>
                  )}
                </div>
                <p className="text-gray-300 text-sm md:text-lg font-medium">{skill.name}</p> {/* text-sm untuk HP */}
              </motion.div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-300 text-lg">Belum ada keahlian yang ditambahkan.</p>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
