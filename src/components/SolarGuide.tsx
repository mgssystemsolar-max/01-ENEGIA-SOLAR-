import React from 'react';

export default function SolarGuide() {
  const cards = [
    {
      icon: "fa-user-shield",
      title: "Instalador Seguro",
      text: "Peça identificação da equipe, escopo do serviço e procedimentos de segurança antes da instalação. Segurança elétrica é coisa séria."
    },
    {
      icon: "fa-solar-panel",
      title: "Módulos Fotovoltaicos",
      text: "Compare potência, eficiência, garantias e ficha técnica dos módulos cotados para o seu projeto."
    },
    {
      icon: "fa-microchip",
      title: "Inversores",
      text: "O inversor deve ser compatível com os módulos, a rede e o monitoramento desejado. Confira modelo e garantia na proposta."
    },
    {
      icon: "fa-broom",
      title: "Manutenção Nordeste",
      text: "Limpeza, inspeção e monitoramento ajudam a identificar sujeira, falhas e perda de geração ao longo do tempo."
    }
  ];

  return (
    <section id="comece-aqui" className="py-20 bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-solar-orange font-bold tracking-[0.2em] text-sm uppercase">Guia do Iniciante</span>
          <h2 className="text-3xl lg:text-4xl font-black mt-2 mb-6 text-white">
            O que você precisa saber antes de <span className="text-solar-orange underline decoration-solar-orange/30">investir</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div key={index} className="bg-solar-card p-8 rounded-2xl shadow-lg border-b-4 border-solar-orange hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-solar-orange/10 rounded-full flex items-center justify-center text-solar-orange text-2xl mb-6">
                <i className={`fas ${card.icon}`}></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
