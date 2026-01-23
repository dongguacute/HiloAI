import { Project, Item } from '../types';

const STORAGE_KEY = 'hilo_projects';

export const getProjects = (): Project[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveProjects = (projects: Project[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
};

export const createProject = (name: string, description?: string): Project => {
  const projects = getProjects();
  const newProject: Project = {
    id: Date.now().toString(),
    name,
    description,
    createdAt: Date.now(),
    items: [],
  };
  saveProjects([newProject, ...projects]);
  return newProject;
};

export const getProject = (id: string): Project | undefined => {
  const projects = getProjects();
  return projects.find((p) => p.id === id);
};

export const updateProject = (updatedProject: Project) => {
  const projects = getProjects();
  const index = projects.findIndex((p) => p.id === updatedProject.id);
  if (index !== -1) {
    projects[index] = updatedProject;
    saveProjects(projects);
  }
};

export const deleteProject = (id: string) => {
  const projects = getProjects();
  const filtered = projects.filter((p) => p.id !== id);
  saveProjects(filtered);
};
