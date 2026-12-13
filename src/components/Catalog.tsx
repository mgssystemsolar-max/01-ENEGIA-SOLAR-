import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { whatsappLink } from '../config/contact';

const AMAZON_STOREFRONT_URL = 'https://www.amazon.com.br/shop/marciogoncalvesda176';
const CATALOG_WHATSAPP_LINK = whatsappLink(
  'Olá, MgS System Solar! Quero ver o catálogo de equipamentos e tirar uma dúvida técnica.',
);
const LOAD_TIMEOUT_MS = 8000;

type CatalogStatus = 'loading' | 'ready' | 'fallback';

export default function Catalog() {
  const [status, setStatus] = useState<CatalogStatus>('loading');
  const sectionRef = useRef<HTMLElement | null>(null);

  // Só começa a contar o tempo quando a vitrine entra na tela:
  // o iframe é lazy e não deve cair no fallback antes de ser visto.
  useEffect(() => {
    if (status !== 'loading') return;

    let timeoutId: number | undefined;
    const startTimeout = () => {
      timeoutId = window.setTimeout(() => {
        setStatus((current) => (current === 'loading' ? 'fallback' : current));
      }, LOAD_TIMEOUT_MS);
    };

    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      startTimeout();
      return () => window.clearTimeout(timeoutId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startTimeout();
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeoutId);
    };
  }, [status]);

  const isLoading = status === 'loading';
  const showFallback = status === 'fallback';

  return (
    <section
      ref={sectionRef}
      id="loja-solar"
      className="py-20 bg-[#0a192f] text-center border-t border-white/5"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <i className="fas fa-tools text-[#FF6B00] mr-3"></i>
            Nossa Vitrine de Equipamentos
          </h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-lg">
            Preços atualizados em tempo real via Amazon. Escolha o melhor para o seu projeto!
          </p>

          <div
            className={`max-w-6xl mx-auto border-2 border-white/10 rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] bg-[#0a192f] relative ${
              showFallback ? 'min-h-[480px]' : 'min-h-[900px]'
            }`}
          >
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#0d2340] z-20">
                <div className="flex flex-col items-center text-gray-400 px-6">
                  <i className="fas fa-circle-notch fa-spin text-4xl mb-4 text-[#FF6B00]"></i>
                  <p className="font-medium animate-pulse">Carregando vitrine de produtos...</p>
                  <a
                    href={AMAZON_STOREFRONT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 text-sm font-semibold text-[#FF6B00] underline underline-offset-4 hover:text-orange-400"
                  >
                    Abrir a vitrine direto na Amazon
                  </a>
                </div>
              </div>
            )}

            {showFallback && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0d2340] px-6 py-12">
                <div className="max-w-xl">
                  <i className="fas fa-store text-5xl mb-5 text-[#FF6B00]"></i>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    A vitrine demorou para carregar
                  </h3>
                  <p className="text-gray-400 mb-8">
                    Sem problema: abra a loja completa direto na Amazon ou fale com a MgS no
                    WhatsApp para receber a recomendação certa para o seu projeto.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a
                      href={AMAZON_STOREFRONT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3 font-bold text-white transition hover:bg-orange-600"
                    >
                      <i className="fab fa-amazon"></i>
                      Abrir vitrine na Amazon
                    </a>
                    <a
                      href={CATALOG_WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3 font-bold text-white transition hover:bg-white/10"
                    >
                      <i className="fab fa-whatsapp text-green-400"></i>
                      Pedir pelo WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Wrapper para esconder a marca d'água do SpreadSimple cortando o final do iframe */}
            <div
              className={`w-full overflow-hidden relative z-10 ${
                showFallback ? 'h-[480px]' : 'h-[900px]'
              }`}
            >
              <iframe
                src="https://9gdb5g3.spread.name"
                width="100%"
                height="960" /* Altura maior que o container para esconder o rodapé */
                frameBorder="0"
                loading="lazy"
                onLoad={() => setStatus('ready')}
                onError={() => setStatus('fallback')}
                className={`block w-full absolute top-0 left-0 transition-opacity duration-500 bg-white ${
                  status === 'ready' ? 'opacity-100' : 'opacity-0'
                }`}
                title="Catálogo MgS System Solar"
                style={{ marginTop: '-10px' }} /* Ajuste fino se necessário */
              ></iframe>
            </div>
          </div>

          <p className="mt-8 text-sm text-gray-400">
            Prefere abrir fora da página?{' '}
            <a
              href={AMAZON_STOREFRONT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FF6B00] underline underline-offset-4 hover:text-orange-400"
            >
              Acesse a vitrine completa na Amazon
            </a>{' '}
            ou{' '}
            <a
              href={CATALOG_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FF6B00] underline underline-offset-4 hover:text-orange-400"
            >
              peça o catálogo pelo WhatsApp
            </a>
            .
          </p>
          <p className="mt-3 text-sm text-gray-500 italic">
            * Como Afiliado Amazon, a MgS System Solar recebe comissão por compras qualificadas.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
