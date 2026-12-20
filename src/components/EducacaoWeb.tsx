import React, { useMemo, useState } from 'react';

type Publico = 'cliente' | 'profissional';
type Pergunta = { q: string; a: string; publico: Publico; tema: string; conferir: string };

const WHATS = 'https://wa.me/5588988360143?text=' + encodeURIComponent('Olá, MgS System Solar! Vim da Sala de Aula Digital e tenho uma dúvida sobre energia solar.');
const YOUTUBE = 'https://www.youtube.com/@mgssystemsolar';

const PERGUNTAS: Pergunta[] = [
  { q: 'Tenho energia solar e a conta de energia veio alta. Por quê?', a: 'Nem sempre é defeito. A conta sobe quando o consumo da casa passa da geração (ar-condicionado, chuveiro, visita, obra), quando o saldo de créditos acaba, ou quando CIP e Fio B pesam mais. O certo é cruzar consumo da rede, injeção, autoconsumo e histórico da fatura antes de concluir.', publico: 'cliente', tema: 'Conta e créditos', conferir: 'Compare geração do mês, consumo total da casa e saldo de créditos na fatura.' },
  { q: 'O que são créditos de energia e quando eles vencem?', a: 'Quando o sistema injeta mais do que a casa consome naquele momento, o excedente vira crédito para abater consumo em outro horário ou mês, dentro das regras da geração distribuída. Os créditos têm validade de 60 meses.', publico: 'cliente', tema: 'Conta e créditos', conferir: 'Veja o saldo e o vencimento dos créditos na sua fatura.' },
  { q: 'O que é o Fio B e quanto ele pesa na minha conta?', a: 'É a parcela do custo de uso da rede de distribuição que passou a ser cobrada de forma gradual sobre a energia compensada, pela Lei nº 14.300/2022. O percentual sobe ano a ano na transição; o peso real depende de quanto você injeta e compensa.', publico: 'cliente', tema: 'Conta e créditos', conferir: 'Na fatura, procure a parcela de energia compensada e o custo de disponibilidade.' },
  { q: 'Meu inversor solar está com alarme. O que eu faço primeiro?', a: 'Não abra o equipamento nem mexa em cabos. Anote o código do alarme, fotografe a tela e veja se houve queda de energia na rua. Se houver cheiro de queimado, fumaça ou fogo, ligue 193 primeiro e depois chame a MgS no WhatsApp (88) 98836-0143.', publico: 'cliente', tema: 'Inversor e emergência', conferir: 'Código do alarme, horário e se a rede da rua caiu junto.' },
  { q: 'A geração do meu sistema caiu. É sujeira, sombra ou defeito?', a: 'Pode ser qualquer um dos três, além de mês mais nublado. Sujeira e sombra derrubam a geração aos poucos; defeito costuma derrubar de uma vez ou gerar alarme. Comparar com o mesmo mês do ano anterior ajuda a separar clima de problema.', publico: 'cliente', tema: 'Geração', conferir: 'Histórico de geração, sujeira visível, sombra nova e alarmes no aplicativo.' },
  { q: 'Bateria vale a pena para a minha casa?', a: 'Depende do objetivo: segurar cargas essenciais na queda de energia, aproveitar melhor o excedente ou reduzir consumo no horário caro. Bateria não é obrigatória em sistema comum e o dimensionamento certo começa pelas cargas que você quer manter ligadas.', publico: 'cliente', tema: 'Híbrido e baterias', conferir: 'Quais cargas são essenciais e por quantas horas você quer autonomia.' },
  { q: 'Posso carregar carro elétrico com energia solar?', a: 'Pode, com wallbox instalado com circuito dedicado e proteções adequadas. O consumo do carro entra no dimensionamento: quem carrega todo dia precisa de sistema maior ou de carregar nos horários de geração.', publico: 'cliente', tema: 'Wallbox', conferir: 'Potência do wallbox, quadro elétrico da casa e km rodados por dia.' },
  { q: 'A empresa que instalou meu sistema fechou. Quem assume minha planta?', a: 'Outra empresa pode assumir monitoramento, manutenção e diagnóstico, a chamada planta órfã. O primeiro passo é identificar inversor, módulos e acessos, sem reset de fábrica, para não perder histórico nem garantia.', publico: 'cliente', tema: 'Manutenção', conferir: 'Marca/modelo do inversor, aplicativo de monitoramento e documentos da instalação.' },
  { q: 'Preciso limpar os módulos de quanto em quanto tempo?', a: 'Não há prazo único: depende de poeira, fuligem, folhas e inclinação do telhado. No Cariri, conferir a geração e inspecionar visualmente vale mais que calendário fixo. Limpeza é com segurança, sem subir no telhado por conta própria.', publico: 'cliente', tema: 'Manutenção', conferir: 'Queda de geração sem alarme e sujeira visível nos módulos.' },
  { q: 'Energia solar funciona quando falta energia da rua?', a: 'Sistema comum conectado à rede desliga por segurança, para não energizar a rede durante manutenção. Só sistema híbrido com baterias e configuração própria mantém cargas essenciais ligadas na queda.', publico: 'cliente', tema: 'Híbrido e baterias', conferir: 'Se o seu inversor é comum ou híbrido e se há banco de baterias.' },
  { q: 'Como dimensionar pela conta de energia sem errar a ligação?', a: 'Some o consumo médio de 12 meses, desconte o custo de disponibilidade conforme o tipo de ligação (mono, bi ou trifásico), considere tarifa e crescimento de consumo, e só então converta para potência de pico com a irradiação local.', publico: 'profissional', tema: 'Dimensionamento', conferir: 'Histórico de 12 meses, tipo de ligação e cargas futuras do cliente.' },
  { q: 'Quantos módulos por MPPT sem forçar o inversor?', a: 'Respeite tensão máxima, faixa de MPPT, corrente por entrada e potência máxima CC do datasheet, considerando temperatura: módulo frio sobe a tensão. String fora da faixa perde geração ou bloqueia o inversor.', publico: 'profissional', tema: 'Instalação e strings', conferir: 'Voc corrigido pela temperatura mínima, Isc e limites de cada MPPT.' },
  { q: 'String no chute: quais erros derrubam a geração?', a: 'Misturar módulos diferentes na mesma string, sombra parcial sem estudo, cabo subdimensionado, conector mal crimpado e string fora da faixa do MPPT são os clássicos. Geração baixa sem alarme quase sempre tem causa física mensurável.', publico: 'profissional', tema: 'Instalação e strings', conferir: 'Tensão e corrente de cada string comparadas entre si.' },
  { q: 'Homologação Enel CE reprovada por erro bobo: o que conferir?', a: 'Nome e documento divergentes do cadastro, endereço e unidade consumidora errados, dados do inversor diferentes do projeto, diagrama unifilar incompleto e ART/TRT fora da habilitação estão entre os motivos mais comuns. Conferir documento por documento evita retrabalho.', publico: 'profissional', tema: 'Homologação Enel CE', conferir: 'Cadastro da UC, dados do equipamento e assinatura dentro da habilitação.' },
  { q: 'O que entra no projeto e na TRT dentro da habilitação CRT-02?', a: 'Projeto, memorial, diagrama e responsabilidade técnica devem ficar dentro das atribuições do técnico em eletrotécnica registradas no CRT-02. O que passar da habilitação não se assina: encaminha para o profissional habilitado.', publico: 'profissional', tema: 'Homologação Enel CE', conferir: 'Atribuições registradas e limites de potência/tensão do projeto.' },
  { q: 'Híbrido preparado para bateria futura: o que deixar pronto?', a: 'Inversor híbrido compatível, espaço e ventilação para o banco, quadro de cargas essenciais separado, proteções e cabeamento previstos. Deixar pronto na obra sai muito mais barato que refazer depois.', publico: 'profissional', tema: 'Híbrido e baterias', conferir: 'Compatibilidade inversor-bateria e separação das cargas essenciais.' },
  { q: 'Como diagnosticar inversor com alarme sem trocar peça à toa?', a: 'Leia o código, meça tensão CC das strings, tensão e frequência da rede, isolação e temperatura, nessa ordem. Alarme é sintoma: trocar peça sem medir é chute caro.', publico: 'profissional', tema: 'Inversor e emergência', conferir: 'Código do alarme e medições CC/CA antes de qualquer troca.' },
  { q: 'Termografia: o que ela revela numa planta solar?', a: 'Ponto quente em módulo, conector aquecendo, célula danificada e mau contato aparecem como diferença de temperatura. É diagnóstico sem desmontar, ótimo para manutenção preventiva e laudo com evidência.', publico: 'profissional', tema: 'Manutenção', conferir: 'Diferença térmica entre módulos vizinhos sob sol forte.' },
  { q: 'Wallbox: o que conferir na instalação elétrica antes?', a: 'Capacidade do padrão e do quadro, circuito dedicado, bitola, disjuntor, DR e DPS conforme as normas aplicáveis (NBR 5410 e NBR 17019), além do aterramento. Wallbox não é tomada comum reforçada.', publico: 'profissional', tema: 'Wallbox', conferir: 'Demanda total da casa somada à potência do carregador.' },
  { q: 'Como precificar sem perder margem nem prometer o que não cumpre?', a: 'Preço nasce de cotação viva de kit e frete, mão de obra, material CA avaliado em visita e homologação dentro do preço final. Economia e payback se apresentam com premissas claras, nunca como promessa garantida.', publico: 'profissional', tema: 'Gestão', conferir: 'Cotação atual do fornecedor e premissas escritas na proposta.' },
];

