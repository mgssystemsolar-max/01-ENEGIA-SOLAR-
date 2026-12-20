import React from 'react';

const YOUTUBE = 'https://www.youtube.com/@mgssystemsolar';

type Planilha = {
  id: string;
  selo: string;
  titulo: string;
  chamada: string;
  paraQuem: string;
  calcula: string[];
  comoUsar: string[];
  limite: string;
  arquivo: string;
  nomeDownload: string;
  tamanho: string;
  completaTitulo: string;
  completaTexto: string;
  completaLink: string;
  whatsapp: string;
};

const PLANILHAS: Planilha[] = [
  {
    id: 'planilha-hibrido-bess',
    selo: 'Cliente final e profissional',
    titulo: 'Planilha grátis de dimensionamento híbrido e baterias BESS',
    chamada:
      'Baixe sem cadastro e organize conta de energia, cargas essenciais, módulos, bateria e inversor antes de pedir orçamento ou fechar um sistema híbrido.',
    paraQuem:
      'Para quem quer autonomia na queda de energia, estuda sistema híbrido com baterias ou quer chegar na conversa com a MgS já sabendo o que precisa segurar ligado.',
    calcula: [
      'Consumo dos últimos 12 meses a partir da conta de energia',
      'Cargas críticas do backup: potência, horas e energia necessária',
      'Estimativa de módulos para o consumo informado',
      'Pré-dimensionamento de bateria e inversor híbrido',
      'Economia, Fio B, comparativo e checklist de próximos passos',
    ],
    comoUsar: [
      'Preencha só as células amarelas, começando pela conta de energia.',
      'Liste o que não pode parar quando a rede cai: geladeira, iluminação, internet e outras cargas essenciais.',
      'Confira o resumo final e envie para a MgS se quiser transformar a estimativa em projeto e orçamento.',
    ],
    limite:
      'É uma planilha educacional de pré-dimensionamento. Ela não substitui visita técnica, estudo das cargas, compatibilidade inversor-bateria, proteções nem projeto e homologação dentro da habilitação profissional.',
    arquivo: '/downloads/Planilha_Gratis_Dimensionamento_Hibrido_BESS_MgS.xlsx',
    nomeDownload: 'Planilha_Gratis_Dimensionamento_Hibrido_BESS_MgS.xlsx',
    tamanho: 'XLSX • cerca de 702 KB • sem cadastro',
    completaTitulo: 'Quer a versão profissional completa?',
    completaTexto:
      'A Planilha Sistema Híbrido e Baterias BESS MgS aprofunda o dimensionamento para uso profissional e comercial.',
    completaLink: 'https://go.hotmart.com/G109008426X',
    whatsapp:
      'https://wa.me/5588988360143?text=' +
      encodeURIComponent('Olá, MgS System Solar! Baixei a planilha grátis de sistema híbrido e baterias BESS e quero ajuda para conferir meu dimensionamento.'),
  },
  {
    id: 'planilha-normas-eletricas-solares',
    selo: 'Profissional e estudante da área',
    titulo: 'Planilha grátis de normas elétricas e solares na prática',
    chamada:
      'Baixe sem cadastro uma biblioteca prática para conferir circuito CA, string CC, proteções, DPS, aterramento, tarifa, Fio B e vistoria.',
    paraQuem:
      'Para eletricista, instalador, integrador e estudante que quer conferir o básico com método, sem depender de chute e sem copiar texto de norma.',
    calcula: [
      'Circuito CA: corrente e queda de tensão',
      'String CC: tensão dos módulos sem forçar o inversor',
      'Checklist de proteções, DPS e aterramento',
      'Tarifa e Fio B para entender a compensação',
      'Checklist de vistoria e resumo pronto para enviar',
    ],
    comoUsar: [
      'Preencha as células amarelas com os dados reais da instalação ou do datasheet.',
      'Confira cada alerta antes de montar, ligar ou aprovar o serviço.',
      'Use o checklist de vistoria em campo e guarde o resumo como registro do que foi conferido.',
    ],
    limite:
      'É material educacional de conferência. Não substitui as normas vigentes, o manual do fabricante, medições em campo, projeto, ART/TRT nem a habilitação do responsável técnico.',
    arquivo: '/downloads/Planilha_Gratis_Normas_Eletricas_Solares_MgS.xlsx',
    nomeDownload: 'Planilha_Gratis_Normas_Eletricas_Solares_MgS.xlsx',
    tamanho: 'XLSX • cerca de 116 KB • sem cadastro',
    completaTitulo: 'Quer o kit profissional completo?',
    completaTexto:
      'O Pacote Completo MgS reúne as ferramentas profissionais de dimensionamento, híbrido/BESS, CRM, wallbox, módulos/inversores e desenhos.',
    completaLink: 'https://go.hotmart.com/O109010957Y',
    whatsapp:
      'https://wa.me/5588988360143?text=' +
      encodeURIComponent('Olá, MgS System Solar! Baixei a planilha grátis de normas elétricas e solares e tenho uma dúvida de campo.'),
  },
];

