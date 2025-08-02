// File: my-portfolio-app/src/components/ProjectCard.js
import Link from 'next/link';
import Image from 'next/image';

export default function ProjectCard({ project }) {

  const fallbackImageUrl = 'https://placehold.co/400x250/333333/FFFFFF?text=No+Image';



  return (
    <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300
                    hover:bg-gray-700 hover:scale-105">
      <div
        className="relative w-full h-48 bg-gray-800 transition-colors duration-300 hover:bg-gray-600" 
      >
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="rounded-t-lg"
            onError={(e) => { e.target.srcset = ''; e.target.src = fallbackImageUrl; }}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500 bg-gray-800 transition-colors duration-300 hover:bg-gray-600">
            <Image
                src={fallbackImageUrl}
                alt="No Image Available"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-500 mb-4 line-clamp-3 transition-colors duration-300 hover:text-gray-300">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies && project.technologies.map((tech, index) => (
            <span key={index} className="bg-blue-800 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full transition-colors duration-300 hover:bg-blue-500">
              {tech}
            </span>
          ))}
        </div>
        <Link href={`/projects/${project.id}`} className="text-blue-600 hover:text-blue-300 font-semibold transition-colors duration-300">
          Lihat Detail &rarr;
        </Link>
      </div>
    </div>
  );
}
