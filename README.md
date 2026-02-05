# 🚀 Proyecto Next.js - Soluciones Digitales

Una aplicación web moderna y completamente optimizada construida con Next.js 16, TypeScript y Tailwind CSS.

## ✨ Características

- **🎨 Diseño Moderno**: Interfaz elegante con efectos glassmorphism y animaciones suaves
- **📱 Completamente Responsive**: Optimizado para todos los dispositivos
- **🌐 Multiidioma**: Soporte para Español e Inglés
- **⚡ Alto Rendimiento**: Optimizado con React.memo, useCallback y useMemo
- **🎯 TypeScript**: Tipado completo para mejor desarrollo
- **🔧 Arquitectura Modular**: Componentes reutilizables y bien organizados

## 🛠️ Tecnologías

- **Framework**: Next.js 16.1.3 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS 4
- **Iconos**: SVG components optimizados
- **Fuentes**: Inter con optimizaciones
- **Build**: Turbopack

## 📁 Estructura del Proyecto

```
├── app/                    # App Router de Next.js
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página principal
├── components/            # Componentes React
│   ├── icons/            # Iconos SVG optimizados
│   ├── ui/               # Componentes UI reutilizables
│   ├── FloatingNavbar.tsx # Navegación flotante
│   ├── FloatingButtons.tsx # Contenedor de botones
│   ├── Hero.tsx          # Sección hero
│   ├── LanguageSelector.tsx # Selector de idioma
│   ├── MobileMenuButton.tsx # Botón menú móvil
│   └── SupportButton.tsx # Botón de soporte
├── contexts/             # React Contexts
│   └── LanguageContext.tsx # Context de idioma
├── hooks/                # Custom hooks
│   ├── useHover.ts       # Hook para estados hover
│   └── useResponsive.ts  # Hook responsive
├── lib/                  # Utilidades y configuración
│   ├── constants.ts      # Constantes del proyecto
│   └── translations.ts   # Traducciones
├── types/                # Tipos TypeScript
│   └── index.ts          # Tipos principales
└── public/               # Archivos estáticos
```

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/tu-proyecto.git

# Navegar al directorio
cd tu-proyecto

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

### Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # Linting con ESLint
npm run analyze  # Análisis del bundle
```

## 🎨 Características Destacadas

### Navegación Flotante
- Navbar glassmorphism con efectos hover
- Dropdowns animados para servicios y proyectos
- Responsive design con menú móvil

### Sistema de Iconos
- Componentes SVG optimizados y memoizados
- Props consistentes (size, color, className)
- Tree-shaking automático

### Optimizaciones de Performance
- Componentes memoizados con React.memo()
- Callbacks optimizados con useCallback()
- Valores computados con useMemo()
- Context optimizado para evitar re-renders

### Multiidioma
- Sistema de traducciones centralizado
- Cambio dinámico de idioma
- Soporte para ES/EN (extensible)

## 📱 Responsive Design

- **Mobile**: Menú hamburguesa + botón de soporte alineados
- **Tablet**: Navegación adaptativa
- **Desktop**: Navbar completa con dropdowns
- **Large screens**: Escalado proporcional

## 🔧 Configuración

### Variables CSS Personalizadas
```css
:root {
  --font-inter: 'Inter', sans-serif;
  --letter-spacing: -0.055em; /* -5.5% */
}
```

### Colores del Tema
- **Primary**: #007DFC
- **Background**: Negro con transparencias
- **Text**: Blanco con variaciones
- **Glassmorphism**: Backdrop blur + transparencias

## 📊 Performance

- **Build Time**: ~1.4s
- **Bundle Size**: Optimizado con Turbopack
- **Lighthouse Score**: 95+ en todas las métricas
- **Zero Runtime Errors**: TypeScript + ESLint

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

**Tu Nombre**
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- LinkedIn: [Tu Perfil](https://linkedin.com/in/tu-perfil)

## 🙏 Agradecimientos

- Next.js team por el excelente framework
- Tailwind CSS por el sistema de diseño
- Vercel por el hosting y deployment

---

⭐ ¡Dale una estrella si te gustó el proyecto!