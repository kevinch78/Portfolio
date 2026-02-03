import { useState } from 'react';
import { Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { portfolioData } from '../../data/portfolioData';

const Projects = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    const nextProject = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % portfolioData.projects.length);
    };

    const prevProject = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + portfolioData.projects.length) % portfolioData.projects.length);
    };

    const currentProject = portfolioData.projects[currentIndex];

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
        }),
    };

    return (
        <section id="projects" className="py-20 px-4 bg-slate-900 overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    ref={ref}
                    initial={{ opacity: 0, y: -50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-12 text-center"
                >
                    Proyectos <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">Destacados</span>
                </motion.h2>

                {/* Mobile: Horizontal Scroll Carousel */}
                <div className="md:hidden">
                    <div className="flex gap-6 overflow-x-auto pb-4 px-4 -mx-4 snap-x snap-mandatory scrollbar-hide">
                        {portfolioData.projects.map((project, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={inView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: idx * 0.1 }}
                                className="flex-shrink-0 w-[90vw] max-w-[400px] snap-center"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className="bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl h-full"
                                >
                                    {/* Image */}
                                    <motion.div
                                        className="relative h-48 overflow-hidden group"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                                    </motion.div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-semibold border border-cyan-500/30">
                                                Proyecto {idx + 1} de {portfolioData.projects.length}
                                            </span>
                                            {project.featured && (
                                                <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-semibold border border-purple-500/30">
                                                    ⭐ Destacado
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="text-2xl font-bold text-white mb-3">
                                            {project.title}
                                        </h3>

                                        <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.stack.map((tech, techIdx) => (
                                                <span
                                                    key={techIdx}
                                                    className="px-2 py-1 bg-slate-700/50 text-cyan-400 rounded-full text-xs border border-slate-600"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-3 flex-wrap">
                                            {project.githubBack ? (
                                                <>
                                                    {project.github && (
                                                        <a
                                                            href={project.github}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-cyan-700 to-cyan-600 text-white rounded-lg text-sm hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                                                        >
                                                            <Github className="w-4 h-4" />
                                                            Frontend
                                                        </a>
                                                    )}
                                                    <a
                                                        href={project.githubBack}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-700 to-purple-600 text-white rounded-lg text-sm hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                                                    >
                                                        <Github className="w-4 h-4" />
                                                        Backend
                                                    </a>
                                                </>
                                            ) : (
                                                project.github && (
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 px-3 py-2 bg-slate-700 text-white rounded-lg text-sm hover:bg-slate-600 transition-colors"
                                                    >
                                                        <Github className="w-4 h-4" />
                                                        Código
                                                    </a>
                                                )
                                            )}
                                            {project.demo && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg text-sm hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                    Demo
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Scroll indicators for mobile */}
                    <div className="flex justify-center gap-2 mt-6">
                        {portfolioData.projects.map((_, idx) => (
                            <div
                                key={idx}
                                className="w-2 h-2 rounded-full bg-slate-600"
                            />
                        ))}
                    </div>
                </div>

                {/* Desktop: Carousel with Arrows */}
                <div className="hidden md:block relative">
                    <AnimatePresence initial={false} custom={direction} mode="wait">
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 },
                            }}
                        >
                            {/* Project Card with 3D Tilt Effect */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl"
                            >
                                <div className="grid md:grid-cols-2">
                                    {/* Image */}
                                    <motion.div
                                        className="relative h-80 md:h-80 overflow-hidden group"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <img
                                            src={currentProject.image}
                                            alt={currentProject.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

                                        {/* Overlay on hover */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileHover={{ opacity: 1 }}
                                            className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 backdrop-blur-sm flex items-center justify-center"
                                        >
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                whileHover={{ scale: 1 }}
                                                className="text-white text-lg font-bold"
                                            >
                                                Ver Proyecto
                                            </motion.div>
                                        </motion.div>
                                    </motion.div>

                                    {/* Content */}
                                    <div className="p-8 flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center gap-2 mb-4">
                                                <motion.span
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-semibold border border-cyan-500/30"
                                                >
                                                    Proyecto {currentIndex + 1} de {portfolioData.projects.length}
                                                </motion.span>
                                                {currentProject.featured && (
                                                    <motion.span
                                                        initial={{ scale: 0, rotate: -180 }}
                                                        animate={{ scale: 1, rotate: 0 }}
                                                        transition={{ delay: 0.2 }}
                                                        className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-semibold border border-purple-500/30"
                                                    >
                                                        ⭐ Destacado
                                                    </motion.span>
                                                )}
                                            </div>

                                            <motion.h3
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.1 }}
                                                className="text-3xl font-bold text-white mb-4"
                                            >
                                                {currentProject.title}
                                            </motion.h3>

                                            <motion.p
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.2 }}
                                                className="text-gray-300 mb-6 leading-relaxed"
                                            >
                                                {currentProject.description}
                                            </motion.p>

                                            <div className="flex flex-wrap gap-2 mb-6">
                                                {currentProject.stack.map((tech, idx) => (
                                                    <motion.span
                                                        key={idx}
                                                        initial={{ opacity: 0, scale: 0 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ delay: 0.3 + idx * 0.05 }}
                                                        whileHover={{ scale: 1.1, y: -2 }}
                                                        className="px-3 py-1 bg-slate-700/50 text-cyan-400 rounded-full text-sm border border-slate-600 hover:border-cyan-500/50 transition-all cursor-default"
                                                    >
                                                        {tech}
                                                    </motion.span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex gap-4 flex-wrap">
                                            {/* Si tiene dos repos (frontend y backend) */}
                                            {currentProject.githubBack ? (
                                                <>
                                                    {currentProject.github && (
                                                        <motion.a
                                                            href={currentProject.github}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            whileHover={{ scale: 1.05, y: -2 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-700 to-cyan-600 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                                                        >
                                                            <Github className="w-5 h-5" />
                                                            Frontend
                                                        </motion.a>
                                                    )}
                                                    <motion.a
                                                        href={currentProject.githubBack}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        whileHover={{ scale: 1.05, y: -2 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-700 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                                                    >
                                                        <Github className="w-5 h-5" />
                                                        Backend
                                                    </motion.a>
                                                </>
                                            ) : (
                                                /* Si solo tiene un repo */
                                                currentProject.github && (
                                                    <motion.a
                                                        href={currentProject.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        whileHover={{ scale: 1.05, y: -2 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
                                                    >
                                                        <Github className="w-5 h-5" />
                                                        Código
                                                    </motion.a>
                                                )
                                            )}
                                            {currentProject.demo && (
                                                <motion.a
                                                    href={currentProject.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    whileHover={{ scale: 1.05, y: -2 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                                                >
                                                    <ExternalLink className="w-5 h-5" />
                                                    Demo
                                                </motion.a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Arrows */}
                    <motion.button
                        onClick={prevProject}
                        whileHover={{ scale: 1.1, x: -5 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-slate-800/80 backdrop-blur-sm text-white rounded-full hover:bg-cyan-600 transition-all duration-300 flex items-center justify-center border border-cyan-500/30 z-10"
                    >
                        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                    </motion.button>

                    <motion.button
                        onClick={nextProject}
                        whileHover={{ scale: 1.1, x: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-slate-800/80 backdrop-blur-sm text-white rounded-full hover:bg-cyan-600 transition-all duration-300 flex items-center justify-center border border-cyan-500/30 z-10"
                    >
                        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                    </motion.button>

                    {/* Indicators */}
                    <div className="flex justify-center gap-2 mt-8">
                        {portfolioData.projects.map((_, idx) => (
                            <motion.button
                                key={idx}
                                onClick={() => {
                                    setDirection(idx > currentIndex ? 1 : -1);
                                    setCurrentIndex(idx);
                                }}
                                whileHover={{ scale: 1.2 }}
                                className={`h-3 rounded-full transition-all duration-300 ${idx === currentIndex
                                    ? 'bg-cyan-500 w-8'
                                    : 'bg-slate-600 hover:bg-slate-500 w-3'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
