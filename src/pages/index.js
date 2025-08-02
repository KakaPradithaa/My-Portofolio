    // File: my-portfolio-app/src/pages/index.js
    import Head from 'next/head';
    import { Link as ScrollLink } from 'react-scroll';
    import { motion } from 'framer-motion';
    import HeroSection from '../components/sections/HeroSection';
    import AboutSection from '../components/sections/AboutSection';
    import ProjectsSection from '../components/sections/ProjectsSection';
    import SkillsSection from '../components/sections/SkillsSection';
    import ContactSection from '../components/sections/ContactSection';
    import GallerySection from '../components/sections/GallerySection';
    // --- PERBAIKAN DI SINI ---
    import { getProjects, getGalleryImages, getAboutContent, getSkills } from '../lib/api';
    // Pastikan getAboutContent ada di baris di atas
    // -------------------------

    export default function Home({ projects, galleryImages, aboutContent, skills }) {
      return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-blue-950 text-gray-800">
          <Head>
            <title>Kaka Praditha - Portofolio</title>
            <meta name="description" content="Portofolio pribadi Nama Anda, menampilkan proyek-proyek dan keahlian dengan tampilan interaktif." />
            <link rel="icon" href="/favicon.ico" />
          </Head>

          <header className="fixed w-full top-0 z-50 bg-gray-800 shadow-md py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300 ease-in-out">
            <div className="text-2xl font-bold text-blue-400">Kaka Praditha</div>
            <nav>
              <ul className="flex space-x-6">
                <li>
                  <ScrollLink to="beranda" smooth={true} duration={500} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Beranda</ScrollLink>
                </li>
                <li>
                  <ScrollLink to="proyek" smooth={true} duration={500} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Proyek</ScrollLink>
                </li>
                <li>
                  <ScrollLink to="keahlian" smooth={true} duration={500} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Keahlian</ScrollLink>
                </li>
                <li>
                  <ScrollLink to="galeri" smooth={true} duration={500} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Galeri</ScrollLink>
                </li>
                <li>
                  <ScrollLink to="tentang" smooth={true} duration={500} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Tentang</ScrollLink>
                </li>
                <li>
                  <ScrollLink to="kontak" smooth={true} duration={500} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Kontak</ScrollLink>
                </li>
              </ul>
            </nav>
          </header>

          <main className="pt-16">
            <HeroSection />
            <ProjectsSection projects={projects} />
            <SkillsSection skills={skills} />
            <GallerySection images={galleryImages} />
            <AboutSection aboutContent={aboutContent} />
            <ContactSection />
          </main>

          <footer className="bg-gray-950 text-white py-6 text-center">
            <p>&copy; {new Date().getFullYear()} Nama Anda. All rights reserved.</p>
            <div className="flex justify-center space-x-4 mt-2">
              <a href="#" className="hover:text-blue-400">LinkedIn</a>
              <a href="#" className="hover:text-blue-400">GitHub</a>
              <a href="#" className="hover:text-blue-400">Twitter</a>
            </div>
          </footer>
        </div>
      );
    }

    export async function getStaticProps() {
      const [projects, galleryImages, aboutContent, skills] = await Promise.all([
        getProjects(),
        getGalleryImages(),
        getAboutContent(), 
        getSkills(),
      ]);

      return {
        props: {
          projects,
          galleryImages,
          aboutContent,
          skills,
        },
        revalidate: 60,
      };
    }
    