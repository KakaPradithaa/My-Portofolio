// src/components/ImageModal.js
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function ImageModal({ src, alt, isOpen, onClose }) {
  if (!isOpen) {
    return null;
  }

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { delay: 0.1 } },
    exit: { scale: 0.8, opacity: 0 },
  };

  const fallbackImageUrl =
    "https://placehold.co/1200x800/333333/FFFFFF?text=Gambar+Tidak+Tersedia";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className="relative bg-gray-900 rounded-lg shadow-2xl border-4 border-blue-500 overflow-hidden"
            variants={modalVariants}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "90vw", maxHeight: "90vh" }}
          >
            <div
              className="relative w-full h-full min-h-[300px] md:min-h-[500px]"
              style={{ aspectRatio: "4/3" }}
            >
              <Image
                src={src || fallbackImageUrl}
                alt={alt || "Gambar Proyek"}
                fill
                style={{ objectFit: "contain" }}
                sizes="(max-width: 768px) 90vw, 70vw"
                priority={true}
                onError={(e) => {
                  e.target.srcset = "";
                  e.target.src = fallbackImageUrl;
                  console.error("Failed to load image in modal:", src);
                }}
              />
            </div>

            <button
              onClick={onClose}
              className="absolute top-2 right-2 p-2 rounded-full bg-red-600 text-white text-lg font-bold hover:bg-red-700 transition-colors duration-200 z-10"
            >
              &times;
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
