export const WHATSAPP_PRIMARY = '5588988360143';
export const WHATSAPP_PRIMARY_DISPLAY = '(88) 98836-0143';
export const SERVICE_AREAS = [
  'Juazeiro do Norte',
  'Crato',
  'Barbalha',
  'Missão Velha',
  'Milagres',
] as const;

export function whatsappLink(message: string, phone: string = WHATSAPP_PRIMARY): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const QUOTE_WHATSAPP_LINK = whatsappLink(
  'Olá, MgS System Solar! Quero um orçamento de energia solar. Meu consumo médio é de ___ kWh/mês e moro em ___.',
);

export const EMERGENCY_WHATSAPP_LINK = whatsappLink(
  'Olá, MgS System Solar! Preciso de atendimento de urgência. Meu inversor/sistema apresenta o seguinte problema: ___.',
);

export const WALLBOX_WHATSAPP_LINK = whatsappLink(
  'Olá, MgS System Solar! Quero um orçamento de instalação de wallbox (carregador de carro elétrico). Meu veículo é ___ , moro em ___ e já tenho o equipamento: sim/não.',
);

export const WHATSAPP_CHANNEL_LINK =
  'https://whatsapp.com/channel/0029VbEO3YOC6Zvdj2QW4t00';

export const GOOGLE_REVIEW_LINK =
  'https://search.google.com/local/writereview?placeid=ChIJC4klaMB5oQcRZhyRQttJqek';
