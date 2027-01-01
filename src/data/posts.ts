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
import { manutencaoPreventivaAntesDepois } from '../assets/manutencaoPreventiva';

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
    slug: 'planilhas-gratis-energia-solar-hibrido-bess-normas-eletricas',
    title:
      'Planilhas grátis de energia solar: sistema híbrido, baterias BESS e normas elétricas',
    category: 'Planilhas grátis e educação',
    dateISO: '2027-01-01',
    image:
      'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Técnico inspecionando sistema de energia solar',
    excerpt:
      'Baixe sem cadastro as planilhas gratuitas da MgS System Solar: dimensionamento de sistema híbrido e baterias BESS e normas elétricas e solares na prática, com Sala de Aula Digital e teste com nota.',
    body: [
      '2027 começa sem chute. A MgS System Solar liberou duas planilhas gratuitas para quem quer conferir dimensionamento e norma antes da obra: dimensionamento de sistema híbrido e baterias BESS e normas elétricas e solares na prática. O download é sem cadastro, na seção Planilhas Grátis desta página.',
      'A planilha de sistema híbrido e baterias ajuda a organizar cargas prioritárias, autonomia desejada e capacidade do banco de baterias, em vez de dimensionar no chute. Bateria que não segura a carga essencial na falta de energia é retrabalho: a conta vem antes da compra.',
      'A planilha de normas elétricas e solares reúne na prática os pontos de conferência que mais aparecem em campo, para o integrador e para o cliente entenderem o que deve ser verificado em projeto e instalação. Norma citada e dado conferido valem mais que opinião.',
      'Na mesma página você entra na Sala de Aula Digital, faz o teste com nota de 0 a 10 e confere onde está o seu conhecimento. Aprender de verdade é o caminho: o que ninguém te fala, aqui você aprende.',
      'Quer que a MgS confira o seu dimensionamento fotovoltaico? Fale no WhatsApp da empresa (88) 98836-0143. Atendimento em Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres: projeto, instalação, homologação Enel CE, manutenção, sistema híbrido com baterias e wallbox.',
    ],
    keywords: [
      'planilhas grátis energia solar',
      'dimensionamento sistema híbrido baterias BESS',
      'normas elétricas e solares',
      'Sala de Aula Digital MgS',
      'energia solar Juazeiro do Norte',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Quero as planilhas grátis',
    ctaMessage:
      'Quero baixar as planilhas grátis da MgS',
  },
  {
    slug: 'homologacao-sistema-solar-enel-juazeiro-do-norte-cariri',
    title:
      'Homologação de sistema solar na Enel em Juazeiro do Norte: por que regularizar e como funciona',
    category: 'Homologação e projeto',
    dateISO: '2026-12-30',
    image:
      'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Técnico inspecionando sistema de energia solar',
    excerpt:
      'Sistema instalado sem homologação não gera crédito direito e pode dar dor de cabeça. Entenda o que é a homologação junto à Enel, o que ela regulariza e como a MgS cuida do projeto no Cariri.',
    body: [
      'Seu sistema já está homologado na Enel? Muita gente instala as placas, liga o inversor e acha que está tudo resolvido. Não está: sem homologação, o sistema não está regularizado junto à distribuidora, a energia injetada na rede não vira crédito direito na conta e a situação pode gerar dor de cabeça com a concessionária.',
      'Homologar é o processo de aprovar o sistema de microgeração junto à Enel: projeto elétrico, documentos do responsável técnico, dados dos equipamentos e conferência da instalação. É esse processo que autoriza o sistema a injetar energia na rede e compensar o consumo com créditos, dentro das regras vigentes de geração distribuída.',
      'Sinais de que vale conferir sua situação: você não sabe se a empresa que instalou concluiu o processo; a conta não mostra créditos de energia injetada; o sistema foi ampliado ou trocou de inversor depois da aprovação original; ou a empresa que instalou fechou e ninguém acompanhou a regularização. Ampliação e troca de equipamento também precisam estar refletidas no processo.',
      'Na MgS System Solar, o projeto e a homologação são tratados com conferência documento por documento, com responsável técnico em eletrotécnica (CRT-02), atendendo Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres. Sem promessa milagrosa de prazo ou aprovação: processo certo, dado conferido e acompanhamento até a conclusão.',
      'Perguntas frequentes: Posso homologar sistema instalado por outra empresa? Sim, depois de conferir a instalação e a documentação dos equipamentos. Sistema sem homologação gera economia? Ele pode reduzir o consumo instantâneo, mas sem regularização a injeção não é compensada direito e há risco de notificação. O que preciso para começar? Conta de energia recente e, se tiver, nota e dados dos equipamentos instalados.',
      'Quer regularizar ou só conferir se está tudo certo? Fale com a MgS System Solar no WhatsApp (88) 98836-0143 e informe sua cidade.',
    ],
    keywords: [
      'homologação energia solar Enel',
      'homologação sistema solar Juazeiro do Norte',
      'regularizar sistema fotovoltaico Cariri',
      'projeto solar homologado',
      'créditos energia injetada',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Regularizar meu sistema',
    ctaMessage:
      'Olá, MgS! Quero conferir/regularizar a homologação do meu sistema solar na Enel.',
  },
  {
    slug: 'inversor-parou-alarme-emergencia-24-horas-cariri',
    title:
      'Inversor solar com alarme em Juazeiro do Norte: o que fazer e quando chamar emergência 24h',
    category: 'Emergência e manutenção',
    dateISO: '2026-12-28',
    image:
      'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Técnico inspecionando sistema de energia solar',
    excerpt:
      'Alarme no inversor, geração zerada ou cheiro de queimado pedem cuidado: veja o que observar sem mexer no equipamento, quando ligar 193 e como funciona o plantão 24 horas da MgS no Cariri.',
    body: [
      'Inversor parou ou deu alarme? Não mexe sem saber. O alarme é o equipamento avisando que algo saiu do normal: pode ser falha de rede, proteção atuando, aquecimento, problema de conexão ou defeito interno. Ignorar o aviso por dias significa sistema parado e, em alguns casos, risco crescendo sem ninguém ver.',
      'Falha elétrica em sistema fotovoltaico pode virar incêndio. Conector frouxo, cabo danificado e aquecimento anormal em módulo ou inversor geram ponto quente. Se houver fogo, fumaça ou cheiro forte de queimado, a prioridade é a segurança das pessoas: acione primeiro o Corpo de Bombeiros pelo 193 e afaste-se do local.',
      'Passado o risco imediato, o que ajuda o diagnóstico é informação: fotografe a mensagem ou o código de erro no visor ou no aplicativo, anote o horário em que o alarme apareceu e observe se há disjuntor desarmado, ruído estranho ou sinal visível de aquecimento. Não abra o inversor nem mexa em cabos e conectores: os módulos geram tensão contínua enquanto há luz do sol, mesmo com o sistema desligado da rede.',
      'A MgS System Solar atende urgência e emergência 24 horas para diagnóstico e reparo de inversores e sistemas fotovoltaicos em Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres, inclusive sistemas instalados por outra empresa. O atendimento começa pelo diagnóstico da causa, com conferência de conexões e proteções e, quando indicado, análise termográfica para enxergar aquecimento que o olho não vê.',
      'Perguntas frequentes: Posso só desligar e ligar o inversor? Reiniciar sem entender a causa pode apagar o registro do erro e, se a falha for de conexão ou aquecimento, o problema volta. Fotografe o erro antes de qualquer tentativa e fale com a assistência. O plantão funciona de madrugada e fim de semana? Sim, o regime de urgência e emergência é 24 horas para falhas em inversores e módulos.',
      'Inversor com alarme agora? Fale com a MgS System Solar no WhatsApp (88) 98836-0143, informe sua cidade e envie a foto do erro. Em incêndio, ligue 193 primeiro.',
    ],
    keywords: [
      'inversor solar com alarme',
      'emergência energia solar 24 horas',
      'reparo de inversor Juazeiro do Norte',
      'manutenção solar no Cariri',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Chamar emergência 24h no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Meu inversor deu alarme / parou. Moro em ___ e o erro que aparece é: ___.',
  },
  {
    slug: 'wallbox-tomada-comum-extensao-juazeiro-do-norte-cariri',
    title:
      'Carro elétrico na tomada comum em Juazeiro do Norte? O risco da extensão e o circuito do wallbox',
    category: 'Wallbox e carregador EV',
    dateISO: '2026-12-25',
    image:
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Carro elétrico conectado a carregador wallbox',
    excerpt:
      'Carregar o carro elétrico na tomada comum, com extensão, parece prático, mas a recarga é carga contínua por horas e pode aquecer cabo, tomada e conexão. Entenda por que o wallbox pede circuito dedicado, DR/DPS e aterramento conforme a NBR 17019.',
    body: [
      'Feliz Natal, Cariri. A dica de hoje é de segurança para quem já tem, ou está pensando em ter, carro elétrico: carregar na tomada comum da garagem, ainda mais com extensão, parece a solução mais simples, mas é justamente aí que mora o risco.',
      'A recarga de um veículo elétrico não é igual a ligar um aparelho qualquer por alguns minutos. É carga contínua, por horas seguidas. Cabo fino, extensão enrolada, tomada antiga ou conexão frouxa esquentam nesse regime, e aquecimento em instalação elétrica é sinal de alerta: pode danificar a tomada, o cabo e, no limite, virar risco de incêndio.',
      'O wallbox resolve isso do jeito certo: circuito dedicado, dimensionado para a potência do carregador e para a rede da casa ou da empresa, com proteções adequadas, como DR e DPS, aterramento conferido e instalação conforme a NBR 17019, a norma que trata da instalação de pontos de recarga de veículos elétricos.',
      'Antes de instalar, vale conferir alguns pontos: a capacidade do quadro e da ligação (monofásica, bifásica ou trifásica), a distância entre o quadro e a vaga, o caminho do cabo e, em condomínio, a autorização e a forma de medição. É essa avaliação que define qual carregador faz sentido para o seu uso, sem promessa de tempo de recarga fechado, porque ele depende da potência do equipamento, da rede e da bateria do veículo.',
      'Quem já tem energia solar pode ainda integrar o wallbox ao sistema fotovoltaico, carregando o carro com a energia gerada no próprio telhado durante o dia. O dimensionamento dessa integração é feito caso a caso, a partir do consumo da casa e do uso do veículo.',
      'A MgS System Solar vende e instala wallbox em Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres, com avaliação do quadro, circuito dedicado e proteções conferidas na entrega. Também atendemos urgência e emergência 24 horas para falhas em inversores e sistemas fotovoltaicos; em caso de incêndio, acione primeiro o Corpo de Bombeiros pelo 193.',
      'Quer instalar um carregador com segurança na sua casa ou empresa? Fale com a MgS System Solar no WhatsApp (88) 98836-0143 e informe sua cidade e o modelo do veículo.',
    ],
    keywords: [
      'wallbox Juazeiro do Norte',
      'carregador carro elétrico Cariri',
      'instalar wallbox NBR 17019',
      'carro elétrico tomada comum risco',
      'circuito dedicado wallbox',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Pedir avaliação de wallbox no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Quero uma avaliação para instalar wallbox/carregador de carro elétrico. Moro em ___.',
  },
  {
    slug: 'inversor-solar-sem-ventilacao-juazeiro-do-norte-cariri',
    title:
      'Inversor solar sem ventilação em Juazeiro do Norte: abafado, ele perde vida útil',
    category: 'Autoridade técnica',
    dateISO: '2026-12-21',
    image:
      'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Técnico inspecionando sistema de energia solar',
    excerpt:
      'Caixa fechada, sol direto e poeira acumulada fazem o inversor esquentar, reduzir o rendimento e falhar antes da hora. Veja o que conferir sem abrir o equipamento.',
    body: [
      'Inversor abafado perde vida útil. O equipamento converte a energia dos módulos e, nesse trabalho, gera calor: ele precisa de espaço livre ao redor para dissipar esse calor e funcionar dentro da faixa prevista pelo fabricante. Quando fica preso em caixa fechada, encostado em parede quente, sob sol direto ou coberto de poeira, a temperatura interna sobe.',
      'Com calor excessivo, o inversor pode reduzir a potência para se proteger, apresentar alarmes recorrentes ou desligar nos horários de maior geração — justamente quando o sistema deveria entregar mais. Repetido por meses, esse esforço encurta a vida útil dos componentes internos.',
      'O que você pode conferir sem mexer em nada elétrico: se há espaço livre ao redor do equipamento, se algo foi encostado ou guardado junto dele, se o local pega sol direto nas horas mais quentes e se há poeira acumulada sobre a carcaça e nas aberturas de ventilação. Não abra o inversor, não remova tampas e não mexa em cabos ou conectores: há tensão dos módulos mesmo com o sistema desligado da rede.',
      'Se o aplicativo mostra alarme de temperatura, queda de geração nos horários de pico ou desligamentos repetidos, o caminho é diagnóstico técnico: conferência do local de instalação, da ventilação, das conexões e do histórico de alarmes, com correção do que estiver fora do previsto para o equipamento.',
      'Perguntas frequentes: Posso só colocar um ventilador apontado para o inversor? Isso não corrige instalação abafada e pode mascarar o problema. O certo é avaliar o local, os afastamentos e a causa do aquecimento. Posso limpar a poeira com pano úmido? Não jogue água nem passe pano úmido em equipamento elétrico. Poeira acumulada e ventilação obstruída são itens de manutenção técnica.',
      'Quer uma avaliação do seu sistema? Fale com a MgS System Solar no WhatsApp (88) 98836-0143. Atendemos Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres, com urgência e emergência 24 horas para falhas em inversores e módulos. Em caso de incêndio, acione primeiro o Corpo de Bombeiros pelo 193.',
    ],
    keywords: [
      'inversor solar sem ventilação',
      'inversor esquentando',
      'manutenção de inversor Juazeiro do Norte',
      'alarme de temperatura inversor',
      'manutenção solar no Cariri',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Avaliar meu inversor no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Li o artigo sobre inversor sem ventilação e quero uma avaliação do meu sistema. Moro em ___ e o inversor apresenta: ___.',
  },
  {
    slug: 'limpeza-placas-solares-juazeiro-do-norte-cariri',
    title:
      'Limpeza de placas solares em Juazeiro do Norte: placa suja gera menos energia',
    category: 'Manutenção e limpeza',
    dateISO: '2026-12-18',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Módulos fotovoltaicos em telhado durante limpeza e manutenção',
    excerpt:
      'Poeira e sujeira acumuladas nos módulos derrubam a geração sem o dono perceber. Veja os sinais de que seu sistema precisa de limpeza e por que esse serviço pede técnica e segurança no Cariri.',
    body: [
      'Placa suja gera menos. Simples assim. No Cariri, com período seco longo e muita poeira no ar, os módulos fotovoltaicos acumulam sujeira mês após mês, e a geração cai aos poucos — tão aos poucos que muita gente só percebe quando a conta de energia sobe e os créditos diminuem.',
      'Os sinais mais comuns são geração menor que a de meses parecidos no monitoramento, conta de energia subindo mesmo com sol forte e sujeira visível sobre o vidro dos módulos: poeira, fuligem, folhas, dejetos de pássaros e manchas que a chuva sozinha não remove.',
      'A limpeza profissional não é só jogar água. É trabalho em telhado, com risco de queda, e sobre um sistema que gera energia elétrica enquanto há luz do sol. Por isso a MgS System Solar faz a limpeza com técnica e segurança, aproveitando a visita para olhar o estado geral dos módulos, da estrutura e das conexões visíveis — problema pequeno descoberto cedo custa menos que falha grande depois.',
      'Não existe um calendário único que sirva para todo sistema: a necessidade depende do local, da poeira ao redor, da inclinação dos módulos e do que o monitoramento mostra. Quem acompanha a geração percebe a queda e chama a manutenção na hora certa, em vez de esperar o prejuízo aparecer na conta.',
      'Se o seu sistema está gerando menos que antes, ou você não lembra quando foi a última limpeza e manutenção, chama a MgS System Solar. Atendemos Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres com manutenção, limpeza de módulos, diagnóstico de inversor e plantão de urgência e emergência 24 horas para falhas em inversores e sistemas fotovoltaicos.',
    ],
    keywords: [
      'limpeza de placas solares Juazeiro do Norte',
      'manutenção sistema solar Cariri',
      'placa solar suja gera menos',
      'limpeza de módulos fotovoltaicos',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Pedir avaliação no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Meu sistema solar pode estar precisando de limpeza/manutenção. Quero uma avaliação.',
  },
  {
    slug: 'planta-solar-orfa-juazeiro-do-norte-empresa-fechou',
    title:
      'Planta solar órfã em Juazeiro do Norte: a empresa que instalou fechou, e agora?',
    category: 'Manutenção e monitoramento',
    dateISO: '2026-12-16',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Módulos fotovoltaicos instalados em telhado sob sol forte',
    excerpt:
      'A empresa que instalou seu sistema fotovoltaico fechou, você perdeu o acesso ao monitoramento e a geração caiu? Veja como recuperar o acesso junto ao fabricante, limpar e inspecionar os módulos e voltar a acompanhar a geração.',
    body: [
      'Planta órfã é o nome que damos ao sistema solar cuja empresa instaladora fechou ou sumiu: o dono fica sem suporte, muitas vezes sem acesso ao aplicativo de monitoramento, e sem saber se a geração que aparece na conta está certa. No Cariri, a MgS System Solar atende esse caso em Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres, assumindo manutenção e monitoramento de sistemas instalados por outra empresa.',
      'Um atendimento recente resume o problema, sem identificar cliente nem local: a empresa que instalou havia fechado, o cliente estava sem acesso ao monitoramento e os módulos estavam muito sujos. No momento da visita, um inversor de 6 kW gerava só 2,2 kW. Fizemos a limpeza dos módulos e assumimos a manutenção e o monitoramento da planta, incluindo a regularização do acesso à geração junto ao fabricante.',
      'O primeiro passo é recuperar o acesso ao monitoramento. Em geral, isso é feito junto ao fabricante do inversor, com os dados do equipamento e do proprietário, para transferir ou recriar o acesso à planta no aplicativo. Sem monitoramento, ninguém percebe queda de geração, alarme ou inversor parado — o prejuízo aparece só na conta de energia, meses depois.',
      'O segundo passo é inspecionar o sistema como ele está hoje: limpeza dos módulos quando há sujeira acumulada, inspeção visual de módulos, estrutura, cabos e conectores, conferência das proteções e do inversor, incluindo alarmes e histórico. Quando indicado, a análise termográfica ajuda a enxergar ponto quente e conexão aquecendo, que o olho não vê.',
      'Sujeira acumulada merece atenção especial no Cariri, com período seco longo e muita poeira. Módulo muito sujo bloqueia parte da luz e derruba a geração de forma gradual: o sistema continua funcionando, mas entrega menos do que poderia. A limpeza deve ser feita com método adequado, sem produto abrasivo e sem subir no telhado sem equipamento e treinamento.',
      'Também vale conferir a parte documental: projeto e homologação junto à concessionária, dados do inversor e dos módulos e quem responde tecnicamente pelo sistema hoje. Se algo precisar ser regularizado, isso é levantado na visita e orientado caso a caso, sem promessa genérica.',
      'Perguntas frequentes: Vocês assumem sistema instalado por outra empresa? Sim, esse é justamente o atendimento de planta órfã: manutenção, limpeza, inspeção e monitoramento. E se eu não tiver mais nenhum documento da instalação? Traga o que tiver — conta de energia, fotos do inversor e dos módulos já ajudam a começar o levantamento.',
      'Perdi o acesso ao aplicativo, tem como recuperar? Na maioria dos casos, o acesso é regularizado junto ao fabricante do inversor, com os dados do equipamento e do proprietário. O caminho exato depende da marca e do que ficou registrado na instalação original.',
      'A geração caiu e eu não sei por quê, por onde começar? Pelo monitoramento e pela inspeção: sujeira, sombra nova, conector, módulo ou inversor com problema aparecem no diagnóstico, em vez de troca de peça no achismo.',
      'Se a empresa que instalou seu sistema sumiu, ou sua geração caiu e você não sabe por quê, fale com a MgS System Solar no WhatsApp (88) 98836-0143. Atendemos Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres, com urgência e emergência 24 horas para falhas em inversores e módulos. Em caso de incêndio, acione primeiro o Corpo de Bombeiros pelo 193.',
    ],
    keywords: [
      'planta solar órfã',
      'empresa de energia solar fechou',
      'recuperar acesso monitoramento inversor',
      'manutenção sistema solar Juazeiro do Norte',
      'limpeza de módulos fotovoltaicos',
      'manutenção solar no Cariri',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Assumir minha planta no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Li o artigo sobre planta solar órfã. A empresa que instalou meu sistema fechou/sumiu e preciso de manutenção e monitoramento. Moro em ___.',
  },
  {
    slug: 'emergencia-inversor-solar-24-horas-juazeiro-do-norte-cariri',
    title:
      'Inversor solar parou em Juazeiro do Norte? Emergência 24 horas no Cariri: o que fazer',
    category: 'Emergência e manutenção',
    dateISO: '2026-12-15',
    image:
      'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Técnico inspecionando painéis solares',
    excerpt:
      'Inversor parado, alarme ou geração zerada não é só prejuízo na conta: falha elétrica em sistema fotovoltaico pode virar risco de incêndio. Veja o que observar, o que não fazer e quando chamar a emergência 24 horas da MgS System Solar.',
    body: [
      'Se o inversor parou, o aplicativo mostra alarme ou a geração caiu a zero em pleno sol, o sistema está pedindo diagnóstico — não espera. A MgS System Solar atende urgência e emergência 24 horas para diagnóstico e reparo de inversores e sistemas fotovoltaicos em Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres.',
      'Por que a pressa importa: conector frouxo, cabo danificado, aquecimento anormal em módulo ou inversor e falha de proteção podem evoluir para ponto quente e, no limite, incêndio. Quanto antes a causa é identificada, menor o risco e menor o tempo com o sistema parado.',
      'O que você pode observar antes de chamar: a mensagem ou o código de erro no visor/aplicativo do inversor, se há cheiro de queimado, ruído estranho, disjuntor desarmado ou sinal visível de aquecimento. Anote ou fotografe o erro — isso acelera o diagnóstico. Não abra o inversor nem mexa em cabos e conectores: há tensão contínua dos módulos mesmo com o sistema desligado da rede.',
      'Em caso de incêndio, fumaça ou chama, a prioridade é a segurança das pessoas: acione primeiro o Corpo de Bombeiros pelo 193 e afaste-se do local. Só depois, com a situação controlada, chame a assistência técnica para avaliar o sistema.',
      'Como é o atendimento da MgS: diagnóstico da falha no inversor e no arranjo fotovoltaico, conferência de conexões e proteções, inspeção visual e, quando indicado, análise termográfica para enxergar aquecimento que o olho não vê. A partir do diagnóstico, você recebe a orientação do reparo necessário — também atendemos sistemas instalados por outra empresa.',
      'Perguntas frequentes: O atendimento de emergência funciona de madrugada e fim de semana? Sim, o regime de urgência e emergência é 24 horas para falhas em inversores e módulos fotovoltaicos. Preciso desligar o sistema? Se houver cheiro de queimado, fumaça ou aquecimento visível, afaste-se e ligue 193; nos demais casos, siga a orientação que passarmos no primeiro contato. Vocês atendem quais cidades? Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres.',
      'Inversor parado ou sistema com falha agora? Fale com a MgS System Solar no WhatsApp (88) 98836-0143, informe sua cidade e o erro que aparece no inversor. Em incêndio, ligue 193 primeiro.',
    ],
    keywords: [
      'emergência energia solar 24 horas',
      'inversor solar parou',
      'reparo de inversor Juazeiro do Norte',
      'manutenção solar no Cariri',
      'diagnóstico sistema fotovoltaico',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Chamar emergência 24h no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Meu inversor parou / meu sistema solar está com falha. Moro em ___ e o erro que aparece é: ___.',
  },
  {
    slug: 'manutencao-preventiva-energia-solar-juazeiro-do-norte-sujeira-sombra',
    title:
      'Manutenção preventiva de energia solar em Juazeiro do Norte: sujeira e sombra derrubam a geração',
    category: 'Manutenção preventiva',
    dateISO: '2026-12-15',
    image: manutencaoPreventivaAntesDepois,
    imageAlt:
      'Antes e depois de manutenção preventiva em sistema solar: antes, sujeira e folha de bananeira sombreando os módulos; depois, módulos limpos',
    excerpt:
      'Folha de bananeira sobre o módulo e sujeira acumulada: é assim que um sistema solar perde geração sem o dono perceber. Veja o antes e o depois de um atendimento real da MgS e o que inclui a manutenção preventiva.',
    body: [
      'Na foto deste artigo, de um atendimento real da MgS System Solar, o antes mostra o problema: folha de bananeira sobre os módulos, parte do arranjo sombreada pela vegetação e sujeira acumulada na superfície. No depois, os módulos estão limpos e livres da folha. Sem identificar cliente nem local, esse antes e depois resume o que mais derruba a geração de um sistema solar no dia a dia: sujeira e sombra.',
      'Sujeira acumulada — poeira, fuligem, folhas e dejetos — bloqueia parte da luz que deveria chegar às células. A perda é gradual: o sistema continua gerando, a conta sobe aos poucos e muita gente só percebe meses depois, comparando com o mesmo período do ano anterior.',
      'Vegetação e sombra parcial são ainda mais traiçoeiras. Uma folha, um galho ou uma árvore que cresceu sombreando só parte do arranjo reduz a geração daquele trecho e, com o tempo, pode favorecer ponto quente nas células sombreadas: a célula que não gera passa a dissipar energia das vizinhas e aquece mais que o restante do módulo. Ponto quente repetido encurta a vida útil do módulo e, em casos extremos, vira risco.',
      'O que inclui a manutenção preventiva da MgS: limpeza dos módulos com método adequado, sem produto abrasivo; retirada ou afastamento da vegetação que sombreia o arranjo, com orientação sobre poda; inspeção visual de módulos, estrutura, cabos e conectores; termografia para identificar ponto quente e conexão aquecendo; e conferência das conexões e do inversor, incluindo alarmes e histórico de geração.',
      'Quando chamar: se o aplicativo do inversor mostra geração caindo em meses parecidos, sem mudança de clima que explique; se há vegetação crescendo perto do telhado ou folhas sobre os módulos; se o inversor apresenta alarme recorrente; ou se o sistema nunca passou por uma inspeção desde a instalação. Acompanhar a geração pelo aplicativo, comparando meses semelhantes, é o jeito mais simples de perceber a queda cedo.',
      'Não suba no telhado para limpar módulo sem equipamento e treinamento: além do risco de queda, há risco elétrico e de danificar o vidro ou a moldura do módulo com produto ou ferramenta inadequados. Limpeza e inspeção em altura são serviço de equipe equipada.',
      'Perguntas frequentes: De quanto em quanto tempo devo fazer a manutenção preventiva? Depende do entorno: perto de vegetação, estrada de terra ou muita poeira, a sujeira e a sombra voltam mais rápido. O acompanhamento da geração pelo aplicativo indica a hora de inspecionar, sem depender só do calendário.',
      'Sombra de uma folha só faz diferença mesmo? Faz. Sombra parcial reduz a geração do trecho sombreado e pode favorecer ponto quente nas células com o tempo, como mostra a foto do antes deste artigo.',
      'A limpeza resolve qualquer queda de geração? Nem sempre. Se depois da limpeza e do afastamento da vegetação a geração não voltar ao esperado, a inspeção e a termografia ajudam a localizar conector, cabo, módulo ou inversor com problema.',
      'Vocês atendem sistema instalado por outra empresa? Sim. A manutenção preventiva e o diagnóstico são feitos também em sistemas que a MgS não instalou, com registro do que foi encontrado e do que foi feito.',
      'Seu sistema está gerando menos do que antes? Fale com a MgS System Solar no WhatsApp (88) 98836-0143 e conte o que você percebeu: queda de geração, sombra, sujeira ou alarme no inversor. Atendemos Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres.',
    ],
    keywords: [
      'manutenção preventiva energia solar',
      'limpeza de painel solar Juazeiro do Norte',
      'sombra em painel solar',
      'ponto quente módulo fotovoltaico',
      'termografia fotovoltaica',
      'manutenção solar no Cariri',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Pedir manutenção preventiva no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Li o artigo sobre manutenção preventiva e meu sistema está gerando menos. Moro em ___ e percebi: sujeira/sombra/queda de geração/alarme no inversor.',
  },
  {
    slug: 'instalacao-wallbox-juazeiro-do-norte-cariri',
    title:
      'Instalação de wallbox em Juazeiro do Norte e no Cariri: potências, segurança e condomínio',
    category: 'Wallbox e veículos elétricos',
    dateISO: '2026-12-14',
    image:
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Carro elétrico conectado a um carregador veicular',
    excerpt:
      'A MgS System Solar vende e instala wallbox para casa, condomínio e empresa no Cariri. Entenda as potências de 7,4, 11 e 22 kW, as proteções exigidas pela norma e o que avaliar antes da instalação.',
    body: [
      'A MgS System Solar passou a oferecer venda e instalação de wallbox, o carregador de parede para veículos elétricos, em Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres. Carregar em casa, no condomínio ou na empresa é prático, mas wallbox não é uma tomada comum: é uma carga alta e contínua, que precisa de circuito próprio, proteções adequadas e vistoria do local antes de qualquer instalação.',
      'Potências mais comuns: 7,4 kW, 11 kW e 22 kW. O de 7,4 kW trabalha em 220 V mono ou bifásico, com corrente de 32 A, e é o padrão residencial para recarga durante a noite. Os de 11 kW e 22 kW são trifásicos, com 16 A e 32 A por fase, respectivamente, e fazem mais sentido em condomínios, empresas e frotas, quando a rede do local comporta.',
      'A potência real de recarga é sempre a menor entre três limites: a potência do wallbox, a capacidade da rede elétrica do local e a potência que o carregador de bordo do carro aceita em corrente alternada. Instalar um equipamento de 22 kW em um carro que aceita menos, ou em uma rede que não suporta, não acelera a recarga. Por isso o dimensionamento começa pelo veículo e pela rede, e não pelo equipamento mais potente.',
      'Segurança conforme a norma: a instalação de recarga veicular segue a ABNT NBR 17019, junto com a NBR 5410, de instalações elétricas de baixa tensão. Na prática, isso significa circuito exclusivo para o ponto de recarga, com disjuntor próprio e condutores dimensionados pela corrente, pela distância e pela queda de tensão.',
      'A proteção contra choques exige DR de 30 mA individual para o circuito: tipo A combinado com detecção de corrente contínua residual de 6 mA no equipamento, ou DR tipo B. DR do tipo AC não é aceito para essa aplicação. Somam-se a isso DPS contra surtos no quadro, aterramento verificado e medido, identificação do circuito e testes finais, incluindo o teste do DR e uma recarga real com o veículo.',
      'Em casa, a vistoria confere o quadro elétrico, o tipo de ligação, a distância até a garagem e o melhor ponto de fixação. Em condomínio, entram também a capacidade da rede do prédio, a forma de medição individual do consumo e as regras internas: a avaliação técnica da MgS ajuda a apresentar a proposta ao síndico com as informações certas. Em empresa, o dimensionamento considera quantos veículos vão carregar, em quais horários e se há demanda disponível para mais de um ponto.',
      'Já tem o equipamento? Se o wallbox veio com o carro ou você já comprou o carregador, a MgS faz a vistoria, confere a compatibilidade com a rede do local e instala com circuito e proteções adequados. Se ainda não tem, trabalhamos com a venda do equipamento sob consulta, sempre dimensionado para o seu veículo e para a sua rede, sem vender potência que não será aproveitada.',
      'E quem já tem energia solar? Wallbox e sistema fotovoltaico combinam bem: dá para programar a recarga para os horários de maior geração e acompanhar o consumo do carro junto com o da casa. O quanto isso representa na conta depende do seu consumo, do tamanho do sistema, do horário de recarga e das regras de compensação, por isso a análise é feita caso a caso, sem promessa percentual.',
      'Perguntas frequentes: Preciso de rede trifásica para ter wallbox? Não necessariamente. O modelo residencial de 7,4 kW funciona em 220 V mono ou bifásico; trifásico é exigência dos modelos de 11 e 22 kW.',
      'Posso ligar o wallbox em uma tomada comum da garagem? Não é o recomendado. A recarga é uma carga contínua e elevada, e a norma pede circuito exclusivo, com proteções próprias. Tomada comum compartilhada com outros usos pode aquecer, desarmar e comprometer a segurança.',
      'Dá para instalar em apartamento ou condomínio? Em muitos casos, sim, desde que a rede do prédio comporte, exista uma forma de medir o consumo individual e as regras do condomínio permitam. O primeiro passo é a avaliação técnica do local.',
      'Quanto tempo leva para carregar? Depende do tamanho da bateria, da carga inicial e da potência real de recarga, que é a menor entre wallbox, rede e carro. Na vistoria, calculamos essa estimativa para o seu veículo e para o seu uso.',
      'Vocês vendem o equipamento ou só instalam? Os dois caminhos são possíveis: venda sob consulta, com o equipamento dimensionado para o seu caso, ou instalação do carregador que você já tem. Em qualquer situação, a instalação começa com vistoria.',
      'Quer saber qual wallbox faz sentido para o seu carro e para a sua rede? Veja a seção de carregadores veiculares nesta página, em /#wallbox, e fale com a MgS System Solar no WhatsApp (88) 98836-0143. Informe o modelo do veículo, a cidade e se você já tem o equipamento. Atendemos Juazeiro do Norte, Crato, Barbalha, Missão Velha e Milagres.',
    ],
    keywords: [
      'instalação de wallbox',
      'carregador de carro elétrico',
      'wallbox Juazeiro do Norte',
      'wallbox no Cariri',
      'NBR 17019',
      'recarga veicular em condomínio',
    ],
    city: 'Juazeiro do Norte',
    ctaLabel: 'Pedir orçamento de wallbox no WhatsApp',
    ctaMessage:
      'Olá, MgS System Solar! Li o artigo sobre instalação de wallbox e quero um orçamento. Meu veículo é ___, moro em ___ e já tenho o equipamento: sim/não.',
  },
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
