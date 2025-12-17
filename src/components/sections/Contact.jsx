import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

const Contact = () => {
    return (
        <section id="contact" className="py-20 px-4 bg-slate-900">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    ¿Trabajemos <span className="text-cyan-400">Juntos?</span>
                </h2>

                <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
                    Estoy disponible para nuevas oportunidades y proyectos emocionantes.
                    ¡No dudes en contactarme!
                </p>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <a
                        href={`mailto:${portfolioData.personal.email}`}
                        className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 hover:transform hover:scale-105"
                    >
                        <Mail className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                        <p className="text-gray-400 text-sm mb-1">Email</p>
                        <p className="text-white font-semibold">{portfolioData.personal.email}</p>
                    </a>

                    <a
                        href={`tel:${portfolioData.personal.phone}`}
                        className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 hover:transform hover:scale-105"
                    >
                        <Phone className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                        <p className="text-gray-400 text-sm mb-1">Teléfono</p>
                        <p className="text-white font-semibold">{portfolioData.personal.phone}</p>
                    </a>

                    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20">
                        <MapPin className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                        <p className="text-gray-400 text-sm mb-1">Ubicación</p>
                        <p className="text-white font-semibold">{portfolioData.personal.location}</p>
                    </div>
                </div>

                <div className="flex gap-6 justify-center">
                    <a
                        href={portfolioData.personal.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-slate-700 transition-all duration-300"
                    >
                        <Github className="w-6 h-6" />
                    </a>
                    <a
                        href={portfolioData.personal.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-slate-700 transition-all duration-300"
                    >
                        <Linkedin className="w-6 h-6" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
