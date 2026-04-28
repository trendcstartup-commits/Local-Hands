
import { useState, useEffect } from 'react';
import { translations, Language, TranslationKeys } from './translations';

export function useTranslation() {
  const [lang, setLang] = useState<Language>(
    (localStorage.getItem('language') as Language) || 'en'
  );

  useEffect(() => {
    const handleStorageChange = () => {
      const currentLang = (localStorage.getItem('language') as Language) || 'en';
      setLang(currentLang);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const t = (key: TranslationKeys): string => {
    return translations[lang][key] || translations['en'][key] || key;
  };

  const changeLanguage = (newLang: Language) => {
    localStorage.setItem('language', newLang);
    setLang(newLang);
    // Dispatch a storage event manually for the same window
    window.dispatchEvent(new Event('storage'));
  };

  return { t, lang, changeLanguage };
}
