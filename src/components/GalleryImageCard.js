// src/components/GalleryImageCard.js
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function GalleryImageCard({ src, alt, title, className, priority = false }) {
  const fallbackImageUrl = 'https://placehold.co/600x400/333333/FFFFFF?text=Gambar+Tidak+Tersedia';

  return (
    <motion.div
      className={`relative overflow-hidden rounded-lg shadow-lg bg-gray-800 flex flex-col cursor-pointer
                  transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${className}`}
    >
      <div className="relative w-full h-48" style={{ aspectRatio: '16/9' }}> 
        <Image
          src={src || fallbackImageUrl}
          alt={alt || "Gambar"}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          onError={(e) => { e.target.srcset = ''; e.target.src = fallbackImageUrl; }}
        />
      </div>

      {title && (
        <div className="bg-gray-900 text-white text-center py-2 px-3 text-sm md:text-base font-semibold">
          {title}
        </div>
      )}
    </motion.div>
  );
}
