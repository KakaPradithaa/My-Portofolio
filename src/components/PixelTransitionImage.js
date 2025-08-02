// src/components/PixelTransitionImage.js
import Image from 'next/image';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const pixelEffectVariants = {
  initial: { filter: 'grayscale(100%) blur(10px)' },
  animate: { filter: 'grayscale(0%) blur(0px)', transition: { duration: 1.2, ease: "easeOut" } },
};

export default function PixelTransitionImage({ src, alt, className, priority = false, title }) {
  const fallbackImageUrl = 'https://placehold.co/600x400/333333/FFFFFF?text=Gambar+Tidak+Tersedia';

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.5 }}
      className={`relative overflow-hidden rounded-lg shadow-lg bg-gray-700 flex flex-col justify-between ${className}`}
      style={{ aspectRatio: '16/9', width: '100%' }}
    >
      <motion.div
        variants={pixelEffectVariants}
        initial="initial"
        animate="animate"
        className="relative flex-grow"
        style={{ aspectRatio: '16/9' }}
      >
        <Image
          src={src || fallbackImageUrl}
          alt={alt || "Gambar"}
          fill
          style={{ objectFit: 'cover' }} 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          onError={(e) => { e.target.srcset = ''; e.target.src = fallbackImageUrl; }}
        />
      </motion.div>
      {title && (
        <div className="bg-gray-900 text-white text-center py-2 px-3 text-sm md:text-base font-semibold">
          {title}
        </div>
      )}
    </motion.div>
  );
}
