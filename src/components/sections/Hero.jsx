import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Download, Sparkles, Code2, Briefcase, Zap, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { portfolioData } from '../../data/portfolioData';

const Hero = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Estadísticas
    const stats = [
        { icon: Code2, value: "15+", label: "Tecnologías" },
        { icon: Briefcase, value: `${portfolioData.projects.length}`, label: "Proyectos" },
        { icon: Zap, value: "1+", label: "Años Exp." }
    ];

    // Top skills para mostrar
    const topSkills = ["Java", "React", "Spring Boot", "Python", "Docker"];

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Animated Mesh Background */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient Orbs */}
                <motion.div
                    className="absolute w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    animate={{
                        x: [0, 100, 0],
                        y: [0, 50, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        left: `${mousePos.x / 30}px`,
                        top: `${mousePos.y / 30}px`,
                    }}
                />
                <motion.div
                    className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    animate={{
                        x: [0, -100, 0],
                        y: [0, -50, 0],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
                    animate={{
                        scale: [1, 1.5, 1],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />

                {/* Floating Particles */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 0.8, 0.2],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
                {/* Avatar con borde animado */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="mb-8 hidden md:flex justify-center"
                >
                    <div className="relative">
                        <motion.div
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            style={{ padding: '4px' }}
                        />
                        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-slate-900 bg-slate-800">
                            <img
                                src="https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=200&h=200&fit=crop"
                                alt={portfolioData.personal.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Badge de disponibilidad */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-6"
                >
                    <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm">
                        <span className="text-cyan-400 text-sm font-mono flex items-center gap-2">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Sparkles className="w-4 h-4" />
                            </motion.div>
                            Disponible para nuevas oportunidades
                        </span>
                    </div>
                </motion.div>

                {/* Nombre */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight"
                >
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
                        {portfolioData.personal.name}
                    </span>
                </motion.h1>

                {/* Typing Animation */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-2xl md:text-3xl font-light text-cyan-400 mb-6 h-12"
                >
                    <TypeAnimation
                        sequence={[
                            'Desarrollador Full-Stack',
                            2000,
                            'Backend Specialist',
                            2000,
                            'Java Spring Boot Expert',
                            2000,
                            'React Developer',
                            2000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                        className="border-r-2 border-cyan-400 pr-2"
                    />
                </motion.div>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="text-xl text-gray-300 max-w-2xl mx-auto mb-8"
                >
                    {portfolioData.personal.tagline}
                </motion.p>

                {/* Estadísticas */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    className="flex flex-wrap justify-center gap-6 mb-8"
                >
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 1.1, y: -5 }}
                            className="bg-slate-800/50 backdrop-blur-sm px-6 py-3 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all"
                        >
                            <div className="flex items-center gap-3">
                                <stat.icon className="w-5 h-5 text-cyan-400" />
                                <div className="text-left">
                                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                                    <div className="text-xs text-gray-400">{stat.label}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Top Skills Pills */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                    className="flex flex-wrap justify-center gap-3 mb-8"
                >
                    {topSkills.map((skill, idx) => (
                        <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.3 + idx * 0.1 }}
                            whileHover={{ scale: 1.1, y: -2 }}
                            className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-medium backdrop-blur-sm hover:border-cyan-400 transition-all cursor-default"
                        >
                            {skill}
                        </motion.span>
                    ))}
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    className="flex flex-wrap gap-4 justify-center items-center mb-12"
                >
                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold overflow-hidden"
                    >
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500"
                            initial={{ x: '-100%' }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                        />
                        <span className="relative z-10 flex items-center gap-2">
                            Contáctame
                            <motion.span
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                →
                            </motion.span>
                        </span>
                        <motion.div
                            className="absolute inset-0 rounded-lg"
                            animate={{
                                boxShadow: [
                                    '0 0 20px rgba(6, 182, 212, 0.3)',
                                    '0 0 40px rgba(6, 182, 212, 0.6)',
                                    '0 0 20px rgba(6, 182, 212, 0.3)',
                                ],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </motion.a>

                    <motion.a
                        href={portfolioData.personal.cvDriveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white rounded-lg font-semibold border border-white/20 hover:bg-white/20 transition-all flex items-center gap-2"
                    >
                        <Download className="w-5 h-5" />
                        Descargar CV
                    </motion.a>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.7 }}
                    className="flex gap-6 justify-center"
                >
                    {[
                        { icon: Github, href: portfolioData.personal.github },
                        { icon: Linkedin, href: portfolioData.personal.linkedin },
                        { icon: Mail, href: `mailto:${portfolioData.personal.email}` }
                    ].map((social, idx) => (
                        <motion.a
                            key={idx}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.2, y: -5 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-12 h-12 bg-slate-800/50 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-cyan-400 border border-slate-700 hover:border-cyan-500/50 transition-all"
                        >
                            <social.icon className="w-5 h-5" />
                        </motion.a>
                    ))}
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex flex-col items-center gap-2 cursor-pointer"
                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <span className="text-cyan-400 text-sm font-medium">Scroll</span>
                    <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center p-2">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1 h-3 bg-cyan-400 rounded-full"
                        />
                    </div>
                    <ChevronDown className="w-5 h-5 text-cyan-400" />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
