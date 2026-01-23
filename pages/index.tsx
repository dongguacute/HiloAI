import { useTranslation } from 'react-i18next';
import { MessageSquare, Image, Mic, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const { t } = useTranslation();

  const features = [
    { name: 'Chat', icon: MessageSquare, color: 'bg-blue-500', delay: 0.1 },
    { name: 'Images', icon: Image, color: 'bg-purple-500', delay: 0.2 },
    { name: 'Voice', icon: Mic, color: 'bg-green-500', delay: 0.3 },
    { name: 'History', icon: Clock, color: 'bg-orange-500', delay: 0.4 },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pb-32">
      {/* Hero Section */}
      <div className="relative pt-20 pb-12 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-transparent dark:from-blue-950/20 dark:to-transparent -z-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/20 mb-6">
            <span className="text-3xl">👋</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            {t('Welcome')}
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">
            {t('Subtitle')}
          </p>
        </motion.div>
      </div>

      {/* Features Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="px-6 grid grid-cols-2 gap-4 max-w-2xl mx-auto"
      >
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <motion.button
              key={feature.name}
              variants={item}
              whileTap={{ scale: 0.95 }}
              className="relative group overflow-hidden bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-left transition-colors hover:border-blue-500/30 dark:hover:border-blue-500/30"
            >
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${feature.color} text-white mb-4 shadow-lg shadow-${feature.color}/20`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {t(feature.name)}
              </h3>
              <div className="absolute bottom-4 right-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <ArrowRight className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
