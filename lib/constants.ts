import { ServiceOption, ProjectOption, AnimationConfig } from '@/types';

// Configuración de animaciones
export const ANIMATION_CONFIG: Record<string, AnimationConfig> = {
  navbar: {
    duration: 300,
    easing: 'ease-out'
  },
  dropdown: {
    duration: 300,
    easing: 'ease-out'
  },
  overlay: {
    duration: 300,
    easing: 'ease-in-out'
  },
  transition: {
    duration: 150,
    easing: 'ease-in-out'
  }
};

// Configuración de colores
export const COLORS = {
  primary: '#007DFC',
  background: {
    dark: '#020408',
    navbar: 'rgb(0 0 0 / 0.9)', // negro/90
    dropdown: 'rgb(0 0 0 / 0.95)' // negro/95
  },
  text: {
    primary: '#ffffff',
    secondary: '#d1d5db', // gray-300
    muted: '#9ca3af' // gray-400
  }
} as const;

// Opciones de servicios
export const SERVICES_OPTIONS: ServiceOption[] = [
  {
    name: 'Desarrollo Web',
    description: 'Sitios web modernos y escalables'
  },
  {
    name: 'Apps Móviles',
    description: 'Aplicaciones nativas e híbridas'
  },
  {
    name: 'SaaS',
    description: 'Plataformas como servicio'
  },
  {
    name: 'E-commerce',
    description: 'Tiendas online completas'
  }
];

// Opciones de proyectos
export const PROJECTS_OPTIONS: ProjectOption[] = [
  {
    name: 'Portfolio',
    description: 'Proyectos destacados'
  },
  {
    name: 'Casos de Estudio',
    description: 'Análisis detallados'
  },
  {
    name: 'Testimonios',
    description: 'Opiniones de clientes'
  }
];

// Configuración de responsive breakpoints
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
} as const;

// Z-index hierarchy
export const Z_INDEX = {
  overlay: 90,
  navbar: 99,
  modal: 100,
  tooltip: 110
} as const;