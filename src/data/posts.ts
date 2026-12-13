/**
 * Posts do Blog/Notícias da MgS System Solar.
 *
 * Como a rotina seg/qua/sex adiciona um post novo:
 * 1. Copie um objeto existente e cole no TOPO da lista `posts`.
 * 2. Troque slug (único, sem acento/espaço), título, categoria, dateISO
 *    (formato AAAA-MM-DD), imagem, resumo, corpo, palavras-chave e CTA.
 * 3. Não precisa mexer em nenhum componente: a seção ordena do mais novo
 *    para o mais antigo e mostra os mais recentes automaticamente.
 *
 * Regras de conteúdo: sem preço, promoção, promessa de economia/resultado
 * nem cliente identificável. CTA sempre para o WhatsApp oficial.
 */
export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  /** Data de publicação em ISO: AAAA-MM-DD */
  dateISO: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  /** Corpo do artigo, um item por parágrafo. */
  body: string[];
  keywords: string[];
  city?: string;
  ctaLabel: string;
  /** Mensagem pré-preenchida do WhatsApp oficial (88) 98836-0143. */
  ctaMessage: string;
}

export const posts: BlogPost[] = [
  {
    slug: 'novas-regras-energia-solar-2026-lei-14300',
    title: 'Novas regras da Energia Solar em 2026: O que muda?',
    category: 'Legislação',
    dateISO: '2026-03-05',
    image:
      'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Painéis solares em campo aberto',
    excerpt:
      'Entenda como a Lei 14.300 impacta os novos projetos de energia solar no Brasil e o que avaliar antes de contratar.',
    body: [
      'A Lei 14.300 é o marco legal da microgeração e da minigeração distribuída no Brasil. Ela define as regras para quem gera a própria energia e injeta o excedente na rede da concessionária, recebendo créditos para compensar o consumo.',
      'Para projetos novos, o ponto central é entender como os créditos são compensados e quais custos de uso da rede entram na conta ao longo do tempo. Isso muda a estimativa de economia de cada sistema e precisa entrar no dimensionamento desde o início, sem promessa genérica.',
      'Antes de contratar, peça uma simulação com as premissas abertas: consumo médio, tipo de ligação, tarifa considerada, geração estimada e regras de compensação aplicadas ao seu caso. Com esses números na mesa, a decisão fica técnica, e não baseada em promessa.',
      'Se você está em Juazeiro do Norte, Crato, Barbalha, Missão Velha ou Milagres e quer entender como as regras atuais afetam o seu projeto, fale com a MgS System Solar no WhatsApp e envie sua conta de energia para uma análise.',
    ],
    keywords: ['Lei 14.300', 'energia solar', 'geração distribuída', 'homologação'],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Analisar meu caso no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Li o artigo sobre as regras da energia solar e quero analisar meu caso. Meu consumo médio é de ___ kWh/mês e moro em ___.',
  },
  {
    slug: 'manutencao-preventiva-limpeza-paineis-cariri',
    title: 'Manutenção Preventiva: Garantindo a eficiência do seu sistema',
    category: 'Dicas',
    dateISO: '2026-02-28',
    image:
      'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Técnico inspecionando painéis solares',
    excerpt:
      'Poeira e sujeira sobre os módulos reduzem a geração. Saiba como pensar a frequência de limpeza e inspeção para a região do Cariri.',
    body: [
      'Painel sujo gera menos. Poeira, fuligem, folhas e dejetos sobre os módulos bloqueiam parte da luz e derrubam a geração do sistema de forma gradual, muitas vezes sem o dono perceber no dia a dia.',
      'No Cariri, com período seco longo e muita poeira, vale acompanhar a geração pelo aplicativo do inversor e comparar meses parecidos. Queda persistente sem mudança de clima é sinal de inspeção: sujeira, sombreamento novo, conector ou algum módulo com problema.',
      'A limpeza deve ser feita com segurança, sem subir no telhado sem equipamento e sem usar produto abrasivo nos módulos. Aproveite a visita para inspeção visual de cabos, conectores, estrutura e do inversor, que é onde a maioria dos problemas aparece primeiro.',
      'Se o seu sistema está gerando menos do que antes ou o inversor apresenta alarme, chame a MgS System Solar no WhatsApp. Atendemos Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres, com urgência 24h para inversores e módulos.',
    ],
    keywords: ['manutenção solar', 'limpeza de painéis', 'inversor', 'Cariri'],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Pedir manutenção no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Meu sistema solar precisa de manutenção/inspeção. Moro em ___ e o problema é: ___.',
  },
  {
    slug: 'energia-solar-cariri-potencial-vantagens',
    title: 'Energia Solar no Cariri: Potencial e Vantagens',
    category: 'Regional',
    dateISO: '2026-02-15',
    image:
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Painéis solares sob céu ensolarado',
    excerpt:
      'Entenda como a irradiação do Cariri influencia o dimensionamento e a geração estimada de um sistema fotovoltaico.',
    body: [
      'O Cariri tem sol forte o ano todo, e isso influencia diretamente o dimensionamento: com boa irradiação, um sistema bem projetado gera mais energia por módulo instalado do que em regiões com menos sol.',
      'Mas irradiação sozinha não dimensiona sistema. O projeto precisa considerar consumo real, tipo de ligação, área e orientação do telhado, sombreamento, perdas do sistema e o consumo mínimo que não é compensável na conta.',
      'É por isso que dois imóveis com a mesma conta podem receber sistemas de tamanhos diferentes. O dimensionamento correto evita tanto o sistema pequeno, que não cobre o consumo, quanto o grande demais, que gera crédito sem uso.',
      'Quer saber o tamanho certo para a sua casa ou empresa em Juazeiro do Norte, Crato, Barbalha, Missão Velha ou Milagres? Envie sua conta de energia para a MgS System Solar no WhatsApp e receba a análise do seu caso.',
    ],
    keywords: ['energia solar no Cariri', 'dimensionamento', 'Juazeiro do Norte', 'Crato'],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Pedir dimensionamento no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Quero um dimensionamento de energia solar. Meu consumo médio é de ___ kWh/mês e moro em ___.',
  },
];

/** Posts ordenados do mais novo para o mais antigo. */
export const sortedPosts: BlogPost[] = [...posts].sort((a, b) =>
  b.dateISO.localeCompare(a.dateISO),
);

export function formatPostDate(dateISO: string): string {
  const date = new Date(`${dateISO}T12:00:00Z`);
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
