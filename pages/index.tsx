import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Trash2, Folder, Calendar, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getProjects, createProject, deleteProject } from '../lib/storage';
import { Project } from '../types';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Home() {
  const { t } = useTranslation();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');

  useEffect(() => {
    // Load projects on mount
    const timer = setTimeout(() => {
      setProjects(getProjects());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    const newProject = createProject(newProjectName, newProjectDesc);
    setProjects(getProjects());
    setNewProjectName('');
    setNewProjectDesc('');
    setIsCreateModalOpen(false);
    
    // Optional: Navigate to the new project immediately
    router.push(`/project/${newProject.id}`);
  };

  const handleDeleteProject = (e: React.MouseEvent, id: string) => {
    e.preventDefault(); // Prevent navigation if clicked on delete
    e.stopPropagation();
    if (confirm(t('ConfirmDeleteProject'))) {
      deleteProject(id);
      setProjects(getProjects());
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black pb-40">
      {/* Header */}
      <div className="bg-white/80 dark:bg-black/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Hilo</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">{t('ManageProjects')}</p>
      </div>

      {/* Project List */}
      <div className="p-6 max-w-4xl mx-auto space-y-4">
        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-400">
              <Folder size={40} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{t('NoProjects')}</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto mt-2">{t('CreateFirstProject')}</p>
            </div>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium shadow-lg hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
            >
              {t('CreateProject')}
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <Link href={`/project/${project.id}`} key={project.id}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 group cursor-pointer relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                      <Folder size={24} />
                    </div>
                    <button
                      onClick={(e) => handleDeleteProject(e, project.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 h-10">
                    {project.description || t('NoDescription')}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(project.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                      {project.items.length} {t('Items')}
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Floating Create Button (only if projects exist) */}
      {projects.length > 0 && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCreateModalOpen(true)}
          className="fixed bottom-24 right-8 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors z-30"
        >
          <Plus size={28} />
        </motion.button>
      )}

      {/* Create Project Modal */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCreateModalOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-4 right-4 bottom-auto top-1/4 md:left-auto md:right-auto md:w-96 md:mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl z-50 p-6 border border-gray-100 dark:border-gray-800"
              style={{ margin: 'auto' }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('CreateNewProject')}</h2>
              
              <form onSubmit={handleCreateProject} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('ProjectName')}
                  </label>
                  <input
                    type="text"
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    placeholder={t('EnterProjectName')}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('Description')} <span className="text-gray-400 font-normal">({t('Optional')})</span>
                  </label>
                  <textarea
                    value={newProjectDesc}
                    onChange={(e) => setNewProjectDesc(e.target.value)}
                    placeholder={t('EnterProjectDescription')}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium"
                  >
                    {t('Cancel')}
                  </button>
                  <button
                    type="submit"
                    disabled={!newProjectName.trim()}
                    className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/30"
                  >
                    {t('Create')}
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
