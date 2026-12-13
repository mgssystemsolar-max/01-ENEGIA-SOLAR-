import React from 'react';

export default function Certifications() {
  return (
    <section className="py-20 bg-solar-card transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: "fa-certificate", title: "Segurança na Instalação", desc: "Procedimentos e escopo definidos antes do serviço." },
            { icon: "fa-shield-alt", title: "Garantias por Equipamento", desc: "Confira prazos de módulo, inversor, estrutura e instalação." },
            { icon: "fa-hard-hat", title: "Instalação Planejada", desc: "Organização do telhado, cabos e equipamentos." },
            { icon: "fa-bolt", title: "Homologação", desc: "Acompanhamento das etapas junto à concessionária." }
          ].map((item, i) => (
            <div key={i} className="bg-solar-dark p-8 rounded-2xl shadow-sm hover:shadow-md transition text-center group">
              <div className="w-16 h-16 bg-solar-orange/10 text-solar-orange rounded-full flex items-center justify-center text-2xl mx-auto mb-6 group-hover:bg-solar-orange group-hover:text-white transition">
                <i className={`fas ${item.icon}`}></i>
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
