import { useTranslation } from 'react-i18next';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun, Monitor, Palette, Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function SettingsScreen() {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [langMode, setLangMode] = useState<'system' | 'en' | 'zh'>('system');

  useEffect(() => {
    // Defer state update to avoid cascading renders and handle hydration
    queueMicrotask(() => {
      // Initialize langMode from localStorage
      const savedLang = localStorage.getItem('i18nextLng');
      if (savedLang && (savedLang === 'en' || savedLang === 'zh')) {
        setLangMode(savedLang);
      } else {
        setLangMode('system');
      }
      setMounted(true);
    });
  }, []);

  const handleLanguageChange = (value: string) => {
    if (value === 'system') {
      localStorage.removeItem('i18nextLng');
      const sysLang = navigator.language.startsWith('zh') ? 'zh' : 'en';
      i18n.changeLanguage(sysLang);
      setLangMode('system');
    } else {
      localStorage.setItem('i18nextLng', value);
      i18n.changeLanguage(value);
      setLangMode(value as 'en' | 'zh');
    }
  };

  if (!mounted) return null;

  const themeOptions = [
    { value: 'light', icon: Sun, label: 'LightMode' },
    { value: 'dark', icon: Moon, label: 'DarkMode' },
    { value: 'system', icon: Monitor, label: 'System' },
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'zh', label: '中文' },
    { value: 'system', label: 'System' },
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
    <div className="min-h-[100dvh] bg-gray-50/50 dark:bg-black/50 p-6 pb-24">
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-2xl mx-auto space-y-8"
      >
        <motion.h1 
          variants={item}
          className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white"
        >
          {t('Settings')}
        </motion.h1>
        
        {/* Appearance Section */}
        <motion.div variants={item} className="space-y-4">
          <div className="flex items-center gap-2 px-1 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <Palette className="w-4 h-4" />
            {t('Theme')}
          </div>
          
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="grid grid-cols-3 p-1 gap-1 bg-gray-100/50 dark:bg-gray-800/50 m-4 rounded-xl">
              {themeOptions.map((option) => {
                const Icon = option.icon;
                const isActive = theme === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => setTheme(option.value)}
                    className={clsx(
                      "relative flex flex-col items-center justify-center py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200",
                      isActive 
                        ? "text-blue-600 dark:text-blue-400 shadow-sm" 
                        : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="theme-indicator"
                        className="absolute inset-0 bg-white dark:bg-gray-700 rounded-lg shadow-sm"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10 flex flex-col items-center gap-2">
                      <Icon className="w-5 h-5" />
                      <span className="text-xs">{t(option.label)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Language Section */}
        <motion.div variants={item} className="space-y-4">
          <div className="flex items-center gap-2 px-1 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <Languages className="w-4 h-4" />
            {t('Language')}
          </div>
          
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="grid grid-cols-3 p-1 gap-1 bg-gray-100/50 dark:bg-gray-800/50 m-4 rounded-xl">
              {languageOptions.map((option) => {
                const isActive = langMode === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => handleLanguageChange(option.value)}
                    className={clsx(
                      "relative flex flex-col items-center justify-center py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200",
                      isActive 
                        ? "text-blue-600 dark:text-blue-400 shadow-sm" 
                        : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="language-indicator"
                        className="absolute inset-0 bg-white dark:bg-gray-700 rounded-lg shadow-sm"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10 flex flex-col items-center gap-2">
                      <span className="text-sm">{option.label === 'System' ? t('System') : option.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