const TRILHAS = [
  ['Fundamentos de elétrica', 'Base para não cair em erro nem em golpe.'],
  ['Dimensionamento solar', 'Conta de energia, consumo, tarifa e ligação.'],
  ['Instalação na prática', 'Módulos, estrutura, inversor, strings e MPPT.'],
  ['Homologação Enel CE', 'Projeto, documentos e TRT dentro da habilitação CRT-02.'],
  ['Sistema híbrido e baterias BESS', 'Autonomia sem promessa de incentivo.'],
  ['Manutenção, diagnóstico e emergência 24h', 'Geração baixa, inversor e segurança.'],
  ['Wallbox e carregador de veículo elétrico', 'Instalação com segurança.'],
];

type QuizItem = { q: string; sim: boolean; exp: string };
const QUIZ: Record<Publico, QuizItem[]> = {
  cliente: [
    { q: 'Energia solar gera à noite?', sim: false, exp: 'À noite a casa usa a rede ou a bateria; o excedente do dia vira crédito.' },
    { q: 'Conta alta com solar sempre é defeito do sistema?', sim: false, exp: 'Consumo da casa acima da geração é a causa mais comum.' },
    { q: 'Sujeira nos módulos derruba a geração?', sim: true, exp: 'Poeira e fuligem reduzem a luz que chega às células.' },
    { q: 'Crédito de energia vence um dia?', sim: true, exp: 'A validade dos créditos é de 60 meses.' },
    { q: 'Bateria é obrigatória em todo sistema solar?', sim: false, exp: 'Sistema comum funciona sem bateria; ela é para autonomia e cargas essenciais.' },
    { q: 'Em incêndio no sistema, primeiro ligo para os Bombeiros 193?', sim: true, exp: 'Segurança primeiro: 193, depois a empresa.' },
    { q: 'Sistema comum continua ligado quando falta energia da rua?', sim: false, exp: 'Ele desliga por segurança; só híbrido com bateria mantém cargas essenciais.' },
    { q: 'O Fio B entra de forma gradual na compensação?', sim: true, exp: 'A Lei nº 14.300/2022 criou uma transição ano a ano.' },
    { q: 'Posso limpar módulo subindo no telhado por conta própria?', sim: false, exp: 'Trabalho em altura e eletricidade exigem profissional e segurança.' },
    { q: 'Outra empresa pode assumir planta de empresa que fechou?', sim: true, exp: 'É a planta órfã: monitoramento e manutenção podem ser assumidos.' },
  ],
  profissional: [
    { q: 'String pode misturar módulos de potências diferentes sem perda?', sim: false, exp: 'O módulo mais fraco limita a string inteira.' },
    { q: 'Módulo frio aumenta a tensão de circuito aberto?', sim: true, exp: 'Voc sobe com temperatura baixa; confira o limite do inversor.' },
    { q: 'Homologação reprova por nome divergente do cadastro?', sim: true, exp: 'Divergência documental é motivo clássico de reprovação.' },
    { q: 'Wallbox pode ligar em tomada comum reforçada?', sim: false, exp: 'Exige circuito dedicado e proteções conforme norma.' },
    { q: 'Termografia encontra conector aquecendo sem desmontar?', sim: true, exp: 'Ponto quente aparece na imagem térmica sob carga.' },
    { q: 'Payback pode ser prometido como garantido ao cliente?', sim: false, exp: 'Apresenta-se com premissas; tarifa e consumo mudam.' },
    { q: 'Custo de disponibilidade depende do tipo de ligação?', sim: true, exp: 'Mono, bi e trifásico têm mínimos diferentes.' },
    { q: 'Reset de fábrica é o primeiro passo numa planta órfã?', sim: false, exp: 'Pode apagar histórico e configurações; primeiro identifique e registre.' },
    { q: 'Híbrido preparado para bateria dispensa quadro de cargas essenciais?', sim: false, exp: 'Separar cargas essenciais é parte do preparo.' },
    { q: 'TRT deve ficar dentro das atribuições do CRT-02?', sim: true, exp: 'Assina-se só dentro da habilitação registrada.' },
  ],
};

