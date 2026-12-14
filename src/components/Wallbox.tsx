import React, { useMemo, useState } from 'react';
import { SERVICE_AREAS, WALLBOX_WHATSAPP_LINK } from '../config/contact';

const audiences = [
  {
    icon: 'fa-home',
    title: 'Casa',
    desc: 'Recarregue durante a noite com circuito dedicado, proteções corretas e ponto de recarga no lugar certo da garagem.',
  },
  {
    icon: 'fa-building',
    title: 'Condomínio',
    desc: 'Avaliamos a rede do prédio, a medição individual e as regras internas antes de propor qualquer instalação.',
  },
  {
    icon: 'fa-briefcase',
    title: 'Empresa e frota',
    desc: 'Pontos de recarga para funcionários, clientes ou veículos da empresa, com dimensionamento pela demanda real.',
  },
  {
    icon: 'fa-car',
    title: 'Já tem o wallbox?',
    desc: 'Se o carregador veio com o carro ou você já comprou o equipamento, fazemos a vistoria e a instalação completa.',
  },
];

const powers = [
  {
    power: '7,4 kW',
    network: '220 V mono/bifásico · 32 A',
    desc: 'O padrão residencial no Brasil. Atende a maioria dos carros elétricos vendidos no país para recarga noturna.',
  },
  {
    power: '11 kW',
    network: 'Trifásico · 16 A por fase',
    desc: 'Recarga mais rápida, somente se a rede do local for trifásica e o carro aceitar essa potência em corrente alternada.',
  },
  {
    power: '22 kW',
    network: 'Trifásico · 32 A por fase',
    desc: 'Para uso comercial, condomínios e frotas. Exige rede trifásica com demanda disponível e veículo compatível.',
  },
];

const safety = [
  'Circuito exclusivo para cada ponto de recarga, com disjuntor próprio',
  'DR individual de até 30 mA — nunca do tipo AC',
  'Proteção contra fuga em corrente contínua: detecção de 6 mA no equipamento com DR tipo A/F, ou DR tipo B',
  'DPS no quadro e aterramento verificado e medido',
  'Condutores dimensionados por corrente, distância e queda de tensão',
  'Testes finais, recarga de teste com o seu veículo e entrega técnica orientada',
];

const steps = [
  { icon: 'fa-search', title: '1. Vistoria', desc: 'Conferimos seu veículo, a rede do local, o quadro elétrico e a distância até o ponto de recarga.' },
  { icon: 'fa-drafting-compass', title: '2. Dimensionamento', desc: 'Definimos potência, circuito, proteções e equipamento adequados, sem vender potência que seu carro ou sua rede não aproveitam.' },
  { icon: 'fa-tools', title: '3. Instalação', desc: 'Execução com desligamento seguro, fixação, cabeamento, proteções e identificação do circuito.' },
  { icon: 'fa-check-circle', title: '4. Testes e entrega', desc: 'Medições, teste do DR, recarga real com o seu carro e orientação de uso e agendamento.' },
];

const faqs = [
  {
    q: 'Preciso de rede trifásica para instalar um wallbox?',
    a: 'Não necessariamente. O wallbox residencial mais comum, de 7,4 kW, trabalha em 220 V mono ou bifásico. Modelos de 11 e 22 kW é que exigem rede trifásica — e só fazem diferença se o seu carro aceitar essa potência em corrente alternada.',
  },
  {
    q: 'Posso instalar o wallbox que veio com o carro?',
    a: 'Pode. Fazemos a vistoria, conferimos se o equipamento é compatível com a rede do local e instalamos com circuito e proteções adequados. A instalação sempre começa com vistoria, seja o equipamento seu ou fornecido por nós sob consulta.',
  },
  {
    q: 'Dá para instalar em condomínio?',
    a: 'Em muitos casos, sim. Antes é preciso avaliar a capacidade da rede do prédio, a forma de medição do consumo e as regras do condomínio. A MgS faz essa avaliação técnica para você apresentar ao síndico com segurança.',
  },
  {
    q: 'Quanto tempo demora a recarga?',
    a: 'Depende do tamanho da bateria, da carga inicial e da potência real — que é a menor entre o wallbox, a rede do local e o carregador de bordo do carro. Use o estimador acima para ter uma ideia; na vistoria calculamos para o seu veículo.',
  },
  {
    q: 'Vocês vendem o equipamento ou só instalam?',
    a: 'Os dois caminhos são possíveis: trabalhamos com equipamentos das principais marcas sob consulta, ou instalamos o carregador que você já tem. Em qualquer caso, a instalação é feita com vistoria prévia e proteções conforme a norma.',
  },
];

