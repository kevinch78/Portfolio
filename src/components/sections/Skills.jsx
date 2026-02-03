import { Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
    SiSpringboot, SiPython, SiDjango, SiNodedotjs,
    SiReact, SiFlutter, SiTailwindcss,
    SiPostgresql, SiMysql, SiMongodb, SiSupabase,
    SiDocker, SiGit, SiSwagger
} from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa';
import { TbBrandThreejs } from 'react-icons/tb';
import { portfolioData } from '../../data/portfolioData';

const Skills = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    // Mapeo de iconos
    const iconMap = {
        'Java': FaJava,
        'Spring Boot': SiSpringboot,
        'Python': SiPython,
        'Django': SiDjango,
        'Node.js': SiNodedotjs,
        'React': SiReact,
        'Flutter': SiFlutter,
        'Three.js': TbBrandThreejs,
        'Tailwind CSS': SiTailwindcss,
        'PostgreSQL': SiPostgresql,
        'MySQL': SiMysql,
        'MongoDB': SiMongodb,
        'Supabase': SiSupabase,
        'Docker': SiDocker,
        'Git': SiGit,
        'Azure': FaAws, // Usando AWS icon como alternativa
        'Swagger': SiSwagger,
        'Postman': Code2, // Usando Code2 como alternativa
    };

    const skillCategories = [
        {
            title: "Backend",
            skills: portfolioData.skills.backend,
            gradient: "from-cyan-500 to-blue-500",
            borderColor: "border-cyan-500/20 hover:border-cyan-500/40"
        },
        {
            title: "Frontend",
            skills: portfolioData.skills.frontend,
            gradient: "from-purple-500 to-pink-500",
            borderColor: "border-purple-500/20 hover:border-purple-500/40"
        },
        {
            title: "Bases de Datos",
            skills: portfolioData.skills.databases,
            gradient: "from-blue-500 to-cyan-500",
            borderColor: "border-blue-500/20 hover:border-blue-500/40"
        },
        {
            title: "DevOps & Tools",
            skills: portfolioData.skills.tools,
            gradient: "from-green-500 to-emerald-500",
            borderColor: "border-green-500/20 hover:border-green-500/40"
        },
        {
            title: "IA & ML",
            skills: portfolioData.skills.ai,
            gradient: "from-pink-500 to-rose-500",
            borderColor: "border-pink-500/20 hover:border-pink-500/40"
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="py-20 px-4 bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    ref={ref}
                    initial={{ opacity: 0, y: -50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-4 text-center"
                >
                    Stack <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">Técnico</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 text-center mb-12 max-w-2xl mx-auto"
                >
                    Tecnologías y herramientas con las que trabajo día a día
                </motion.p>

                {/* Skills Grid/Carousel */}
                <div className="relative">
                    {/* Mobile: Horizontal Scroll */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate={inView ? "show" : "hidden"}
                        className="md:hidden flex gap-6 overflow-x-auto pb-4 px-4 -mx-4 snap-x snap-mandatory scrollbar-hide"
                        style={{
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                        }}
                    >
                        {skillCategories.map((category, idx) => (
                            <motion.div
                                key={idx}
                                variants={item}
                                className={`flex-shrink-0 w-[85vw] max-w-[340px] bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border ${category.borderColor} transition-all duration-300 group snap-center`}
                            >
                                {/* Header con gradiente */}
                                <div className="flex items-center gap-3 mb-4">
                                    <motion.div
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                        className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center`}
                                    >
                                        <Code2 className="w-5 h-5 text-white" />
                                    </motion.div>
                                    <h3 className="text-xl font-bold text-white">
                                        {category.title}
                                    </h3>
                                </div>

                                {/* Skills con iconos */}
                                <div className="flex flex-wrap gap-3">
                                    {category.skills.map((skill, skillIdx) => {
                                        const Icon = iconMap[skill];
                                        return (
                                            <motion.div
                                                key={skillIdx}
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                className="group/skill relative"
                                            >
                                                <div className="px-3 py-2 bg-slate-700/50 text-gray-300 rounded-lg text-sm border border-slate-600 hover:border-cyan-500/50 transition-all flex items-center gap-2 cursor-default">
                                                    {Icon && <Icon className="w-4 h-4" />}
                                                    <span>{skill}</span>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>

                                {/* Glow effect on hover */}
                                <motion.div
                                    className={`absolute inset-0 rounded-xl bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity -z-10 blur-xl`}
                                />
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Desktop: Grid */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate={inView ? "show" : "hidden"}
                        className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {skillCategories.map((category, idx) => (
                            <motion.div
                                key={idx}
                                variants={item}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className={`bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border ${category.borderColor} transition-all duration-300 group`}
                            >
                                {/* Header con gradiente */}
                                <div className="flex items-center gap-3 mb-4">
                                    <motion.div
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                        className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center`}
                                    >
                                        <Code2 className="w-5 h-5 text-white" />
                                    </motion.div>
                                    <h3 className="text-xl font-bold text-white">
                                        {category.title}
                                    </h3>
                                </div>

                                {/* Skills con iconos */}
                                <div className="flex flex-wrap gap-3">
                                    {category.skills.map((skill, skillIdx) => {
                                        const Icon = iconMap[skill];
                                        return (
                                            <motion.div
                                                key={skillIdx}
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                className="group/skill relative"
                                            >
                                                <div className="px-3 py-2 bg-slate-700/50 text-gray-300 rounded-lg text-sm border border-slate-600 hover:border-cyan-500/50 transition-all flex items-center gap-2 cursor-default">
                                                    {Icon && <Icon className="w-4 h-4" />}
                                                    <span>{skill}</span>
                                                </div>

                                                {/* Tooltip */}
                                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-cyan-400 text-xs rounded opacity-0 group-hover/skill:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                                    {skill}
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>

                                {/* Glow effect on hover */}
                                <motion.div
                                    className={`absolute inset-0 rounded-xl bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity -z-10 blur-xl`}
                                />
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Scroll indicator for mobile */}
                    <div className="md:hidden flex justify-center gap-2 mt-6">
                        {skillCategories.map((_, idx) => (
                            <div
                                key={idx}
                                className="w-2 h-2 rounded-full bg-slate-600"
                            />
                        ))}
                    </div>
                </div>

                {/* Stats adicionales */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 }}
                    className="mt-12 text-center"
                >
                    <div className="inline-block px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm">
                        <span className="text-cyan-400 font-semibold">
                            💡 Siempre aprendiendo nuevas tecnologías
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