const MITOS: { frase: string; verdade: boolean; exp: string }[] = [
  { frase: 'Energia solar zera a conta para sempre.', verdade: false, exp: 'Mito. Restam custo de disponibilidade, CIP e parcelas como o Fio B; consumo acima da geração também cobra.' },
  { frase: 'Módulo gera mesmo em dia nublado, só que menos.', verdade: true, exp: 'Verdade. Gera com luz difusa, em quantidade menor.' },
  { frase: 'Bateria é obrigatória por lei em casa com solar.', verdade: false, exp: 'Mito. Não há obrigação geral para o cliente comum instalar bateria.' },
  { frase: 'Sombra pequena pode derrubar a string inteira.', verdade: true, exp: 'Verdade. Sem estudo de sombreamento, um trecho sombreado limita o conjunto.' },
  { frase: 'Qualquer eletricista pode assinar qualquer projeto solar.', verdade: false, exp: 'Mito. Projeto e TRT/ART exigem habilitação e atribuições compatíveis.' },
  { frase: 'Crédito de energia pode abater consumo de outra unidade do mesmo titular, nas regras da GD.', verdade: true, exp: 'Verdade, dentro das modalidades e regras da geração distribuída.' },
  { frase: 'Inversor com alarme se resolve desligando e ligando até sumir.', verdade: false, exp: 'Mito. Alarme é sintoma; diagnóstico é medir e ler o código.' },
  { frase: 'Homologação aprovada depende de documento conferido, não de sorte.', verdade: true, exp: 'Verdade. Cadastro, projeto e equipamento coerentes evitam reprovação boba.' },
];

