import { useTranslation } from 'react-i18next';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function Settings() {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="max-w-md mx-auto mt-8 px-4">
      <h1 className="text-3xl font-bold mb-8">{t('Settings')}</h1>
      
      <div className="space-y-6">
        {/* Theme Setting */}
        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">{t('Theme')}</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTheme('light')}
              className={`px-4 py-2 rounded transition-colors ${theme === 'light' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'}`}
            >
              {t('LightMode')}
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`px-4 py-2 rounded transition-colors ${theme === 'dark' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'}`}
            >
              {t('DarkMode')}
            </button>
            <button
              onClick={() => setTheme('system')}
              className={`px-4 py-2 rounded transition-colors ${theme === 'system' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'}`}
            >
              {t('System')}
            </button>
          </div>
        </div>

        {/* Language Setting */}
        <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">{t('Language')}</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => i18n.changeLanguage('en')}
              className={`px-4 py-2 rounded transition-colors ${i18n.language === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'}`}
            >
              English
            </button>
            <button
              onClick={() => i18n.changeLanguage('zh')}
              className={`px-4 py-2 rounded transition-colors ${i18n.language === 'zh' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'}`}
            >
              中文
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
