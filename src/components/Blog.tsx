import React, { useEffect, useState } from 'react';
import { sortedPosts, formatPostDate, type BlogPost } from '../data/posts';
import { whatsappLink, WHATSAPP_PRIMARY_DISPLAY } from '../config/contact';

const INITIAL_VISIBLE = 6;

export default function Blog() {
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visiblePosts = showAll ? sortedPosts : sortedPosts.slice(0, INITIAL_VISIBLE);
  const hasMore = sortedPosts.length > INITIAL_VISIBLE;

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="blog" className="py-24 bg-solar-card transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-solar-orange font-bold tracking-[0.2em] text-sm uppercase">Blog & Notícias</span>
          <h2 className="text-3xl lg:text-5xl font-black mt-2 mb-6 text-white">
            Fique por dentro do <span className="text-solar-orange underline decoration-solar-orange/30">Mundo Solar</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Conteúdo útil sobre energia solar no Cariri, atualizado pela equipe MgS System Solar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visiblePosts.map((post) => (
            <article key={post.slug} className="bg-solar-dark rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-white/5">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-solar-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {post.category}
                </div>
              </div>
              <div className="p-8">
                <span className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2 block">
                  {formatPostDate(post.dateISO)}{post.city ? ` • ${post.city}` : ''}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-solar-orange transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(post)}
                  className="inline-flex items-center text-solar-orange font-bold text-sm uppercase tracking-wider hover:gap-2 transition-all"
                >
                  Ler Matéria <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            </article>
          ))}
        </div>

        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-solar-dark transition"
            >
              {showAll ? 'Mostrar Menos' : 'Ver Todas as Notícias'}
            </button>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <article
            className="relative w-full max-w-3xl rounded-3xl bg-solar-dark border border-white/10 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-56 sm:h-72 overflow-hidden rounded-t-3xl">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-solar-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                {selected.category}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar artigo"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white text-lg hover:bg-black/80 transition"
              >
                ×
              </button>
            </div>
            <div className="p-6 sm:p-10">
              <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-3">
                {formatPostDate(selected.dateISO)}{selected.city ? ` • ${selected.city}` : ''}
              </span>
              <h3 className="text-2xl sm:text-4xl font-black text-white mb-6">{selected.title}</h3>
              {selected.body.map((paragraph, index) => (
                <p key={index} className="text-gray-300 leading-relaxed mb-5">
                  {paragraph.split('/#wallbox').map((part, partIndex, parts) => (
                    <React.Fragment key={partIndex}>
                      {part}
                      {partIndex < parts.length - 1 && (
                        <a
                          href="/#wallbox"
                          onClick={() => setSelected(null)}
                          className="text-solar-orange font-bold underline decoration-solar-orange/40 hover:decoration-solar-orange"
                        >
                          /#wallbox
                        </a>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              ))}
              {selected.keywords.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-8">
                  {selected.keywords.map((keyword) => (
                    <span key={keyword} className="rounded-full border border-white/15 px-3 py-1 text-xs text-gray-400">
                      {keyword}
                    </span>
                  ))}
                </div>
              )}
              <a
                href={whatsappLink(selected.ctaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-solar-orange px-8 py-4 font-bold text-white transition hover:brightness-110"
              >
                <i className="fab fa-whatsapp text-xl"></i>
                {selected.ctaLabel} • {WHATSAPP_PRIMARY_DISPLAY}
              </a>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