export default function PlanilhasGratis() {
  return (
    <section id="planilhas-gratis" className="scroll-mt-24 px-6 py-20" aria-label="Planilhas grátis de energia solar MgS">
      <div className="container mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-500">Biblioteca gratuita MgS</p>
        <h2 className="mt-2 text-3xl font-extrabold md:text-5xl">Planilhas grátis de energia solar para baixar</h2>
        <p className="mt-4 max-w-3xl text-xl font-semibold text-amber-400">“O que ninguém te fala, aqui você aprende.”</p>
        <p className="mt-4 max-w-3xl text-gray-300">
          Chegou pelo vídeo? Você está no lugar certo. Escolha a planilha, baixe direto sem cadastro, aprenda a usar
          na Sala de Aula Digital e, se precisar, chame a MgS no WhatsApp da empresa. Conhecimento é poder — e
          confiança é uma conquista.
        </p>

        <ol className="mt-8 grid gap-3 text-sm text-gray-200 md:grid-cols-4" aria-label="Como funciona">
          {['1. Assista à aula no YouTube', '2. Baixe a planilha nesta página', '3. Faça o teste com nota', '4. Peça ajuda ou a versão completa'].map((passo) => (
            <li key={passo} className="rounded-2xl border border-white/10 bg-white/5 p-4 font-semibold">{passo}</li>
          ))}
        </ol>

        <div className="mt-10 space-y-8">
          {PLANILHAS.map((planilha) => (
            <article
              key={planilha.id}
              id={planilha.id}
              className="scroll-mt-24 rounded-3xl border border-amber-500/30 bg-white/5 p-6 md:p-8"
            >
              <p className="text-sm font-bold uppercase tracking-widest text-amber-500">{planilha.selo}</p>
              <h3 className="mt-2 text-2xl font-extrabold md:text-4xl">{planilha.titulo}</h3>
              <p className="mt-4 max-w-3xl text-lg text-gray-200">{planilha.chamada}</p>
              <p className="mt-3 max-w-3xl text-gray-300">{planilha.paraQuem}</p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={planilha.arquivo}
                  download={planilha.nomeDownload}
                  data-download={planilha.id}
                  className="inline-flex items-center justify-center rounded-full bg-amber-500 px-7 py-3 text-center font-extrabold text-black transition hover:bg-amber-400"
                >
                  Baixar planilha grátis agora
                </a>
                <span className="text-sm text-gray-400">{planilha.tamanho}</span>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <h4 className="font-bold text-amber-400">O que ela ajuda a conferir</h4>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-300">
                    {planilha.calcula.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <h4 className="font-bold text-amber-400">Como usar em 3 passos</h4>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-gray-300">
                    {planilha.comoUsar.map((item) => <li key={item}>{item}</li>)}
                  </ol>
                </div>
              </div>

              <p className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-gray-300">
                <strong className="text-white">Limite da versão grátis:</strong> {planilha.limite}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-amber-500">
                  <strong className="block">Aprenda no YouTube</strong>
                  <span className="mt-1 block text-sm text-gray-300">Aulas grátis @mgssystemsolar para usar a planilha sem errar.</span>
                </a>
                <a href="#educacao-web" className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-amber-500">
                  <strong className="block">Faça o teste com nota</strong>
                  <span className="mt-1 block text-sm text-gray-300">Sim ou não, acertos, erros e explicação na Sala de Aula Digital.</span>
                </a>
                <a href={planilha.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-amber-500">
                  <strong className="block">Confira com a MgS</strong>
                  <span className="mt-1 block text-sm text-gray-300">WhatsApp da empresa (88) 98836-0143 para dúvida, orçamento ou serviço.</span>
                </a>
              </div>

              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <h4 className="font-extrabold">{planilha.completaTitulo}</h4>
                  <p className="mt-1 text-sm text-gray-200">{planilha.completaTexto}</p>
                </div>
                <a
                  href={planilha.completaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full bg-white px-6 py-3 text-center font-extrabold text-black transition hover:bg-amber-100"
                >
                  Ver versão completa
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
          <h3 className="text-2xl font-extrabold">Da página para o YouTube. Do YouTube para a página.</h3>
          <p className="mx-auto mt-2 max-w-3xl text-gray-300">
            Cada vídeo aponta para a planilha certa nesta página. Cada planilha aponta de volta para a aula, para o
            teste com nota, para a ferramenta completa e para o atendimento MgS. É o ecossistema girando junto.
          </p>
          <p className="mt-5 flex flex-wrap justify-center gap-3">
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="rounded-full bg-amber-500 px-6 py-3 font-extrabold text-black">YouTube @mgssystemsolar</a>
            <a href="#educacao-web" className="rounded-full bg-white/10 px-6 py-3 font-bold">Sala de Aula Digital</a>
          </p>
        </div>
      </div>
    </section>
  );
}
