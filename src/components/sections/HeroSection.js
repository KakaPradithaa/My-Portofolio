    // src/components/sections/HeroSection.js
    import { Link as ScrollLink } from 'react-scroll';
    import { motion } from 'framer-motion';
    import HoverCardImage from '../HoverCardImage';

    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.3,
        },
      },
    };

    const itemVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: { y: 0, opacity: 1 },
    };

    export default function HeroSection() {
   
      const profilePhotoSrc = '/images/profile-photo.png';  

      return (
        <section id="beranda" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-blue-950 text-white py-20 px-6">
          <motion.div
            className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-center gap-10 md:gap-12 max-w-6xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Bagian Foto Profil dengan Hover Effect */}
            <motion.div variants={itemVariants} className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
              <HoverCardImage
                src={profilePhotoSrc}
                alt="Foto Profil Nama Anda"
                hoverText="Hello!"
                className="rounded-lg border-4 border-yellow-400 shadow-lg"
                priority={true}
              />
            </motion.div>

            {/* Bagian Teks Perkenalan */}
            <motion.div className="text-center md:text-left md:max-w-xl">
              <motion.h1 variants={itemVariants} className="text-4xl md:text-7xl font-extrabold leading-tight mb-4 md:mb-6 drop-shadow-lg text-white">
                Halo, saya <span className="text-yellow-300">Kaka Praditha</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-lg md:text-2xl text-gray-200 mb-6 md:mb-10">
                Seorang pengembang web dengan fokus pada membangun aplikasi modern, responsif, dan performa tinggi.
              </motion.p>
              <motion.div variants={itemVariants}>
                <ScrollLink
                  to="proyek"
                  smooth={true}
                  duration={800}
                  className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-full text-lg md:text-xl transition duration-300 ease-in-out shadow-lg transform hover:scale-105 cursor-pointer"
                >
                  Lihat Proyek Saya
                </ScrollLink>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>
      );
    }
    