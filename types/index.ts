// Tipos principales del proyecto
export type Language = 'ES' | 'EN';

export interface LanguageOption {
  code: Language;
  name: string;
}

export interface ServiceOption {
  name: string;
  description: string;
  icon?: string;
}

export interface ProjectOption {
  name: string;
  description: string;
  category?: string;
}

export interface NavigationItem {
  key: string;
  label: string;
  hasDropdown?: boolean;
  options?: ServiceOption[] | ProjectOption[];
}

// Tipos para el contexto de idioma
export interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
}

// Tipo para las claves de traducción
export type TranslationKey = 
  | 'heroTitle' | 'heroDescription' | 'heroButton'
  | 'navHome' | 'navServices' | 'navProjects' | 'navContact' | 'navMenu'
  | 'servicesTitle' | 'servicesDescription' 
  | 'serviceWebDev' | 'serviceWebDevDesc'
  | 'serviceMobile' | 'serviceMobileDesc' 
  | 'serviceSaas' | 'serviceSaasDesc'
  | 'projectsTitle' | 'projectsDescription' 
  | 'projectEcommerce' | 'projectEcommerceDesc'
  | 'projectFintech' | 'projectFintechDesc'
  | 'contactTitle' | 'contactDescription' | 'contactInfo' | 'contactForm'
  | 'contactName' | 'contactEmail' | 'contactMessage' | 'contactSend'
  | 'contactPhone' | 'contactLocation' | 'contactLocationValue'
  | 'languageSpanish' | 'languageEnglish' | 'supportButton';

// Tipos para componentes
export interface HoverState {
  item: string | null;
  isTransitioning: boolean;
}

export interface AnimationConfig {
  duration: number;
  easing: string;
  delay?: number;
}

// Tipos para iconos
export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
  className?: string;
}