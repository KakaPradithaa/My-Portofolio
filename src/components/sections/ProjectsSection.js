// src/components/sections/ProjectsSection.js
import ProjectCard from '../ProjectCard';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const cardContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardItemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function ProjectsSection({ projects }) {
  return (
    <section id="proyek" className="py-20 px-6">
      <motion.div
        className="container mx-auto max-w-6xl bg-gray-800 rounded-lg shadow-xl p-6 md:p-12 mt-8" // p-6 untuk HP
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.h2 variants={sectionVariants} className="text-4xl md:text-5xl font-extrabold text-white mb-8 md:mb-12 text-center"> {/* text-4xl untuk HP */}
          Proyek Saya
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10" // gap-8 untuk HP
          variants={cardContainerVariants}
        >
          {projects.length > 0 ? (
            projects.map((project) => (
              <motion.div key={project.id} variants={cardItemVariants}>
                <ProjectCard project={project} />
              </motion.div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-300 text-lg">
              Belum ada proyek yang ditambahkan. Silakan tambahkan proyek melalui dashboard admin.
            </p>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
