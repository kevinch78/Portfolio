import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Briefcase, Calendar, Award } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

const About = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    const infoCards = [
        { icon: MapPin, label: "Ubicación", value: portfolioData.personal.location },
        { icon: Briefcase, label: "Estado", value: "Disponible" },
        { icon: Calendar, label: "Experiencia", value: "2+ Años" },
        { icon: Award, label: "Especialidad", value: "Backend" }
    ];

    return (
        <section id="about" className="pt-32 pb-20 md:py-20 px-4 bg-slate-900 overflow-hidden"
        >
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    ref={ref}
                    initial={{ opacity: 0, y: -50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-12 text-center"
                >
                    Sobre <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">Mí</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="hidden md:block relative"
                    >
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                            className="
                            relative 
                            aspect-square 
                            w-full 
                            max-w-[260px] sm:max-w-[320px] md:max-w-md 
                            mx-auto 
                            rounded-2xl 
                            overflow-hidden 
                            border-4 border-cyan-500/30 
                            shadow-2xl shadow-cyan-500/20
                            "
                        >
                            <img
                                src="https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=500&h=500&fit=crop"
                                alt="Kevin Chachinoy"
                                className="w-full h-full object-cover"
                            />
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                        </motion.div>

                        {/* Decorative elements */}
                        <motion.div
                            animate={{
                                rotate: [0, 360],
                            }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="
                            hidden md:block
                            absolute -bottom-6 -right-6 
                            w-32 h-32 
                            bg-gradient-to-br from-cyan-500 to-blue-600 
                            rounded-2xl -z-10 blur-xl opacity-50
                        "
                        />
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="
                            hidden md:block
                            absolute -top-6 -left-6 
                            w-24 h-24 
                            bg-gradient-to-br from-purple-500 to-pink-600 
                            rounded-full -z-10 blur-xl opacity-50
                        "
                        />
                    </motion.div>

                    {/* Content Section */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.4 }}
                            className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20"
                        >
                            <motion.h3
                                whileHover={{ scale: 1.02 }}
                                className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-4"
                            >
                                {portfolioData.personal.title}
                            </motion.h3>
                            <p className="text-gray-300 leading-relaxed">
                                {portfolioData.personal.bio}
                            </p>
                        </motion.div>

                        {/* Info Cards Grid */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.6 }}
                            className="grid grid-cols-2 gap-4"
                        >
                            {infoCards.map((card, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.7 + idx * 0.1 }}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <motion.div
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.6 }}
                                            className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center"
                                        >
                                            <card.icon className="w-5 h-5 text-white" />
                                        </motion.div>
                                        <div>
                                            <div className="text-cyan-400 font-mono text-xs mb-1">{card.label}</div>
                                            <div className="text-white font-semibold text-sm">{card.value}</div>
                                        </div>
                                    </div>

                                    {/* Glow effect */}
                                    <motion.div
                                        className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity -z-10 blur-xl"
                                    />
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 1 }}
                            className="flex gap-4"
                        >
                            <motion.a
                                href="#contact"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                            >
                                Hablemos
                            </motion.a>
                            <motion.a
                                href="#projects"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex-1 px-6 py-3 bg-slate-800 text-white rounded-lg font-semibold text-center border border-cyan-500/30 hover:border-cyan-500/50 transition-all"
                            >
                                Ver Proyectos
                            </motion.a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
