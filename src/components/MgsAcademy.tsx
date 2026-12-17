import React from 'react';
import { motion } from 'motion/react';

export default function MgsAcademy() {
  const courses = [
    {
      title: "Pacote Profissional Solar",
      subtitle: "Curso e Ferramentas",
      description: "Curso prático, guias técnicos e ferramentas digitais para integradores e empreendedores do setor solar organizarem seus serviços.",
      price: "R$ 49,90",
      priceNote: "Promoção de lançamento (preço base R$ 97,97)",
      link: "https://go.hotmart.com/B104278532G",
      cta: "Ver na Hotmart",
      icon: "fa-graduation-cap",
      color: "from-orange-400 to-red-500"
    },
    {
      title: "Kit Profissional de Dimensionamento",
      subtitle: "Fotovoltaico",
      description: "Planilhas automáticas para apoiar o dimensionamento de sistemas fotovoltaicos. Confira o conteúdo completo antes da compra.",
      price: "R$ 49,99",
      priceNote: "Promoção (preço base R$ 97,97)",
      link: "https://go.hotmart.com/O104313065T",
      cta: "Ver na Hotmart",
      icon: "fa-bolt",
      color: "from-yellow-400 to-orange-500"
    },
    {
      title: "Máquina de Campo v26.0 Master",
      subtitle: "",
      description: "Ferramenta web para celular voltada ao dimensionamento em campo e à geração de orçamentos em PDF, com planilha de dimensionamento de strings.",
      price: "R$ 380,00",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/S104554304N",
      cta: "Ver na Hotmart",
      icon: "fa-cogs",
      color: "from-blue-400 to-blue-600"
    },
    {
      title: "Solar String Pro",
      subtitle: "",
      description: "Ferramenta para o cálculo de strings em série e paralelo, considerando a tensão máxima do inversor e os MPPTs do projeto.",
      price: "R$ 299,90",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/R104980404T",
      cta: "Ver na Hotmart",
      icon: "fa-project-diagram",
      color: "from-purple-400 to-indigo-600"
    },
    {
      title: "Formação Projetista Fotovoltaico Completa",
      subtitle: "Do Iniciante à Homologação",
      description: "Conteúdo sobre projeto e homologação fotovoltaica. Confira a grade completa e as condições antes da inscrição.",
      price: "R$ 380,00",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/K104298527J",
      cta: "Ver na Hotmart",
      icon: "fa-drafting-compass",
      color: "from-green-400 to-emerald-600"
    }    ,
    {
      title: "Planilha de Dimensionamento Solar MgS",
      subtitle: "Ferramenta Digital",
      description: "Planilha profissional para dimensionar sistema fotovoltaico a partir do consumo e da conta de energia, com cálculo de módulos e inversor e resumo para apresentar ao cliente.",
      price: "R$ 49,90",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/M109008257Y",
      cta: "Ver na Hotmart",
      icon: "fa-table",
      color: "from-amber-400 to-orange-600"
    },
    {
      title: "Planilha Sistema Híbrido e Baterias BESS MgS",
      subtitle: "Ferramenta Digital",
      description: "Planilha para dimensionar sistema híbrido com baterias: cargas críticas, banco de baterias e inversor, custos e cenários BESS, com proposta para o cliente.",
      price: "R$ 99,99",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/G109008426X",
      cta: "Ver na Hotmart",
      icon: "fa-battery-full",
      color: "from-teal-400 to-emerald-600"
    },
    {
      title: "Banco de Dados Wallbox MgS",
      subtitle: "Ferramenta Digital",
      description: "Base prática para quem vende e instala carregador de carro elétrico: catálogo de carregadores, dimensionamento, checklist de instalação e orçamento rápido.",
      price: "R$ 79,90",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/F109008547P",
      cta: "Ver na Hotmart",
      icon: "fa-charging-station",
      color: "from-sky-400 to-blue-600"
    },
    {
      title: "CRM MgS System Solar",
      subtitle: "Ferramenta Digital",
      description: "CRM offline para integrador solar organizar clientes, propostas e acompanhamento comercial no próprio computador, sem mensalidade.",
      price: "R$ 99,99",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/H109008767K",
      cta: "Ver na Hotmart",
      icon: "fa-users",
      color: "from-indigo-400 to-violet-600"
    },
    {
      title: "Banco de Dados Módulos e Inversores MgS",
      subtitle: "Ferramenta Digital",
      description: "Base organizada de módulos e inversores fotovoltaicos para consultar especificações e apoiar a escolha dos equipamentos do projeto.",
      price: "R$ 99,99",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/K109009990T",
      cta: "Ver na Hotmart",
      icon: "fa-database",
      color: "from-cyan-400 to-sky-600"
    },
    {
      title: "Biblioteca DWG Fotovoltaica MgS",
      subtitle: "Ferramenta Digital",
      description: "Blocos e desenhos DWG para projetos fotovoltaicos, para agilizar a montagem das pranchas e dos diagramas do sistema.",
      price: "R$ 79,90",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/R109010757Y",
      cta: "Ver na Hotmart",
      icon: "fa-drafting-compass",
      color: "from-rose-400 to-red-600"
    },
    {
      title: "Pacote Completo MgS – Ferramentas Solares",
      subtitle: "Ferramenta Digital",
      description: "As ferramentas digitais MgS reunidas em um pacote: planilhas de dimensionamento e híbrido/BESS, bancos de dados, biblioteca DWG e CRM.",
      price: "R$ 249,90",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/O109010957Y",
      cta: "Ver na Hotmart",
      icon: "fa-box-open",
      color: "from-orange-500 to-amber-600"
    }
,
    {
      title: "Kit Homologação Fotovoltaica MgS",
      subtitle: "Ferramenta Digital",
      description: "Modelos editáveis em Word para a homologação de microgeração distribuída: memorial descritivo, guia do formulário GD, diagnóstico de consumo, contrato e checklist.",
      price: "R$ 79,90",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/F109026569H",
      cta: "Ver na Hotmart",
      icon: "fa-file-signature",
      color: "from-lime-400 to-green-600"
    },
    {
      title: "CRM Homologação Enel Ceará MgS",
      subtitle: "Ferramenta Digital",
      description: "Ferramenta offline para controlar projetos de homologação fotovoltaica: etapa, protocolo, TRT/ART, checklist de documentos, prazos e pendências.",
      price: "R$ 99,99",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/K109030652N",
      cta: "Ver na Hotmart",
      icon: "fa-tasks",
      color: "from-violet-400 to-purple-600"
    },
    {
      title: "Biblioteca de Laudos Elétricos MgS",
      subtitle: "Ferramenta Digital",
      description: "Modelos editáveis de laudos para profissionais da área elétrica: comissionamento fotovoltaico, termografia, aterramento, SPDA e instalações de baixa tensão.",
      price: "R$ 149,90",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/O109031902M",
      cta: "Ver na Hotmart",
      icon: "fa-clipboard-check",
      color: "from-red-400 to-rose-600"
    },
    {
      title: "Checklist de Campo MgS",
      subtitle: "Ferramenta Digital",
      description: "Checklists offline para celular ou PC: instalação fotovoltaica, manutenção e limpeza, termografia, diagnóstico de inversor e fechamento da visita.",
      price: "R$ 49,90",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/N109032035H",
      cta: "Ver na Hotmart",
      icon: "fa-list-check",
      color: "from-emerald-400 to-teal-600"
    },
    {
      title: "Calculadora Fio B e Payback MgS",
      subtitle: "Ferramenta Digital",
      description: "Calculadora offline para estimar custo do Fio B, economia e payback simples na GD II, na escada da Lei 14.300. Resultado é estimativa, sem promessa de economia.",
      price: "R$ 49,90",
      priceNote: "Preço atual na Hotmart",
      link: "https://go.hotmart.com/J109032250D",
      cta: "Ver na Hotmart",
      icon: "fa-calculator",
      color: "from-fuchsia-400 to-pink-600"
    }

  ];

  return (
    <section id="academy" className="py-24 bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-solar-orange font-bold tracking-[0.2em] text-sm uppercase">Educação e Ferramentas</span>
          <h2 className="text-3xl lg:text-5xl font-black mt-2 mb-6 text-white">
            MgS <span className="text-solar-orange">ACADEMY</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Formação técnica e ferramentas para profissionais e interessados no setor solar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="bg-solar-card rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-white/5 flex flex-col"
            >
              <div className={`h-2 bg-gradient-to-r ${course.color}`}></div>
              <div className="p-8 flex-grow flex flex-col">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white text-2xl mb-6 shadow-lg`}>
                  <i className={`fas ${course.icon}`}></i>
                </div>
                
                <h3 className="text-xl font-black text-white mb-1 leading-tight">
                  {course.title}
                </h3>
                {course.subtitle && (
                  <span className="text-sm font-bold text-solar-orange uppercase tracking-wide mb-4 block">
                    {course.subtitle}
                  </span>
                )}
                
                <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-grow">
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
                  className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider text-white shadow-md hover:shadow-lg transition-all transform hover:scale-[1.02] text-center bg-gradient-to-r ${course.color}`}
                >
                  {course.cta} <i className="fas fa-external-link-alt ml-2 text-xs opacity-70"></i>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-300 font-medium italic text-lg max-w-3xl mx-auto border-t border-white/10 pt-8">
            "Conteúdo prático para estudar o setor solar com mais clareza. <br className="hidden md:block" />
            <span className="text-solar-orange font-bold">MgS System Solar:</span> Mais que energia, geramos conhecimento."
          </p>
        </div>
      </div>
    </section>
  );
}