const NORMAS: [string, string][] = [
  ['Lei nº 14.300/2022', 'Marco legal da geração distribuída: compensação de créditos e transição do Fio B ano a ano.'],
  ['ANEEL e distribuidora', 'Regras de conexão e compensação; no Ceará, a homologação passa pela Enel CE.'],
  ['Homologação Enel CE', 'Solicitação de acesso, projeto, vistoria e troca do medidor antes de operar injetando.'],
  ['NBR 5410', 'Instalações elétricas de baixa tensão: proteções, condutores e segurança da instalação.'],
  ['NBR 16690', 'Instalações de arranjos fotovoltaicos: lado CC, cabos, proteções e string box.'],
  ['NR-10 e NR-35', 'Segurança em eletricidade e trabalho em altura para quem instala e mantém.'],
  ['CRT-02', 'Registro do técnico em eletrotécnica; projeto e TRT dentro das atribuições habilitadas.'],
];

function Barras({ titulo, dados, unidade }: { titulo: string; dados: [string, number][]; unidade: string }) {
  const max = Math.max(...dados.map((d) => d[1]));
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
      <h4 className="font-bold mb-1">{titulo}</h4>
      <p className="text-xs text-gray-400 mb-4">Dados de exemplo, só para aprender — não é promessa de geração nem de economia.</p>
      <div className="space-y-2">
        {dados.map(([rotulo, valor]) => (
          <div key={rotulo} className="flex items-center gap-2 text-xs">
            <span className="w-20 shrink-0 text-gray-300">{rotulo}</span>
            <div className="flex-1 h-4 rounded bg-white/10 overflow-hidden">
              <div className="h-full bg-amber-500" style={{ width: `${Math.max(4, (valor / max) * 100)}%` }} />
            </div>
            <span className="w-16 shrink-0 text-right text-gray-300">{valor}{unidade}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EducacaoWeb() {
  const [publico, setPublico] = useState<'todos' | Publico>('todos');
  const [tema, setTema] = useState('todos');
  const [busca, setBusca] = useState('');
  const [aberta, setAberta] = useState<number | null>(null);
  const [quizPublico, setQuizPublico] = useState<Publico>('cliente');
  const [respostas, setRespostas] = useState<(boolean | null)[]>(Array(10).fill(null));
  const [mitos, setMitos] = useState<(boolean | null)[]>(Array(MITOS.length).fill(null));
  const [consumo, setConsumo] = useState(500);

  const temas = useMemo(() => Array.from(new Set(PERGUNTAS.map((p) => p.tema))), []);
  const filtradas = PERGUNTAS.filter((p) =>
    (publico === 'todos' || p.publico === publico) &&
    (tema === 'todos' || p.tema === tema) &&
    (p.q + p.a).toLowerCase().includes(busca.toLowerCase()));

  const quiz = QUIZ[quizPublico];
  const respondidas = respostas.filter((r) => r !== null).length;
  const acertos = respostas.filter((r, i) => r !== null && r === quiz[i].sim).length;
  const mitosAcertos = mitos.filter((r, i) => r !== null && r === MITOS[i].verdade).length;

  const trocarQuiz = (p: Publico) => { setQuizPublico(p); setRespostas(Array(10).fill(null)); };

  return (
    <section id="educacao-web" className="scroll-mt-24 py-20 px-6" aria-label="MgS System Solar Educação Web — Sala de Aula Digital">
      <div className="container mx-auto max-w-6xl">
        <p className="text-amber-500 font-bold uppercase tracking-widest text-sm">MgS System Solar Educação Web</p>
        <h2 className="text-3xl md:text-5xl font-extrabold mt-2">Sala de Aula Digital: energia solar, teoria e prática</h2>
        <p className="text-xl md:text-2xl text-amber-400 font-semibold mt-4">“O que ninguém te fala, aqui você aprende.”</p>
        <p className="text-gray-300 mt-4 max-w-3xl">
          Quer aprender energia solar ou tirar a dúvida do dia a dia — conta alta com solar, inversor com alarme,
          homologação Enel Ceará, bateria, wallbox? Cliente final e profissional juntos, com quem instala, mantém
          e homologa em Juazeiro do Norte e no Cariri. Técnico em Eletrotécnica • CRT-02. Confiança é uma conquista.
        </p>
        <p className="mt-6 flex flex-wrap gap-3">
          <a href="#planilhas-gratis" className="px-6 py-3 rounded-full bg-amber-500 text-black font-extrabold">Baixar planilhas grátis</a>
          <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-white/10 font-bold">Aulas grátis no YouTube</a>
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-8">
          <button onClick={() => setPublico('cliente')} className="text-left rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-amber-500 transition">
            <span className="text-2xl font-bold">Sou cliente final</span>
            <span className="block text-gray-300 mt-2">Entender antes de comprar, não cair em golpe e saber o que conferir na conta e no sistema.</span>
          </button>
          <button onClick={() => setPublico('profissional')} className="text-left rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-amber-500 transition">
            <span className="text-2xl font-bold">Sou profissional</span>
            <span className="block text-gray-300 mt-2">Instalar, dimensionar, homologar e diagnosticar com regra, norma e prática de campo.</span>
          </button>
        </div>

        <h3 className="text-2xl font-bold mt-14">Perguntas e respostas de energia solar</h3>
        <div className="flex flex-col md:flex-row gap-3 mt-4">
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar dúvida: conta alta, alarme, bateria…"
            className="flex-1 rounded-full bg-white/10 border border-white/15 px-5 py-3 outline-none focus:border-amber-500" aria-label="Buscar dúvida" />
          <select value={publico} onChange={(e) => setPublico(e.target.value as 'todos' | Publico)}
            className="rounded-full bg-[#112240] border border-white/15 px-5 py-3" aria-label="Filtrar por público">
            <option value="todos">Cliente e profissional</option>
            <option value="cliente">Cliente final</option>
            <option value="profissional">Profissional</option>
          </select>
          <select value={tema} onChange={(e) => setTema(e.target.value)}
            className="rounded-full bg-[#112240] border border-white/15 px-5 py-3" aria-label="Filtrar por tema">
            <option value="todos">Todos os temas</option>
            {temas.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <p className="text-sm text-gray-400 mt-3">{filtradas.length} dúvida(s) encontrada(s)</p>
        <div className="mt-4 space-y-3">
          {filtradas.map((p) => {
            const idx = PERGUNTAS.indexOf(p);
            return (
              <article key={p.q} className="rounded-2xl bg-white/5 border border-white/10">
                <button onClick={() => setAberta(aberta === idx ? null : idx)} className="w-full text-left p-5 font-semibold" aria-expanded={aberta === idx}>
                  {p.q} <span className="text-xs text-amber-500 ml-2">{p.publico === 'cliente' ? 'Cliente final' : 'Profissional'} • {p.tema}</span>
                </button>
                {aberta === idx && (
                  <div className="px-5 pb-5 text-gray-300">
                    <p>{p.a}</p>
                    <p className="mt-3 text-sm"><strong className="text-white">O que conferir:</strong> {p.conferir}</p>
                    <p className="mt-3 flex flex-wrap gap-3">
                      <a className="text-amber-400 underline" href={YOUTUBE} target="_blank" rel="noopener noreferrer">Aula grátis no YouTube @mgssystemsolar</a>
                      <a className="text-amber-400 underline" href={WHATS} target="_blank" rel="noopener noreferrer">Tirar dúvida no WhatsApp (88) 98836-0143</a>
                    </p>
                  </div>
                )}
              </article>
            );
          })}
          {filtradas.length === 0 && <p className="text-gray-300">Nenhuma dúvida com essa busca. <a className="text-amber-400 underline" href={WHATS} target="_blank" rel="noopener noreferrer">Minha dúvida não está aqui — chamar no WhatsApp</a></p>}
        </div>

        <h3 className="text-2xl font-bold mt-14">Dashboard educativo</h3>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <Barras titulo="Consumo da casa x geração solar no dia" unidade="" dados={[['Manhã', 35], ['Meio-dia', 100], ['Tarde', 70], ['Noite', 0]]} />
          <Barras titulo="Escada do Fio B na compensação (% do fio B)" unidade="%" dados={[['2023', 15], ['2024', 30], ['2025', 45], ['2026', 60], ['2027', 75], ['2028', 90]]} />
          <Barras titulo="Geração ao longo do ano no Cariri (relativo)" unidade="" dados={[['Jan–Mar', 78], ['Abr–Jun', 88], ['Jul–Set', 100], ['Out–Dez', 92]]} />
          <Barras titulo="Perda de geração: sujeira e sombra (exemplo)" unidade="%" dados={[['Limpo, sem sombra', 100], ['Poeira leve', 94], ['Sujeira forte', 85], ['Sombra parcial', 70]]} />
          <Barras titulo="O que a bateria segura na queda (exemplo)" unidade="h" dados={[['Iluminação', 10], ['Geladeira', 6], ['Internet e TV', 8], ['Ar-condicionado', 2]]} />
          <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
            <h4 className="font-bold mb-1">Dimensionamento educativo</h4>
            <p className="text-xs text-gray-400 mb-4">Estimativa para aprender. Número real só com sua conta de energia e visita técnica.</p>
            <label className="text-sm text-gray-300">Consumo médio: <strong className="text-white">{consumo} kWh/mês</strong>
              <input type="range" min={100} max={2000} step={50} value={consumo} onChange={(e) => setConsumo(Number(e.target.value))} className="w-full mt-2" />
            </label>
            <p className="mt-3 text-gray-300">Sistema aproximado: <strong className="text-amber-400">{(consumo / 145).toFixed(1).replace('.', ',')} kWp</strong> (ordem de grandeza no Cariri, antes de descontar custo de disponibilidade e perdas).</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-14">Teste rápido MgS — nota de 0 a 10</h3>
        <p className="text-gray-300 mt-2">Responda sim ou não. No fim: nota, acertos, erros e a explicação de cada um. Teste de aprendizado, não é habilitação profissional.</p>
        <div className="flex gap-3 mt-4">
          <button onClick={() => trocarQuiz('cliente')} className={`px-5 py-2 rounded-full font-bold ${quizPublico === 'cliente' ? 'bg-amber-500 text-black' : 'bg-white/10'}`}>Cliente final</button>
          <button onClick={() => trocarQuiz('profissional')} className={`px-5 py-2 rounded-full font-bold ${quizPublico === 'profissional' ? 'bg-amber-500 text-black' : 'bg-white/10'}`}>Profissional</button>
        </div>
        <ol className="mt-5 space-y-3">
          {quiz.map((item, i) => (
            <li key={item.q} className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <p className="font-semibold">{i + 1}. {item.q}</p>
              <div className="flex gap-3 mt-3">
                {[true, false].map((v) => (
                  <button key={String(v)} onClick={() => setRespostas(respostas.map((r, j) => (j === i ? v : r)))}
                    className={`px-5 py-2 rounded-full font-bold ${respostas[i] === v ? 'bg-amber-500 text-black' : 'bg-white/10'}`}>{v ? 'Sim' : 'Não'}</button>
                ))}
              </div>
              {respostas[i] !== null && (
                <p className={`mt-3 text-sm ${respostas[i] === item.sim ? 'text-green-400' : 'text-red-400'}`}>
                  {respostas[i] === item.sim ? 'Acertou. ' : 'Errou. '}<span className="text-gray-300">{item.exp}</span>
                </p>
              )}
            </li>
          ))}
        </ol>
        {respondidas === 10 ? (
          <div className="mt-5 rounded-2xl bg-amber-500/15 border border-amber-500/40 p-6">
            <p className="text-2xl font-extrabold">Nota {acertos}/10 — {acertos} acerto(s), {10 - acertos} erro(s)</p>
            <p className="text-gray-200 mt-2">{acertos >= 7 ? 'Muito bem. Próximo nível: as trilhas e os cursos MgS.' : 'Sem vergonha: reveja as explicações acima e faça a trilha do tema. É assim que aprende.'}</p>
            <button onClick={() => setRespostas(Array(10).fill(null))} className="mt-4 px-5 py-2 rounded-full bg-amber-500 text-black font-bold">Refazer o teste</button>
          </div>
        ) : <p className="text-sm text-gray-400 mt-4">{respondidas} de 10 respondidas</p>}

        <h3 className="text-2xl font-bold mt-14">Você sabe sobre energia solar? Verdades e mitos</h3>
        <div className="mt-4 space-y-3">
          {MITOS.map((m, i) => (
            <div key={m.frase} className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <p className="font-semibold">{m.frase}</p>
              <div className="flex gap-3 mt-3">
                <button onClick={() => setMitos(mitos.map((r, j) => (j === i ? true : r)))} className={`px-5 py-2 rounded-full font-bold ${mitos[i] === true ? 'bg-amber-500 text-black' : 'bg-white/10'}`}>Verdade</button>
                <button onClick={() => setMitos(mitos.map((r, j) => (j === i ? false : r)))} className={`px-5 py-2 rounded-full font-bold ${mitos[i] === false ? 'bg-amber-500 text-black' : 'bg-white/10'}`}>Mito</button>
              </div>
              {mitos[i] !== null && <p className={`mt-3 text-sm ${mitos[i] === m.verdade ? 'text-green-400' : 'text-red-400'}`}>{mitos[i] === m.verdade ? 'Acertou. ' : 'Errou. '}<span className="text-gray-300">{m.exp}</span></p>}
            </div>
          ))}
        </div>
        {mitos.every((r) => r !== null) && <p className="mt-4 font-bold">Verdades e mitos: {mitosAcertos} de {MITOS.length} acertos.</p>}

        <h3 className="text-2xl font-bold mt-14">Regras e normas que regem o setor</h3>
        <p className="text-gray-300 mt-2">Em linguagem simples, sem copiar texto de norma e sem promessa de benefício fiscal ou de aprovação.</p>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          {NORMAS.map(([nome, texto]) => (
            <div key={nome} className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <h4 className="font-bold text-amber-400">{nome}</h4><p className="text-gray-300 mt-1">{texto}</p>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mt-14">7 trilhas da Sala de Aula</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {TRILHAS.map(([nome, texto], i) => (
            <a key={nome} href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-amber-500 transition">
              <p className="text-amber-500 font-bold">Trilha {i + 1}</p>
              <h4 className="font-bold mt-1">{nome}</h4>
              <p className="text-gray-300 mt-1">{texto}</p>
              <p className="text-sm text-amber-400 mt-3">Aulas grátis no YouTube →</p>
            </a>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-white/5 border border-white/10 p-6">
          <h3 className="text-2xl font-bold">Série de vídeos “Você sabe sobre energia solar?”</h3>
          <p className="text-gray-300 mt-2">
            Um vídeo só de perguntas, outro vídeo só de respostas. Você comenta sua nota, volta para conferir
            e cai aqui na Sala de Aula para fazer o teste completo. Da página para o YouTube, do YouTube para a
            página — e todo o ecossistema MgS girando junto: Instagram, Facebook, Canal do WhatsApp, Google e cursos.
          </p>
          <p className="flex flex-wrap gap-3 mt-4">
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="px-5 py-2 rounded-full bg-amber-500 text-black font-bold">YouTube @mgssystemsolar</a>
            <a href="https://www.instagram.com/mgssystemsolar/" target="_blank" rel="noopener noreferrer" className="px-5 py-2 rounded-full bg-white/10 font-bold">Instagram</a>
            <a href="https://www.facebook.com/mgssystemsolar" target="_blank" rel="noopener noreferrer" className="px-5 py-2 rounded-full bg-white/10 font-bold">Facebook</a>
            <a href="https://whatsapp.com/channel/0029VbEO3YOC6Zvdj2QW4t00" target="_blank" rel="noopener noreferrer" className="px-5 py-2 rounded-full bg-white/10 font-bold">Canal do WhatsApp</a>
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-red-500/10 border border-red-500/40 p-6">
          <p className="font-bold">Emergência com inversor ou módulos, 24h: WhatsApp da empresa (88) 98836-0143.</p>
          <p className="text-gray-200 mt-1">Se houver fogo ou fumaça, ligue primeiro para os Bombeiros: <strong>193</strong>.</p>
          <a href={WHATS} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-6 py-3 rounded-full bg-amber-500 text-black font-bold">Minha dúvida não está aqui</a>
        </div>
      </div>
    </section>
  );
}
