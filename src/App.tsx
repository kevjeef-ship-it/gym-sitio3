/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Dumbbell, 
  Users, 
  Apple, 
  Target, 
  ArrowRight, 
  Menu, 
  X,
  Instagram,
  Facebook,
  MessageCircle,
  ChevronRight
} from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const programs = [
    {
      id: "01",
      title: "Coaching 1-a-1",
      description: "Entrenamientos 100% personales con enfoque en bionecánica y salud.",
      icon: <Dumbbell className="w-5 h-5" />,
    },
    {
      id: "02",
      title: "Online Elite",
      description: "Tu gimnasio en el bolsillo. Seguimiento diario mediante nuestra app.",
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: "03",
      title: "Nutrición Flexible",
      description: "Planes alimenticios que se adaptan a tu ritmo de vida paraguayo.",
      icon: <Apple className="w-5 h-5" />,
      highlight: true
    },
    {
      id: "04",
      title: "Team Training",
      description: "La fuerza del grupo para maximizar tus resultados.",
      icon: <Target className="w-5 h-5" />,
    }
  ];

  const testimonials = [
    {
      name: "Sonia Rivas",
      role: "Atleta Amateur",
      text: "La atención al detalle en la biomecánica es lo que diferencia a Impacto. Menos lesiones, más fuerza real.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Marcos Galeano",
      role: "Abogado",
      text: "El plan de nutrición flexible es clave. Puedo seguir disfrutando de mi vida social en Asunción sin perder mis metas.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Leticia Ortiz",
      role: "Fisioterapeuta",
      text: "Como profesional de salud, valoro el rigor técnico de los entrenamientos. Es el mejor coaching de Paraguay.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-brand selection:text-white">
      {/* Background Liquid Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] liquid-gradient" 
        />
        <motion.div 
          animate={{ 
            x: [0, -40, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[40%] -right-[10%] w-[35%] h-[35%] liquid-gradient" 
        />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl transition-all duration-500 ${scrolled ? 'top-4' : 'top-6'}`}>
        <div className="glass-card rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center">
              <Dumbbell className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold tracking-tight text-lg">Impacto</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Servicios", "Nosotros", "Testimonios"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-xs font-medium text-white/60 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <button className="bg-white text-black hover:bg-brand hover:text-white px-5 py-2 rounded-full text-xs font-bold transition-all">
            Reservar
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-black">
        {/* Background Decorative Text */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none select-none z-0">
          <span className="text-[25vw] font-black leading-none text-white/[0.03] tracking-tighter uppercase whitespace-nowrap">
            IMPACTO
          </span>
        </div>

        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-brand/20 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-white/50 uppercase">Entrenador Personal Certificado</span>
            </div>
            
            <h1 className="text-6xl lg:text-[100px] font-display font-black leading-[0.85] tracking-tighter mb-8 uppercase text-balance relative z-10">
              FORJÁ TU <br />
              <span className="text-white">MEJOR</span> <br />
              <span className="text-white">VERSIÓN</span>
            </h1>

            <p className="text-white/40 text-lg mb-10 max-w-sm leading-relaxed font-light relative z-10">
              Entrenamiento de alto rendimiento diseñado exclusivamente para vos — tus metas, tu ritmo, tus resultados.
            </p>

            <div className="flex flex-wrap items-center gap-6 relative z-10">
              <button 
                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-brand text-white px-10 py-5 rounded-sm font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_50px_rgba(255,59,59,0.2)]"
              >
                Reservar Sesión Gratis
              </button>
              <button className="text-xs font-black tracking-[0.2em] text-white/50 hover:text-white transition-colors uppercase border-b border-white/10 pb-1">
                Ver Programas
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative h-full flex justify-end"
          >
            <div className="relative w-full max-w-lg aspect-[3/4] md:aspect-auto md:h-[80vh]">
              <img 
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=1200"
                alt="Impacto Trainer"
                className="w-full h-full object-cover object-top mix-blend-lighten"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlapping Stats Cards - Moved to right to avoid clashing with text */}
              <div className="absolute bottom-10 -right-10 md:-right-20 flex flex-col gap-4 items-start z-20">
                <motion.div 
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-br from-brand to-brand-dark p-6 rounded-3xl w-44 shadow-2xl backdrop-blur-md border border-white/10"
                >
                  <span className="text-4xl font-black block mb-1 leading-none">100%</span>
                  <p className="text-[9px] font-bold text-white/80 leading-tight uppercase tracking-wider">
                    Satisfacción <br />Garantizada
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="glass-card p-6 rounded-3xl w-44 shadow-2xl"
                >
                  <span className="text-4xl font-black block mb-1 leading-none">500+</span>
                  <p className="text-[9px] font-bold text-white/40 leading-tight uppercase tracking-wider">
                    Alumnos <br />Entrenados
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="nosotros" className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-card rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
                <span className="text-[10px] font-bold tracking-widest text-brand uppercase">Sobre Nosotros</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight mb-8">Nuestra <span className="text-white/20">Filosofía</span></h2>
              <p className="text-white/50 text-lg font-light leading-relaxed mb-6">
                Impacto Fitness no es solo un gimnasio, es un laboratorio de transformación humana en el corazón de Paraguay.
              </p>
              <p className="text-white/40 font-light leading-relaxed mb-8">
                Creemos que el entrenamiento debe ser inteligente, no solo intenso. Nos alejamos de las modas pasajeras para centrarnos en lo que realmente funciona: biomecánica aplicada, nutrición basada en ciencia y una mentalidad inquebrantable.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-brand font-bold mb-1 tracking-tight italic">ENFOQUE</h4>
                  <p className="text-xs text-white/30 font-light">Ciencia sobre modas.</p>
                </div>
                <div>
                  <h4 className="text-brand font-bold mb-1 tracking-tight italic">MISIÓN</h4>
                  <p className="text-xs text-white/30 font-light">Resultados duraderos.</p>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full relative">
               <div className="rounded-[2rem] overflow-hidden glass-card p-2">
                 <img 
                   src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800" 
                   className="w-full h-80 object-cover rounded-[1.8rem]"
                   alt="Filosofía"
                 />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight mb-4">Servicios <span className="text-white/20">Elite</span></h2>
            <p className="text-white/30 max-w-lg mx-auto font-light">Diseñados para quienes buscan la excelencia física y mental.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, idx) => (
              <motion.div 
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-8 rounded-[2.5rem] transition-all duration-500 group ${program.highlight ? 'bg-brand shadow-[0_20px_50px_rgba(255,59,59,0.2)]' : 'glass-card hover:bg-white/[0.06]'}`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-8 ${program.highlight ? 'bg-white/20' : 'bg-brand/10 text-brand'}`}>
                  {program.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 font-display">{program.title}</h3>
                <p className={`text-sm leading-relaxed mb-8 ${program.highlight ? 'text-white/80' : 'text-white/40 font-light'}`}>
                  {program.description}
                </p>
                <button className={`flex items-center gap-2 text-xs font-bold group-hover:gap-4 transition-all ${program.highlight ? 'text-white' : 'text-white/60'}`}>
                  Ver detalles <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py-32 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1">
              <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
                <span className="text-[10px] font-bold tracking-widest text-brand uppercase">Testimonios</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-6">Historias de <span className="text-white/20">Impacto.</span></h2>
              <p className="text-white/30 font-light leading-relaxed mb-8">No es solo sudar, es transformar tu identidad. Escuchá a quienes ya dieron el paso.</p>
              <div className="flex items-center gap-2 text-brand">
                {[1,2,3,4,5].map(i => <Target key={i} className="w-3 h-3 fill-current" />)}
                <span className="text-[10px] font-bold text-white/40 ml-2 tracking-widest uppercase">Excelencia 5.0</span>
              </div>
            </div>

            <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
              {testimonials.map((t, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-8 rounded-[2.5rem] relative group hover:bg-white/[0.05] transition-all"
                >
                  <p className="text-white/60 font-light italic mb-8 leading-relaxed text-sm">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all border border-white/10" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="text-sm font-bold">{t.name}</h4>
                      <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{t.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="glass-card rounded-[3.5rem] p-12 md:p-24 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 liquid-gradient opacity-30 -translate-y-1/2 scale-150" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-8">
                Es hora de tu <br />
                <span className="text-brand">Impacto.</span>
              </h2>
              <p className="text-white/40 text-xl font-light mb-12">
                No esperes al lunes. El mejor momento para empezar fue ayer. El segundo mejor es hoy.
              </p>
              <button 
                onClick={() => window.open('https://wa.me/595981000000', '_blank')}
                className="bg-white text-black px-12 py-5 rounded-full font-black text-lg hover:bg-brand hover:text-white transition-all shadow-2xl inline-flex items-center gap-3"
              >
                Solicitar Evaluación Gratis
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-card rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 liquid-gradient -translate-y-1/2 translate-x-1/2" />
            
            <div className="max-w-xl relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">¿Listo para el cambio?</h2>
              <p className="text-white/40 mb-10 text-lg font-light">Sumate a la comunidad más fuerte de Paraguay. Agendá tu evaluación física sin costo hoy mismo.</p>
              
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => window.open('https://wa.me/595981000000', '_blank')}
                  className="bg-white text-black px-8 py-4 rounded-full font-bold text-sm flex items-center gap-3 hover:bg-brand hover:text-white transition-all shadow-xl"
                >
                  <MessageCircle className="w-5 h-5" />
                  Contactar por WhatsApp
                </button>
                <div className="flex gap-4 items-center pl-4">
                  <a href="#" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-white/20 tracking-widest uppercase">
            <span>© 2026 Impacto Fitness — Paraguay</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacidad</a>
              <a href="#" className="hover:text-white">Términos</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
