import React from 'react';
import { motion } from 'motion/react';

export default function HotmartBanner() {
  const courses = [
    {
      title: "Pacote Profissional Solar",
      description: "Curso prático, guias técnicos e ferramentas digitais para integradores e empreendedores do setor solar organizarem seus serviços.",
      price: "R$ 49,90",
      priceNote: "Promoção de lançamento (preço base R$ 97,97)",
      link: "https://go.hotmart.com/B104278532G",
      icon: "fas fa-tools",
      highlight: true
    },
    {
      title: "Formação Projetista Fotovoltaico Completa",
      description: "Conteúdo sobre projeto e homologação fotovoltaica, do iniciante à homologação. Confira a grade completa antes da inscrição.",
      price: "R$ 380,00",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/K104298527J",
      icon: "fas fa-drafting-compass",
      highlight: false
    },
    {
      title: "Kit Profissional de Dimensionamento Fotovoltaico",
      description: "Planilhas automáticas para apoiar o dimensionamento de sistemas fotovoltaicos. Confira o conteúdo antes da compra.",
      price: "R$ 49,99",
      priceNote: "Promoção (preço base R$ 97,97)",
      link: "https://go.hotmart.com/O104313065T",
      icon: "fas fa-calculator",
      highlight: false
    }
  ];

  return (
    <section className="py-20 bg-[#0a192f] text-white border-t border-white/5 relative overflow-hidden">
      {/* Efeito de brilho laranja no fundo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-[#FF6B00]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#FF6B00] font-bold tracking-widest text-sm uppercase mb-2 block">
            Aprenda com o Especialista
          </span>
          <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-white">
            Capacitação <span className="text-[#FF6B00] underline decoration-[#FF6B00]/30">Profissional Solar</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Formação técnica e ferramentas para profissionais e interessados no setor solar. Confira o conteúdo e as condições de cada produto na Hotmart antes da compra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {courses.map((course, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-3xl p-8 flex flex-col h-full transition-all duration-300 hover:-translate-y-2 ${
                course.highlight 
                  ? 'bg-gradient-to-b from-[#0d2340] to-[#0a192f] border-2 border-[#FF6B00] shadow-[0_0_30px_rgba(255,107,0,0.15)]' 
                  : 'bg-[#0d2340]/50 border border-white/10 hover:border-white/30'
              }`}
            >
              {course.highlight && (
                <div className="bg-[#FF6B00] text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full self-start mb-4 shadow-lg">
                  Mais Completo
                </div>
              )}
              
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${course.highlight ? 'bg-[#FF6B00]' : 'bg-white/10'}`}>
                <i className={`${course.icon} text-2xl ${course.highlight ? 'text-white' : 'text-[#FF6B00]'}`}></i>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{course.title}</h3>
              <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                {course.description}
              </p>

              <div className="mb-6">
                <span className="text-3xl font-black text-white">{course.price}</span>
                <span className="block text-xs text-gray-400 mt-1">{course.priceNote}</span>
              </div>

              <a 
                href={course.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 rounded-xl font-bold text-center transition-all duration-300 flex items-center justify-center gap-2 ${
                  course.highlight
                    ? 'bg-[#FF6B00] text-white hover:bg-orange-600 shadow-lg hover:shadow-[#FF6B00]/40'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <i className="fas fa-graduation-cap"></i>
                Ver na Hotmart
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">Ficou com alguma dúvida sobre os treinamentos ou ferramentas?</p>
          <a 
            href="https://wa.me/5588988360143?text=Ol%C3%A1%2C%20MgS%20System%20Solar!%20Quero%20informa%C3%A7%C3%B5es%20sobre%20os%20treinamentos." 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#FF6B00] font-bold hover:text-orange-400 transition-colors"
          >
            <i className="fab fa-whatsapp text-xl"></i>
            Fale comigo no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
