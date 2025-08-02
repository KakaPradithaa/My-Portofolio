// src/components/sections/AboutSection.js
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const textVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.2 } },
};

export default function AboutSection({ aboutContent }) {
  const defaultContent = {
    heading: 'Tentang Saya',
    content: '<p>Halo! Nama saya [Nama Anda]. Saya adalah seorang pengembang web yang bersemangat dengan fokus pada pembuatan aplikasi web yang modern, responsif, dan efisien.</p><p>Perjalanan saya di dunia pengembangan dimulai sejak [tahun/pengalaman singkat]. Saya selalu tertarik pada bagaimana teknologi dapat memecahkan masalah dan menciptakan pengalaman yang luar biasa bagi pengguna. Saya terus belajar dan mengikuti perkembangan teknologi terbaru untuk memastikan saya selalu memberikan yang terbaik.</p><p>Saya percaya pada kolaborasi tim yang kuat dan selalu mencari tantangan baru untuk mengembangkan diri. Jika Anda tertarik untuk berkolaborasi atau memiliki pertanyaan, jangan ragu untuk menghubungi saya!</p>',
    profile_photo_url: null,
  };

  const contentToDisplay = aboutContent || defaultContent;

  return (
    <section id="tentang" className="py-20 px-6">
      <motion.div
        className="container mx-auto max-w-4xl bg-gray-800 rounded-lg shadow-xl p-6 md:p-12 mt-8" // p-6 untuk HP
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <motion.h2 variants={sectionVariants} className="text-4xl md:text-5xl font-extrabold text-white mb-6 md:mb-8 text-center"> {/* text-4xl untuk HP */}
          {contentToDisplay.heading}
        </motion.h2>
        
        <motion.div variants={textVariants} className="prose max-w-none text-gray-300 leading-relaxed mb-8">
          <div dangerouslySetInnerHTML={{ __html: contentToDisplay.content }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
