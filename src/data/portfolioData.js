// ============================================
// DATA - AQUÍ EDITAS TODA TU INFORMACIÓN
// ============================================
export const portfolioData = {
    personal: {
        name: "Kevin Chachinoy",
        title: "Desarrollador Full-Stack",
        subtitle: "Backend Specialist (Java Spring Boot)",
        tagline: "Ingeniero de Software que combina código y creatividad",
        email: "chachinoykevin@gmail.com",
        phone: "+57 323 508 7561",
        location: "Pasto, Nariño, Colombia",
        github: "https://github.com/kevinchachinoy",
        linkedin: "https://linkedin.com/in/kevinchachinoy",
        cvDriveLink: "https://drive.google.com/your-cv-link",
        bio: "Soy un futuro ingeniero que combina mi amor por el levantamiento de pesas y la música para crear un estilo de vida equilibrado y emocionante. La programación me apasiona, pero lo que realmente me motiva es superarme cada día, ya sea escribiendo código o levantando pesas."
    },

    skills: {
        backend: ["Java", "Spring Boot", "Python", "Django", "Node.js"],
        frontend: ["React", "Flutter", "Three.js", "Tailwind CSS"],
        databases: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"],
        tools: ["Docker", "Git", "Azure", "Swagger", "Postman"],
        ai: ["Google Gemini", "Replicate API", "Prompt Engineering"]
    },

    projects: [
        {
            id: 1,
            title: "Vitrina Virtual",
            description: "Plataforma E-commerce con IA Multi-Modelo. API REST completa con autenticación JWT, integración de Gemini Vision para análisis automático de productos y motor de recomendaciones inteligente.",
            stack: ["Java", "Spring Boot", "MySQL", "React", "Gemini AI", "JWT"],
            github: "https://github.com/kevinchachinoy/vitrina-virtual",
            demo: "",
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop",
            featured: true
        },
        {
            id: 2,
            title: "GhostFood",
            description: "Marketplace Móvil con arquitectura BaaS completa usando Supabase. App Flutter con state management (GetX), autenticación completa y sistema de pedidos end-to-end.",
            stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "GetX"],
            github: "https://github.com/kevinchachinoy/ghostfood",
            demo: "",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=500&fit=crop",
            featured: true
        },
        {
            id: 3,
            title: "Plataforma Multijugador 3D",
            description: "Servidor Node.js con WebSockets para sincronización en tiempo real. Cliente 3D con React/Three.js y motor de física (cannon-es).",
            stack: ["Node.js", "Socket.io", "MongoDB", "React", "Three.js", "Docker"],
            github: "https://github.com/kevinchachinoy/multiplayer-3d",
            demo: "",
            image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=500&fit=crop",
            featured: true
        },
        {
            id: 4,
            title: "MedFinder",
            description: "Ganador Hackathon Potencia Summit Nariño 2024. MVP de trazabilidad de medicamentos con Blockchain para garantizar autenticidad.",
            stack: ["Django", "MySQL", "React", "Blockchain"],
            github: "https://github.com/kevinchachinoy/medfinder",
            demo: "",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
            featured: true
        }
    ],

    experience: [
        {
            id: 1,
            role: "Desarrollador Backend",
            company: "Sypime",
            location: "Pasto, Colombia",
            period: "Agosto - Diciembre 2024",
            description: "Implementé patrones de diseño (Factory, Strategy) optimizando generación de reportes empresariales, reduciendo código duplicado ~40%. Desarrollé módulos backend con Django aplicando Clean Architecture.",
            technologies: ["Python", "Django", "PostgreSQL", "Git", "REST APIs"]
        }
    ],

    education: [
        {
            degree: "Ingeniería en Software",
            institution: "Universidad Cooperativa de Colombia",
            location: "Pasto, Colombia",
            period: "2022 - Enero 2026",
            description: "Próximo a graduarse con especialización en desarrollo backend y arquitecturas escalables."
        }
    ],

    achievements: [
        {
            title: "Ganador Hackathon Potencia Summit Nariño 2024",
            description: "Primer lugar con MedFinder, solución blockchain para trazabilidad de medicamentos"
        },
        {
            title: "Google Prompting Essentials Certificate",
            date: "Julio 2025"
        }
    ]
};
