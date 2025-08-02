// File: my-portfolio-app/src/lib/api.js
import axios from 'axios';

const LARAVEL_API_URL = process.env.NEXT_PUBLIC_LARAVEL_API_URL;
const LARAVEL_BASE_URL = process.env.NEXT_PUBLIC_LARAVEL_BASE_URL;

const api = axios.create({
  baseURL: LARAVEL_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function getProjects() {
  try {
    const response = await api.get('/projects');
    const projects = response.data.map(project => ({
      id: project.id,
      title: project.title,
      shortDescription: project.short_description,
      description: project.description,
      imageUrl: project.image_url ? `${LARAVEL_BASE_URL}${project.image_url}` : null,
      technologies: project.technologies,
      githubUrl: project.github_url,
    }));

    console.log('API Client - getProjects: Fetched projects (ID only):', projects.map(p => p.id));
    return projects;

  } catch (error) {
    console.error('Error fetching projects from Laravel API:', error);
    return [];
  }
}

export async function getProjectById(id) {
  try {
    const response = await api.get(`/projects/${id}`);
    const project = response.data;
    console.log(`API Client - getProjectById: Fetched project for ID ${id}:`, project ? project.id : 'Not found');

    if (!project || !project.id) {
        console.warn(`API Client - getProjectById: Project data or ID missing for ID ${id}`);
        return null;
    }

    return {
      id: project.id,
      title: project.title,
      shortDescription: project.short_description,
      description: project.description,
      imageUrl: project.image_url ? `${LARAVEL_BASE_URL}${project.image_url}` : null,
      technologies: project.technologies,
      githubUrl: project.github_url,
    };
  } catch (error) {
    console.error(`Error fetching project with ID ${id} from Laravel API:`, error);
    return null;
  }
}

export async function getGalleryImages() {
    try {
        const response = await api.get('/gallery-images');
        const images = response.data.map(image => ({
            id: image.id,
            title: image.title,
            description: image.description,
            src: image.image_path ? `${LARAVEL_BASE_URL}${image.image_path}` : null,
            order: image.order,
        })).filter(image => image.src);

        console.log('API Client - getGalleryImages: Fetched gallery images:', images.map(img => img.id));
        return images;
    } catch (error) {
        console.error('Error fetching gallery images from Laravel API:', error);
        return [];
    }
}

// Fungsi untuk mengambil konten "Tentang Saya"
export async function getAboutContent() {
    try {
        // Asumsikan ID konten about adalah 1
        const response = await api.get('/about-content');
        const content = response.data;
        console.log('API Client - getAboutContent: Fetched about content:', content ? content.heading : 'Not found');
        return content;
    } catch (error) {
        console.error('Error fetching about content from Laravel API:', error);
        return null;
    }
}

export async function getSkills() {
    try {
        const response = await api.get('/skills');
        const skills = response.data.map(skill => ({
            id: skill.id,
            name: skill.name,
            logo: skill.logo_path ? `${LARAVEL_BASE_URL}${skill.logo_path}` : null,
            order: skill.order,
        })).filter(skill => skill.name && skill.logo);
        console.log('API Client - getSkills: Fetched skills:', skills.map(s => s.name));
        return skills;
    } catch (error) {
        console.error('Error fetching skills from Laravel API:', error);
        return [];
    }
}
