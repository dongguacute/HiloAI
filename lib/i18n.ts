import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Define translations
const resources = {
  en: {
    translation: {
      "Home": "Home",
      "Settings": "Settings",
      "DarkMode": "Dark Mode",
      "LightMode": "Light Mode",
      "Language": "Language",
      "Welcome": "Welcome to HiloAI",
      "Subtitle": "Your personal AI assistant",
      "SelectLanguage": "Select Language",
      "System": "System",
      "Theme": "Theme",
      "Chat": "Chat",
      "Images": "Images",
      "Voice": "Voice",
      "History": "History"
    }
  },
  zh: {
    translation: {
      "Home": "首页",
      "Settings": "设置",
      "DarkMode": "深色模式",
      "LightMode": "浅色模式",
      "Language": "语言",
      "Welcome": "欢迎使用 HiloAI",
      "Subtitle": "您的个人 AI 助手",
      "SelectLanguage": "选择语言",
      "System": "跟随系统",
      "Theme": "主题",
      "Chat": "对话",
      "Images": "图像",
      "Voice": "语音",
      "History": "历史"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
