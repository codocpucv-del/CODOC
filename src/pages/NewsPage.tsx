import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Search, ArrowRight, PlayCircle, RotateCcw } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { EDITORIAL_EASE, SPRING_PILL, TAP_TRANSITION, Reveal } from '../components/MotionPrimitives';

export const NewsPage: React.FC = () => {
  const { db } = useCodoc();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todas');

  const publishedNews = useMemo(
    () => db.news.filter((n) => n.isPublished !== false),
    [db.news]
  );

  const categories = useMemo(
    () => ['Todas', ...Array.from(new Set(publishedNews.map((n) => n.category)))],
    [publishedNews]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedNews
      .filter((item) => {
        if (category !== 'Todas' && item.category !== category) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.publishedDate.includes(q)
        );
      })
      .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  }, [publishedNews, query, category]);

  const hasActiveFilters = query.trim() !== '' || category !== 'Todas';

  return (
    <section className="py-12 bg-white border-b border-[#E0E3E8]">
      <div className="codoc-container">
        <nav aria-label="Ruta de navegación" className="text-xs text-[#4B5768] mb-4">
          <ol className="flex items-center gap-2">
            <li>
              <Link to="/" className="text-[#006EB6] hover:underline">
                Inicio
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Noticias y actividades</li>
          </ol>
        </nav>

        <Reveal immediate>
          <h1 className="text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#0A2647] mb-3">
            Noticias y actividades
          </h1>
          <p className="text-[1.02rem] text-[#4B5768] max-w-[70ch] mb-7">
            Congresos, formación, estancias de investigación, vinculación con el medio y novedades del grupo.
          </p>
        </Reveal>

        {/* Buscador + Categorías */}
        <div className="p-4 bg-[#F5F4EF] border border-[#E0E3E8] rounded-[4px] mb-8 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#4B5768] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              aria-label="Buscar noticias por título, año o palabra clave"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por título, año o palabra clave…"
              className="field-editorial w-full pl-9"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por categoría">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  whileTap={{ scale: 0.96 }}
                  transition={TAP_TRANSITION}
                  onClick={() => setCategory(cat)}
                  className={`relative px-3.5 py-2 min-h-[36px] text-xs font-semibold rounded-[3px] border transition-colors cursor-pointer ${
                    active
                      ? 'text-white border-[#0A2647]'
                      : 'bg-white text-[#17202E] border-[#E0E3E8] hover:border-[#006EB6] hover:text-[#006EB6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="newsCategoryPill"
                      transition={SPRING_PILL}
                      className="absolute inset-0 bg-[#0A2647] rounded-[2px]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-8 text-center bg-[#F5F4EF] border border-[#E0E3E8] rounded-[4px]">
            <p className="text-sm text-[#4B5768] mb-3">
              No se encontraron noticias para la búsqueda o categoría seleccionada.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('Todas');
                }}
                className="btn-editorial btn-editorial-outline text-xs py-2"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Limpiar filtros
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: EDITORIAL_EASE,
                }}
              >
                <Link
                  to={`/noticias/${item.slug}`}
                  className="group bg-white border border-[#E0E3E8] rounded-[4px] overflow-hidden flex flex-col h-full transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#006EB6] hover:shadow-[0_14px_30px_rgba(10,38,71,0.09)]"
                >
                  <div className="aspect-[16/10] bg-[#0A2647] overflow-hidden relative flex items-center justify-center">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        style={{ objectPosition: item.imagePosition || 'center 22%' }}
                        className="w-full h-full object-cover transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#F5F4EF] flex items-center justify-center p-6">
                        <img
                          src="./assets/codoc_logo.svg"
                          alt="CODOC"
                          loading="lazy"
                          className="h-14 w-auto"
                        />
                      </div>
                    )}
                    {item.youtubeUrl && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 text-xs font-bold bg-[#0A2647]/90 text-white rounded-[2px]">
                        <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        Video
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="px-2 py-0.5 text-[0.72rem] font-bold uppercase tracking-[0.06em] rounded-[2px] bg-[#E6F4F6] text-[#0B6079]">
                          {item.category}
                        </span>
                        <time
                          dateTime={item.publishedDate}
                          className="inline-flex items-center gap-1 text-xs text-[#4B5768] tabular-nums"
                        >
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.publishedDate}
                        </time>
                      </div>
                      <h2 className="text-lg font-bold text-[#0A2647] leading-snug group-hover:text-[#006EB6] transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-sm text-[#4B5768] mt-2 line-clamp-3">{item.summary}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006EB6]">
                      Leer noticia
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
