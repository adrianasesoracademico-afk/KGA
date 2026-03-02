import React, { useState } from 'react';
import { 
  BookOpen, 
  Briefcase, 
  Cpu, 
  Layers, 
  Users, 
  ChevronRight, 
  Target, 
  Zap, 
  Globe,
  Mail,
  Linkedin,
  CheckCircle,
  Lightbulb,
  BarChart
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('academic');

  const services = {
    academic: [
      {
        title: "Diseño y Transformación Curricular",
        icon: <BookOpen className="w-6 h-6" />,
        items: ["Rediseño de planes de estudio", "Alineación de perfil de egreso", "Actualización metodológica"],
        color: "from-blue-500 to-blue-700",
        img: "https://images.unsplash.com/photo-1523050853023-8c2d275438b3?auto=format&fit=crop&w=600&q=80"
      },
      {
        title: "Innovación y Tecnología",
        icon: <Cpu className="w-6 h-6" />,
        items: ["Integración pedagógica de IA", "Metodología STEAM", "Transformación digital"],
        color: "from-cyan-500 to-cyan-700",
        img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80"
      },
      {
        title: "Recursos Digitales",
        icon: <Layers className="w-6 h-6" />,
        items: ["Virtualización de contenido", "Diseño de OVAS", "Microlearning"],
        color: "from-indigo-500 to-indigo-700",
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80"
      },
      {
        title: "Gestión Educativa",
        icon: <Users className="w-6 h-6" />,
        items: ["Auditoría académica", "Coaching docente", "Evaluación por competencias"],
        color: "from-purple-500 to-purple-700",
        img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80"
      }
    ],
    corporate: [
      {
        title: "Desarrollo de Talento",
        icon: <Target className="w-6 h-6" />,
        items: ["Programas de capacitación", "Formación por competencias", "Upskilling"],
        color: "from-emerald-500 to-emerald-700",
        img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80"
      },
      {
        title: "Estrategias de IA",
        icon: <Zap className="w-6 h-6" />,
        items: ["IA para productividad", "Automatización de procesos", "Innovación corporativa"],
        color: "from-amber-500 to-amber-700",
        img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80"
      },
      {
        title: "E-learning Corporativo",
        icon: <Globe className="w-6 h-6" />,
        items: ["Producción de cursos internos", "Gamificación empresarial", "Microcredenciales"],
        color: "from-rose-500 to-rose-700",
        img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80"
      },
      {
        title: "Liderazgo y Equipos",
        icon: <Users className="w-6 h-6" />,
        items: ["Coaching estratégico", "Formación de líderes", "Desarrollo organizacional"],
        color: "from-indigo-500 to-indigo-700",
        img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
      }
    ]
  };

  const partners = [
    { 
      name: "Karla Aquino", 
      role: "Directora General (CEO)", 
      desc: "Liderazgo institucional y aseguramiento de calidad.",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
    },
    { 
      name: "Anthony Guirola", 
      role: "Director de Estrategia (CSO)", 
      desc: "Arquitectura metodológica e innovación curricular.",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
    },
    { 
      name: "Adrian Martinez", 
      role: "Director de Transformación Digital (CTO)", 
      desc: "Estrategia de IA e innovación tecnológica.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const handleImgError = (e) => {
    e.target.src = "https://via.placeholder.com/600x400?text=KGA+Consulting";
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 text-white p-2 rounded-lg font-bold text-xl">KGA</div>
            <span className="font-bold text-xl tracking-tight text-slate-800 hidden sm:inline">Consulting Group</span>
          </div>
          <div className="hidden md:flex gap-8 font-medium text-slate-600">
            <a href="#servicios" className="hover:text-indigo-600 transition-colors">Servicios</a>
            <a href="#nosotros" className="hover:text-indigo-600 transition-colors">Nosotros</a>
            <a href="#contacto" className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 shadow-md transition-all">Empezar Ahora</a>
          </div>
        </div>
      </nav>

      {/* Hero Section con Imagen de Fondo */}
      <header className="relative pt-48 pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1920&q=80" 
            alt="Fondo de oficina moderna"
            className="w-full h-full object-cover"
            onError={handleImgError}
          />
          <div className="absolute inset-0 bg-slate-950/80 backdrop-grayscale-[0.5]" />
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block bg-indigo-600/20 text-indigo-400 border border-indigo-400/30 px-4 py-1 rounded-full text-sm font-bold mb-6 animate-pulse">
            NUEVA ERA DE FORMACIÓN
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white">
            Diseñamos la <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Transformación</span> <br />
            de tu Capital Humano
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Potenciamos el talento regional a través de innovación curricular, tecnología educativa y soluciones estratégicas a medida.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-500 shadow-xl hover:shadow-indigo-500/20 transition-all flex items-center gap-2">
              Ver Catálogo de Servicios <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Misión y Visión (Nueva Sección Visual) */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-slate-50 group-hover:text-indigo-50 transition-colors">
            <Target className="w-24 h-24" />
          </div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><CheckCircle className="w-5 h-5" /></span>
            Nuestra Misión
          </h2>
          <p className="text-slate-600 leading-relaxed relative z-10">
            Diseñar e implementar soluciones estratégicas de formación, innovación y desarrollo organizacional que potencien el talento humano, fortalezcan competencias clave y generen transformación sostenible.
          </p>
        </div>
        <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-slate-800 group-hover:text-slate-700 transition-colors">
            <Lightbulb className="w-24 h-24" />
          </div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-cyan-400">
            <span className="p-2 bg-cyan-900/50 text-cyan-400 rounded-lg"><BarChart className="w-5 h-5" /></span>
            Nuestra Visión
          </h2>
          <p className="text-slate-300 leading-relaxed relative z-10">
            Ser una firma consultora referente en Latinoamérica en desarrollo de talento, reconocida por su enfoque estratégico, impacto medible y capacidad de adaptación a diversos sectores.
          </p>
        </div>
      </section>

      {/* Selector de Sector e Imágenes de Servicios */}
      <section id="servicios" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Soluciones Especializadas</h2>
          <p className="text-slate-600 mb-10 text-lg">Selecciona tu perfil para ver una oferta personalizada</p>
          
          <div className="inline-flex p-1.5 bg-slate-200 rounded-2xl">
            <button 
              onClick={() => setActiveTab('academic')}
              className={`flex items-center gap-3 px-10 py-3 rounded-xl transition-all font-bold ${activeTab === 'academic' ? 'bg-white shadow-lg text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <BookOpen className="w-5 h-5" /> Sector Académico
            </button>
            <button 
              onClick={() => setActiveTab('corporate')}
              className={`flex items-center gap-3 px-10 py-3 rounded-xl transition-all font-bold ${activeTab === 'corporate' ? 'bg-white shadow-lg text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Briefcase className="w-5 h-5" /> Sector Corporativo
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services[activeTab].map((service, index) => (
            <div key={index} className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col h-full">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={handleImgError}
                />
                <div className={`absolute top-4 left-4 p-3 rounded-xl text-white shadow-lg bg-gradient-to-br ${service.color}`}>
                  {service.icon}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-4 text-slate-800 leading-tight">{service.title}</h3>
                <ul className="space-y-3 mb-6 flex-grow">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="text-indigo-600 font-bold text-sm flex items-center gap-1 hover:gap-3 transition-all">
                  Saber más <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sección Nosotros (Los Socios con Retratos) */}
      <section id="nosotros" className="py-24 bg-slate-900 text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-bold mb-6">El equipo detrás de la estrategia</h2>
              <p className="text-slate-400 mb-8 leading-relaxed text-lg">
                Combinamos experiencia en academia, estrategia corporativa y tecnología para ofrecer un acompañamiento integral.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-600/20 rounded-full flex items-center justify-center text-indigo-400 font-bold italic">K</div>
                  <span className="text-slate-300 font-medium">Excelencia Estratégica</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-600/20 rounded-full flex items-center justify-center text-cyan-400 font-bold italic">G</div>
                  <span className="text-slate-300 font-medium">Innovación con Propósito</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center text-purple-400 font-bold italic">A</div>
                  <span className="text-slate-300 font-medium">Adaptabilidad Regional</span>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2 grid sm:grid-cols-3 gap-6">
              {partners.map((partner, idx) => (
                <div key={idx} className="bg-slate-800/50 p-6 rounded-[2rem] border border-slate-700 hover:border-indigo-500 transition-all text-center group">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-slate-700 group-hover:border-indigo-500 transition-all shadow-2xl">
                    <img 
                      src={partner.img} 
                      alt={partner.name} 
                      className="w-full h-full object-cover"
                      onError={handleImgError}
                    />
                  </div>
                  <h4 className="font-bold text-lg mb-1">{partner.name}</h4>
                  <p className="text-indigo-400 text-sm font-bold mb-3 uppercase tracking-tighter">{partner.role}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{partner.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section id="contacto" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-12 inline-block relative">
             <div className="absolute -inset-4 bg-indigo-100 rounded-full blur-2xl opacity-60" />
             <Mail className="w-16 h-16 text-indigo-600 relative" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">¿Iniciamos la transformación hoy?</h2>
          <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto">
            Estamos listos para escuchar tus desafíos y diseñar una solución que genere impacto medible en tu organización.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-indigo-600 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl transition-all">
              Agendar Auditoría Inicial
            </button>
            <button className="bg-slate-100 text-slate-700 px-12 py-5 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all">
              Descargar Portafolio
            </button>
          </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="py-12 border-t border-slate-200 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 text-white p-2 rounded-lg font-bold text-lg shadow-sm">KGA</div>
            <span className="font-bold text-lg">Consulting Group</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="p-3 bg-white rounded-full text-slate-400 hover:text-indigo-600 hover:shadow-md transition-all border border-slate-100"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="p-3 bg-white rounded-full text-slate-400 hover:text-indigo-600 hover:shadow-md transition-all border border-slate-100"><Mail className="w-5 h-5" /></a>
          </div>
          <div className="text-sm text-slate-500 font-medium">
            © 2024 KGA Consulting Group. Latinoamérica.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;