// src/components/HoverCardImage.js
import Image from "next/image";
import { motion } from "framer-motion";

export default function HoverCardImage({
  src,
  alt,
  hoverText,
  className,
  priority = false,
}) {
  const fallbackImageUrl =
    "https://placehold.co/400x400/333333/FFFFFF?text=Foto";

  return (
    <motion.div
      className={`relative overflow-hidden rounded-lg shadow-lg bg-gray-700 flex items-center justify-center cursor-pointer ${className}`}
      whileHover="hovered"
      initial="rest"
      variants={{
        rest: {},
        hovered: {},
      }}
      style={{ aspectRatio: "1/1", width: "100%" }}
    >
      <motion.div
        className="absolute inset-0"
        variants={{
          rest: { opacity: 1, filter: "blur(0px) grayscale(0%)" },
          hovered: { opacity: 0, filter: "blur(5px) grayscale(100%)" },
        }}
        transition={{ duration: 0.4 }}
      >
        <Image
          src={src || fallbackImageUrl}
          alt={alt || "Foto"}
          fill
          style={{ objectFit: "cover" }}
          sizes="(max-width: 768px) 100vw, 25vw"
          priority={priority}
          onError={(e) => {
            e.target.srcset = "";
            e.target.src = fallbackImageUrl;
          }}
        />
      </motion.div>
      <motion.div
        className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold bg-black bg-opacity-75"
        variants={{
          rest: { opacity: 0 },
          hovered: { opacity: 1 },
        }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {hoverText || "Hello"}
      </motion.div>
    </motion.div>
  );
}
