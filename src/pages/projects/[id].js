// File: my-portfolio-app/src/pages/projects/[id].js
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { getProjects, getProjectById } from '../../lib/api';
import { Link as ScrollLink } from 'react-scroll';
import { useState } from 'react';
import ImageModal from '../../components/ImageModal';

export default function ProjectDetail({ project }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImageSrc, setModalImageSrc] = useState('');

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <p className="text-xl text-gray-400">Proyek tidak ditemukan.</p>
      </div>
    );
  }

  const fallbackImageUrl = 'https://placehold.co/800x500/333333/FFFFFF?text=Gambar+Tidak+Tersedia';

  const openModal = (src) => {
    console.log('Opening modal with src:', src);
    setModalImageSrc(src);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    console.log('Closing modal');
    setIsModalOpen(false);
    setModalImageSrc('');
  };

  const handleScrollLinkClick = (toId) => {
    if (window.location.pathname === '/') {
      const element = document.getElementById(toId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = `/#${toId}`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-blue-950 text-gray-300">
      <Head>
        <title>{project.title} - Portofolio Kaka</title>
        <meta name="description" content={project.shortDescription} />
      </Head>

      <header className="fixed w-full top-0 z-50 bg-gray-800 shadow-md py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300 ease-in-out">
        <div className="text-2xl font-bold text-blue-400">Kaka Praditha</div>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <a onClick={() => handleScrollLinkClick('beranda')} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Beranda</a>
            </li>
            <li>
              <a onClick={() => handleScrollLinkClick('proyek')} className="text-blue-400 font-medium cursor-pointer">Proyek</a>
            </li>
            <li>
              <a onClick={() => handleScrollLinkClick('keahlian')} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Keahlian</a> {/* <--- TAMBAHKAN INI */}
            </li>
            <li>
              <a onClick={() => handleScrollLinkClick('galeri')} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Pengalaman</a>
            </li>
            <li>
              <a onClick={() => handleScrollLinkClick('tentang')} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Tentang</a>
            </li>
            <li>
              <a onClick={() => handleScrollLinkClick('kontak')} className="text-gray-300 hover:text-blue-400 font-medium cursor-pointer">Kontak</a>
            </li>
          </ul>
        </nav>
      </header>

      <main className="pt-16">
        <div className="container mx-auto max-w-6xl bg-gray-800 rounded-lg shadow-xl p-8 md:p-12 mt-8">
          <div className="mb-8">
            {project.imageUrl ? (
              <div
                className="relative w-full h-80 md:h-96 mb-6 cursor-pointer"
                onClick={() => openModal(project.imageUrl)}
              >
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="rounded-lg shadow-md"
                  onError={(e) => { e.target.srcset = ''; e.target.src = fallbackImageUrl; console.error('Failed to load project image:', project.imageUrl); }}
                />
              </div>
            ) : (
              <div className="relative w-full h-80 md:h-96 mb-6 flex items-center justify-center bg-gray-700 rounded-lg shadow-md">
                <Image
                    src={fallbackImageUrl}
                    alt="Gambar Tidak Tersedia"
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            )}

            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">{project.title}</h1>
            <p className="text-xl text-gray-400 mb-6">{project.shortDescription}</p>

            <div className="flex flex-wrap gap-3 mb-6">
              {project.technologies && project.technologies.map((tech, index) => (
                <span key={index} className="bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="prose max-w-none text-gray-300 leading-relaxed mb-8">
            <p>{project.description}</p>
          </div>

          <div className="flex flex-wrap gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.47.087.68-.217.68-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.953 0-1.096.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.099 2.65.64.7 1.028 1.592 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.209.576.685.479C21.133 20.207 24 16.45 24 12.017 24 6.484 19.522 2 14 2h-2z" clipRule="evenodd" /></svg>
                GitHub Repo
              </a>
            )}
          </div>
          <div className="mt-8 text-center">
            <a onClick={() => handleScrollLinkClick('proyek')} className="text-blue-400 hover:text-blue-300 font-semibold transition duration-300 cursor-pointer">
              &larr; Kembali ke Semua Proyek
            </a>
          </div>
        </div>
      </main>

      <footer className="bg-gray-950 text-white py-6 text-center mt-12">
        <p>&copy; {new Date().getFullYear()} Kaka Praditha. All rights reserved.</p>
      </footer>

      <ImageModal
        src={modalImageSrc}
        alt={project.title}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
}

export async function getStaticPaths() {
  console.log('--- getStaticPaths: Fetching projects ---');
  const projects = await getProjects();
  console.log('--- getStaticPaths: Fetched projects ---', projects);

  const paths = projects.map((project) => {
    if (!project || !project.id) {
      console.warn('Project data or ID missing:', project);
      return null;
    }
    return {
      params: { id: String(project.id) },
    };
  }).filter(Boolean);

  console.log('--- getStaticPaths: Generated paths ---', paths);

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  console.log('--- getStaticProps: Fetching project for ID ---', params.id);
  const project = await getProjectById(params.id);

  console.log('--- getStaticProps: Fetched project ---', project);

  if (!project) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      project,
    },
    revalidate: 60,
  };
}