function formatDuration(hours: number): string {
  if (!isFinite(hours) || hours <= 0) return '—';
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, '0')} min`;
}

export default function Wallbox() {
  const [battery, setBattery] = useState(45);
  const [socStart, setSocStart] = useState(20);
  const [socEnd, setSocEnd] = useState(80);
  const [power, setPower] = useState(7.4);

  const estimate = useMemo(() => {
    const energy = (battery * Math.max(socEnd - socStart, 0)) / 100 / 0.9;
    return { energy, hours: power > 0 ? energy / power : 0 };
  }, [battery, socStart, socEnd, power]);

  return (
    <section id="wallbox" className="py-24 bg-solar-card text-white relative overflow-hidden transition-colors duration-300">
      <div className="container mx-auto px-6 relative z-10">
        {/* Hero da seção */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-solar-orange font-bold tracking-[0.2em] text-sm uppercase">
            <i className="fas fa-charging-station mr-2"></i>Carregadores Veiculares
          </span>
          <h2 className="text-3xl lg:text-5xl font-black mt-2 mb-6">
            Instalação de <span className="text-solar-orange">Wallbox</span> em Juazeiro do Norte e no Cariri
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Carregador de carro elétrico para casa, condomínio e empresa, instalado com circuito dedicado,
            proteções conforme a norma e entrega testada com o seu veículo. Atendemos{' '}
            {SERVICE_AREAS.join(', ')}.
          </p>
          <a
            href={WALLBOX_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-solar-orange text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-solar-orange/30 transition mt-8"
          >
            <i className="fab fa-whatsapp text-2xl"></i>
            Pedir orçamento de wallbox
          </a>
          <p className="text-gray-400 text-sm mt-4">
            Conte no WhatsApp qual é o seu veículo, sua cidade e se você já tem o equipamento.
          </p>
        </div>

        {/* Para quem é */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {audiences.map((item) => (
            <div key={item.title} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition duration-300">
              <div className="w-14 h-14 bg-solar-orange rounded-2xl flex items-center justify-center text-white text-2xl mb-6 shadow-lg shadow-solar-orange/20">
                <i className={`fas ${item.icon}`}></i>
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Potências */}
        <div className="mb-20">
          <h3 className="text-2xl lg:text-3xl font-black text-center mb-4">Qual potência o seu carro realmente aproveita?</h3>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10">
            A potência real de recarga é sempre a <strong className="text-white">menor</strong> entre o wallbox,
            a rede do local e o carregador de bordo do veículo. Por isso dimensionamos antes de vender.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {powers.map((item) => (
              <div key={item.power} className="bg-solar-dark p-8 rounded-3xl border border-white/10 text-center">
                <div className="text-4xl font-black text-solar-orange mb-2">{item.power}</div>
                <div className="font-bold text-sm uppercase tracking-wider mb-4">{item.network}</div>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Estimador */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20 items-stretch">
          <div className="bg-solar-dark p-8 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-black mb-2">
              <i className="fas fa-stopwatch text-solar-orange mr-3"></i>Estimador de tempo de recarga
            </h3>
            <p className="text-gray-400 text-sm mb-8">
              Estimativa simples, considerando 90% de eficiência. O tempo real varia com o veículo,
              a temperatura e a curva de carga — acima de 80% a recarga desacelera.
            </p>
            <label className="block mb-6">
              <span className="flex justify-between font-semibold text-sm mb-2">
                <span>Capacidade da bateria</span>
                <span className="text-solar-orange">{battery} kWh</span>
              </span>
              <input type="range" min={20} max={110} step={1} value={battery}
                onChange={(e) => setBattery(Number(e.target.value))} className="range-lg w-full" />
            </label>
            <label className="block mb-6">
              <span className="flex justify-between font-semibold text-sm mb-2">
                <span>Carga inicial</span>
                <span className="text-solar-orange">{socStart}%</span>
              </span>
              <input type="range" min={0} max={95} step={5} value={socStart}
                onChange={(e) => setSocStart(Number(e.target.value))} className="range-lg w-full" />
            </label>
            <label className="block mb-6">
              <span className="flex justify-between font-semibold text-sm mb-2">
                <span>Carga desejada</span>
                <span className="text-solar-orange">{socEnd}%</span>
              </span>
              <input type="range" min={10} max={100} step={5} value={socEnd}
                onChange={(e) => setSocEnd(Number(e.target.value))} className="range-lg w-full" />
            </label>
            <label className="block">
              <span className="font-semibold text-sm block mb-2">Potência de recarga</span>
              <select
                value={power}
                onChange={(e) => setPower(Number(e.target.value))}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-solar-orange/60"
              >
                <option value={3.7}>3,7 kW — portátil / rede limitada</option>
                <option value={7.4}>7,4 kW — wallbox residencial 220 V</option>
                <option value={11}>11 kW — trifásico</option>
                <option value={22}>22 kW — trifásico comercial</option>
              </select>
            </label>
          </div>
          <div className="bg-solar-orange/10 p-8 rounded-3xl border border-solar-orange/30 flex flex-col justify-center text-center">
            <div className="text-sm font-bold uppercase tracking-widest text-solar-orange mb-3">Tempo estimado</div>
            <div className="text-5xl lg:text-6xl font-black mb-4">{formatDuration(estimate.hours)}</div>
            <p className="text-gray-300">
              para repor cerca de <strong className="text-white">{estimate.energy.toFixed(1).replace('.', ',')} kWh</strong>{' '}
              ({socStart}% → {socEnd}%) a {String(power).replace('.', ',')} kW.
            </p>
            <p className="text-gray-400 text-sm mt-6">
              Quer o cálculo para o seu carro e a sua rede? A vistoria é o primeiro passo.
            </p>
          </div>
        </div>

        {/* Segurança e norma */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
          <div>
            <h3 className="text-2xl lg:text-3xl font-black mb-4">
              <i className="fas fa-shield-alt text-solar-orange mr-3"></i>Segurança conforme a norma
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Carregador veicular não é uma tomada a mais. A instalação segue a{' '}
              <strong className="text-white">ABNT NBR 17019</strong>, específica para alimentação de veículos
              elétricos, junto com a <strong className="text-white">NBR 5410</strong> das instalações de baixa tensão.
            </p>
            <ul className="space-y-3">
              {safety.map((item) => (
                <li key={item} className="flex gap-3 text-gray-300 text-sm leading-relaxed">
                  <i className="fas fa-check text-solar-orange mt-1"></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl lg:text-3xl font-black mb-4">
              <i className="fas fa-solar-panel text-solar-orange mr-3"></i>Wallbox + energia solar
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Quem tem ou pretende ter energia solar pode dimensionar a geração já contando o consumo do carro:
              estimamos quantos kWh por mês o seu uso pede e, quando o equipamento permite, programamos a recarga
              para os horários de maior geração. O dimensionamento é feito caso a caso, pelo seu uso real —
              sem promessa de percentual de economia.
            </p>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
              <h4 className="font-bold mb-2">Equipamento sob consulta ou do cliente</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Trabalhamos com carregadores das principais marcas, fornecidos sob consulta conforme o seu veículo
                e a sua rede — ou instalamos o equipamento que você já tem. O que não muda é o processo:
                vistoria, dimensionamento, proteções corretas e entrega testada.
              </p>
            </div>
          </div>
        </div>

        {/* Como funciona */}
        <div className="mb-20">
          <h3 className="text-2xl lg:text-3xl font-black text-center mb-10">Como funciona</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.title} className="bg-white/5 p-8 rounded-3xl border border-white/10">
                <div className="text-solar-orange text-3xl mb-4">
                  <i className={`fas ${step.icon}`}></i>
                </div>
                <h4 className="font-bold text-lg mb-2">{step.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-16">
          <h3 className="text-2xl lg:text-3xl font-black text-center mb-10">Dúvidas frequentes sobre wallbox</h3>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="bg-solar-dark rounded-2xl border border-white/10 px-6 py-4 group">
                <summary className="font-bold cursor-pointer list-none flex justify-between items-center gap-4">
                  {faq.q}
                  <i className="fas fa-chevron-down text-solar-orange transition-transform group-open:rotate-180"></i>
                </summary>
                <p className="text-gray-400 text-sm leading-relaxed mt-3">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA final */}
        <div className="text-center bg-solar-dark rounded-3xl border border-solar-orange/30 px-6 py-12">
          <h3 className="text-2xl lg:text-3xl font-black mb-4">Pronto para recarregar em casa com segurança?</h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Instalação de wallbox em {SERVICE_AREAS.join(', ')} e região do Cariri.
            Chame no WhatsApp e conte qual é o seu veículo, sua cidade e se já tem o equipamento.
          </p>
          <a
            href={WALLBOX_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-solar-orange text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-solar-orange/30 transition"
          >
            <i className="fab fa-whatsapp text-2xl"></i>
            Falar com a MgS System Solar
          </a>
        </div>
      </div>
    </section>
  );
}
