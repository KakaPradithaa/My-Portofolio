// src/components/ImageDisplay.js
import Image from 'next/image';
import { motion } from 'framer-motion';

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ImageDisplay({ src, alt, width, height, className, priority = false }) {
  const fallbackImageUrl = 'https://placehold.co/600x400/333333/FFFFFF?text=Gambar+Tidak+Tersedia';

  return (
    <motion.div
      variants={imageVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.5 }} 
      className={`relative overflow-hidden rounded-lg shadow-lg ${className}`}
      style={{ width: width || '100%', height: height || 'auto', aspectRatio: width && height ? `${width}/${height}` : '16/9' }}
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
  );
}
