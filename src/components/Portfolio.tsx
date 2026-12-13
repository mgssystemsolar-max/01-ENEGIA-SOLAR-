import React, { useState, useEffect } from 'react';
import MysteryButton from './MysteryButton';
import PortfolioMap from './PortfolioMap';
import { loadProjectsFromDB } from '../utils/db';

interface Project {
  img: string;
  title: string;
  loc: string;
  type?: string;
}

export default function Portfolio() {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string>('Todos');
  const [projects, setProjects] = useState<Project[]>([
    { img: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=800&fm=webp", title: "Residência Alto Padrão", loc: "Juazeiro do Norte, CE", type: "Residencial" },
    { img: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6f?auto=format&fit=crop&q=80&w=800&fm=webp", title: "Indústria Têxtil", loc: "Barbalha, CE", type: "Industrial" },
    { img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800&fm=webp", title: "Comércio Local", loc: "Crato, CE", type: "Comercial" },
  ]);

  // Load projects from IndexedDB on mount
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const savedProjects = await loadProjectsFromDB();
        if (savedProjects && savedProjects.length > 0) {
          setProjects(savedProjects);
        }
      } catch (e) {
        console.error("Failed to load saved projects from DB", e);
      }
    };
    loadProjects();
  }, []);

  // Filter projects based on selected city and type
  const filteredProjects = projects.filter(p => {
    const matchCity = selectedCity ? p.loc.includes(selectedCity) : true;
    const matchType = selectedType === 'Todos' ? true : (p.type === selectedType || (!p.type && selectedType === 'Outros'));
    return matchCity && matchType;
  });

  const handleShareProject = (project: { title: string, loc: string }) => {
    const text = `Confira este projeto da MgS System Solar: ${project.title} em ${project.loc}. Economia e qualidade!`;
    if (navigator.share) {
      navigator.share({
        title: 'MgS System Solar',
        text: text,
        url: window.location.href,
      }).catch((error) => console.log('Error sharing', error));
    } else {
      const encodedText = encodeURIComponent(`${text} ${window.location.href}`);
      window.open(`https://wa.me/?text=${encodedText}`, '_blank');
    }
  };

  return (
    <section id="projetos" className="py-24 bg-solar-dark text-white transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-solar-orange font-bold tracking-[0.2em] text-sm uppercase">Nosso Portfólio</span>
          <h2 className="text-3xl lg:text-5xl font-black mt-2 mb-6 text-white">Obras que geram <span className="text-solar-orange underline">valor</span></h2>
        </div>
        
        {/* Interactive Map Filter */}
        <PortfolioMap 
          selectedCity={selectedCity} 
          onSelectCity={setSelectedCity} 
        />
        
        {/* Project Type Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['Todos', 'Residencial', 'Comercial', 'Industrial'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${
                selectedType === type 
                  ? 'bg-solar-orange text-white shadow-lg shadow-solar-orange/30' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading='lazy'
                  width="800"
                  height="600"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition duration-500">
                    <h3 className="text-white font-bold text-xl mb-1">{project.title}</h3>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-solar-orange/20 text-solar-orange text-xs font-bold px-2 py-1 rounded border border-solar-orange/30">
                        {project.type || 'Outros'}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                      <i className="fas fa-map-marker-alt text-solar-orange"></i> {project.loc}
                    </p>
                  </div>
                </div>
                
                <button 
                  onClick={(e) => { e.stopPropagation(); handleShareProject(project); }}
                  className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:bg-solar-orange hover:border-solar-orange transition-all duration-300 z-20 opacity-0 group-hover:opacity-100 transform translate-y-[-10px] group-hover:translate-y-0"
                  title="Compartilhar"
                >
                  <i className="fas fa-share-alt"></i>
                </button>

              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12 text-gray-500">
              <i className="fas fa-search text-4xl mb-4 opacity-50"></i>
              <p>Nenhum projeto encontrado nesta cidade.</p>
              <button onClick={() => setSelectedCity(null)} className="text-solar-orange underline mt-2">Ver todos</button>
            </div>
          )}
          
        </div>
        
        <div className="flex flex-col items-center gap-6 mt-12">
          <MysteryButton text="Veja a Luz que Inspira Nossas Obras" />
          
          <a href="https://www.instagram.com/marciogoncalvesda176/" target="_blank" rel="noopener noreferrer" className="inline-block border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-solar-dark transition">
            Ver Mais Projetos no Instagram
          </a>
        </div>

      </div>
    </section>
  );
}
