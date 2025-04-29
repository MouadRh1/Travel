import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      welcome: 'Welcome',
      // Add more English translations here
    },
  },
  fr: {
    translation: {
      welcome: 'Bienvenue',
      // Add more French translations here
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en', // Set default language to English
  fallbackLng: 'en', // Fallback language if translation is missing
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;