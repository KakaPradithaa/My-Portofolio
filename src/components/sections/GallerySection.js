// src/components/sections/GallerySection.js
import GalleryImageCard from '../GalleryImageCard'; // <--- GANTI IMPORT INI
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const galleryContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const galleryItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

export default function GallerySection({ images }) {
  return (
    <section id="galeri" className="py-20 px-6">
      <motion.div
        className="container mx-auto max-w-6xl bg-gray-800 rounded-lg shadow-xl p-8 md:p-12 mt-8"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.h2 variants={sectionVariants} className="text-4xl md:text-5xl font-extrabold text-white mb-12 text-center">
          Pengalaman Profesional
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={galleryContainerVariants}
        >
          {images.length > 0 ? (
            images.map((image) => (
              <motion.div key={image.id} variants={galleryItemVariants}>
                {/* Menggunakan GalleryImageCard untuk gambar galeri */}
                <GalleryImageCard src={image.src} alt={image.title || image.description} title={image.title || image.description} />
              </motion.div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-300 text-lg">Belum ada gambar di galeri. Silakan tambahkan melalui dashboard admin.</p>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
