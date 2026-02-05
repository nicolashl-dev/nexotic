'use client';

import { createContext, useContext, useState, ReactNode, useMemo, useCallback } from 'react';
import { Language, LanguageContextType, TranslationKey } from '@/types';
import { translations } from '@/lib/translations';

// Creamos el contexto
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Proveedor del contexto
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ES');

  // Función para obtener traducciones memoizada
  const t = useCallback((key: TranslationKey): string => {
    return translations[language][key] || translations.ES[key];
  }, [language]);

  // Memoizar el valor del contexto para evitar re-renders innecesarios
  const contextValue = useMemo(() => ({
    language,
    setLanguage,
    t
  }), [language, t]);

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

// Hook personalizado para usar el contexto
export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}