import { portfolioData } from '../../data/portfolioData';

const Experience = () => {
    return (
        <section id="experience" className="py-20 px-4 bg-gradient-to-b from-slate-800 to-slate-900">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
                    Experiencia & <span className="text-cyan-400">Educación</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Experience */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-cyan-400 mb-6">💼 Experiencia Profesional</h3>
                        {portfolioData.experience.map((exp) => (
                            <div
                                key={exp.id}
                                className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                                    <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-full">
                                        {exp.period}
                                    </span>
                                </div>
                                <p className="text-cyan-400 font-semibold mb-1">{exp.company}</p>
                                <p className="text-gray-400 text-sm mb-3">{exp.location}</p>
                                <p className="text-gray-300 mb-4">{exp.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech, idx) => (
                                        <span key={idx} className="text-xs px-2 py-1 bg-slate-700 text-gray-300 rounded">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Education & Achievements */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-cyan-400 mb-6">🎓 Educación</h3>
                        {portfolioData.education.map((edu, idx) => (
                            <div
                                key={idx}
                                className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                                    <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-full">
                                        {edu.period}
                                    </span>
                                </div>
                                <p className="text-cyan-400 font-semibold mb-1">{edu.institution}</p>
                                <p className="text-gray-400 text-sm mb-3">{edu.location}</p>
                                <p className="text-gray-300">{edu.description}</p>
                            </div>
                        ))}

                        <h3 className="text-2xl font-bold text-cyan-400 mb-6 mt-8">🏆 Logros</h3>
                        {portfolioData.achievements.map((achievement, idx) => (
                            <div
                                key={idx}
                                className="bg-gradient-to-r from-purple-900/30 to-cyan-900/30 backdrop-blur-sm p-6 rounded-xl border border-purple-500/30"
                            >
                                <h4 className="text-lg font-bold text-white mb-2">{achievement.title}</h4>
                                {achievement.description && (
                                    <p className="text-gray-300">{achievement.description}</p>
                                )}
                                {achievement.date && (
                                    <p className="text-cyan-400 text-sm mt-2">{achievement.date}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
