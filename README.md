# 🚀 Portfolio Kevin Chachinoy

Portafolio personal desarrollado con React + Vite + Tailwind CSS

## 📋 Stack Tecnológico

- ⚛️ **React 19** - Librería de UI
- ⚡ **Vite** - Build tool ultrarrápido
- 🎨 **Tailwind CSS 3** - Framework CSS utility-first
- 🎭 **Framer Motion** - Animaciones fluidas
- 🎯 **Lucide React** - Iconos modernos
- 📱 **Responsive Design** - 100% adaptable

## 📁 Estructura del Proyecto

```
portfolio/
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   │   ├── Navigation.jsx
│   │   │   └── Footer.jsx
│   │   ├── sections/        # Secciones principales
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Experience.jsx
│   │   │   └── Contact.jsx
│   │   └── ui/              # Componentes reutilizables
│   ├── data/
│   │   └── portfolioData.js # Toda tu información centralizada
│   ├── assets/              # Imágenes y recursos
│   ├── App.jsx              # Componente principal
│   ├── main.jsx             # Entry point
│   └── index.css            # Estilos globales Tailwind
├── public/                  # Archivos estáticos
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Comandos

### Desarrollo
```bash
npm run dev
```
Inicia el servidor de desarrollo en `http://localhost:5173`

### Build
```bash
npm run build
```
Genera la versión optimizada para producción en `/dist`

### Preview
```bash
npm run preview
```
Previsualiza la build de producción localmente

## ✏️ Personalización

Toda tu información personal está centralizada en un solo archivo:

**`src/data/portfolioData.js`**

Edita este archivo para cambiar:
- ✅ Información personal (nombre, email, teléfono, etc.)
- ✅ Skills y tecnologías
- ✅ Proyectos
- ✅ Experiencia laboral
- ✅ Educación
- ✅ Logros y certificaciones

## 🎨 Características

- ✨ Animaciones interactivas con mouse tracking
- 🎯 Navegación suave entre secciones
- 📱 Diseño 100% responsive
- 🌙 Tema oscuro moderno
- 🎨 Gradientes y efectos glassmorphism
- ⚡ Optimizado para performance
- 🔄 Carrusel de proyectos interactivo

## 📦 Dependencias Principales

```json
{
  "react": "^19.2.0",
  "framer-motion": "^12.23.26",
  "lucide-react": "latest",
  "react-icons": "^5.5.0",
  "tailwindcss": "^3.4.17"
}
```

## 🌐 Despliegue

Puedes desplegar este proyecto en:

- **Vercel** (Recomendado)
- **Netlify**
- **GitHub Pages**
- **Railway**

### Despliegue en Vercel

```bash
npm install -g vercel
vercel
```

---

**Desarrollado con ❤️ por Kevin Chachinoy**
