import React, { useState } from 'react';
import { whatsappLink } from '../config/contact';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    city: '',
    concessionaria: '',
    propertyType: '',
    message: '',
    billValue: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState({
    name: '',
    whatsapp: '',
    email: '',
    city: '',
    billValue: ''
  });

  const validateField = (name: string, value: string) => {
    if (name === 'name') {
      if (!value.trim()) return 'Nome é obrigatório';
      if (value.trim().length < 3) return 'Nome muito curto';
    }
    if (name === 'whatsapp') {
      if (!value.trim()) return 'WhatsApp é obrigatório';
      const cleanPhone = value.replace(/\D/g, '');
      if (cleanPhone.length < 10) return 'Número inválido (mínimo 10 dígitos)';
    }
    if (name === 'email') {
      if (!value.trim()) return '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return 'Formato de e-mail inválido';
    }
    if (name === 'city') {
      if (!value.trim()) return 'Cidade/UF é obrigatório';
    }
    if (name === 'billValue') {
      if (!value.trim()) return 'Valor da conta é obrigatório';
    }
    return '';
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error immediately when user starts typing
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setFormErrors(prev => ({ ...prev, [name]: error }));
  };

  const validateForm = () => {
    const newErrors = {
      name: validateField('name', formData.name),
      whatsapp: validateField('whatsapp', formData.whatsapp),
      email: validateField('email', formData.email),
      city: validateField('city', formData.city),
      billValue: validateField('billValue', formData.billValue)
    };

    setFormErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const message = [
        'Olá, MgS System Solar! Quero um orçamento de energia solar.',
        `Nome: ${formData.name}`,
        `WhatsApp: ${formData.whatsapp}`,
        formData.email ? `E-mail: ${formData.email}` : '',
        `Cidade/UF: ${formData.city}`,
        formData.propertyType ? `Tipo de imóvel: ${formData.propertyType}` : '',
        `Valor médio da conta: R$ ${formData.billValue}`,
        formData.concessionaria ? `Concessionária: ${formData.concessionaria}` : '',
        formData.message ? `Mensagem: ${formData.message}` : '',
      ].filter(Boolean).join('\n');
      setSubmitted(true);
      window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="contato" className="py-24 bg-solar-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-solar-orange/10 to-transparent pointer-events-none"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-solar-card rounded-[2.5rem] p-8 md:p-12 shadow-2xl transition-colors duration-300">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">Solicite seu <span className="text-solar-orange">Orçamento Gratuito</span></h2>
            <p className="text-gray-400">Preencha os dados abaixo e receba uma proposta personalizada para sua casa ou empresa.</p>
          </div>
          <form className="space-y-6" onSubmit={handleFormSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300 ml-1">Nome Completo <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder="Seu nome" 
                  className={`w-full bg-solar-dark border ${formErrors.name ? 'border-red-500' : 'border-gray-700'} rounded-xl px-4 py-3 focus:outline-none focus:border-solar-orange focus:ring-1 focus:ring-solar-orange transition text-white`} 
                />
                {formErrors.name && <p className="text-red-500 text-xs ml-1">{formErrors.name}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300 ml-1">WhatsApp <span className="text-red-500">*</span></label>
                <input 
                  type="tel" 
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder="(88) 9XXXX-XXXX" 
                  className={`w-full bg-solar-dark border ${formErrors.whatsapp ? 'border-red-500' : 'border-gray-700'} rounded-xl px-4 py-3 focus:outline-none focus:border-solar-orange focus:ring-1 focus:ring-solar-orange transition text-white`} 
                />
                {formErrors.whatsapp && <p className="text-red-500 text-xs ml-1">{formErrors.whatsapp}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300 ml-1">E-mail (opcional)</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder="seu@email.com" 
                  className={`w-full bg-solar-dark border ${formErrors.email ? 'border-red-500' : 'border-gray-700'} rounded-xl px-4 py-3 focus:outline-none focus:border-solar-orange focus:ring-1 focus:ring-solar-orange transition text-white`} 
                />
                {formErrors.email && <p className="text-red-500 text-xs ml-1">{formErrors.email}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300 ml-1">Cidade/UF <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder="Ex: Juazeiro do Norte, CE" 
                  className={`w-full bg-solar-dark border ${formErrors.city ? 'border-red-500' : 'border-gray-700'} rounded-xl px-4 py-3 focus:outline-none focus:border-solar-orange focus:ring-1 focus:ring-solar-orange transition text-white`} 
                />
                {formErrors.city && <p className="text-red-500 text-xs ml-1">{formErrors.city}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300 ml-1">Concessionária</label>
                <select 
                  name="concessionaria"
                  value={formData.concessionaria}
                  onChange={handleInputChange}
                  className="w-full bg-solar-dark border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-solar-orange focus:ring-1 focus:ring-solar-orange transition text-gray-300"
                >
                  <option value="">Selecione...</option>
                  <option value="Enel">Enel</option>
                  <option value="Outra">Outra</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300 ml-1">Tipo de imóvel</label>
                <select name="propertyType" value={formData.propertyType} onChange={handleInputChange} className="w-full bg-solar-dark border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-solar-orange focus:ring-1 focus:ring-solar-orange transition text-gray-300">
                  <option value="">Selecione...</option>
                  <option value="Residencial">Residencial</option>
                  <option value="Comercial">Comercial</option>
                  <option value="Rural">Rural</option>
                  <option value="Industrial">Industrial</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300 ml-1">Mensagem (opcional)</label>
                <textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="Ex.: consumo médio, tipo de telhado ou dúvida" rows={3} className="w-full bg-solar-dark border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-solar-orange focus:ring-1 focus:ring-solar-orange transition text-white" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-300 ml-1">Valor Médio da Conta de Luz (R$) <span className="text-red-500">*</span></label>
              <input 
                type="number" 
                name="billValue"
                value={formData.billValue}
                onChange={handleInputChange}
                onBlur={handleBlur}
                placeholder="Ex: 500,00" 
                className={`w-full bg-solar-dark border ${formErrors.billValue ? 'border-red-500' : 'border-gray-700'} rounded-xl px-4 py-3 focus:outline-none focus:border-solar-orange focus:ring-1 focus:ring-solar-orange transition text-white`} 
              />
              {formErrors.billValue && <p className="text-red-500 text-xs ml-1">{formErrors.billValue}</p>}
            </div>
            <button type="submit" className="w-full bg-solar-orange text-white font-bold text-lg py-4 rounded-xl hover:bg-orange-600 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Enviar pelo WhatsApp
            </button>
            {submitted && (
              <p className="text-center text-sm text-green-400" role="status">
                Abrimos o WhatsApp com sua solicitação preenchida. Confira os dados e toque em enviar para concluir.
              </p>
            )}
            <p className="text-center text-xs text-gray-400 mt-4">
              <i className="fas fa-lock mr-1"></i> Seus dados serão usados somente para responder ao pedido de orçamento. Atendimento comercial: segunda a sexta, das 8h às 18h. Emergência 24h: (88) 98836-0143.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
