import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Database, Users } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import {
  EditorialImageStage,
  Reveal,
  StaggerGrid,
  StaggerItem,
  getScrollBehavior,
} from '../components/MotionPrimitives';
import { NewsCarousel } from '../components/NewsCarousel';
import { PucvRibbonExpandStage } from '../components/PucvMotionShowcase';
import { getRoleGroupMeta, resolveMemberRoleGroup } from '../utils/teamRoles';

export const HomePage: React.FC = () => {
  const { db } = useCodoc();

  const activeTeam = useMemo(
    () =>
      [...db.teamMembers]
        .filter((m) => m.isActive !== false)
        .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99)),
    [db.teamMembers]
  );

  // Si hay ≤5 integrantes se muestran todos en una sola fila; si crece a 6+, mostramos 4 + tarjeta resumen
  const showOverflowCard = activeTeam.length > 5;
  const visibleHomeTeam = showOverflowCard ? activeTeam.slice(0, 4) : activeTeam;
  const extraCount = activeTeam.length - visibleHomeTeam.length;

  const scrollToKwic = () => {
    const target = document.getElementById('explorador-kwic-portada');
    target?.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  };

  return (
    <>
      {/* 1. HERO EDITORIAL — Escritorio (lg+): lado a lado. Celular/Tablet (< lg): Banner fotográfico full-bleed con degradado Marino PUCV + párrafo limpio debajo */}
      <section className="border-b border-[#E0E3E8] bg-white overflow-hidden">
        {/* === VISTA MÓVIL / TABLET (< lg) === */}
        <div className="lg:hidden">
          <div className="relative min-h-[390px] sm:min-h-[430px] flex flex-col justify-end overflow-hidden bg-[#071A33]">
            <img
              src={db.siteSettings.heroImageUrl}
              alt="Campus Sausalito, Pontificia Universidad Católica de Valparaíso"
              className="absolute inset-0 w-full h-full object-cover object-center hero-mobile-kenburns"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#071A33]/40 via-[#071A33]/58 to-[#071A33]/92"
            />

            <div className="codoc-container relative z-10 py-8 sm:py-10">
              <h1 className="text-[clamp(1.95rem,7vw,2.75rem)] font-bold leading-[1.08] text-white tracking-[-0.02em] mb-5 drop-shadow-[0_2px_14px_rgba(7,26,51,0.45)]">
                {db.siteSettings.heroTitle}
              </h1>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={scrollToKwic}
                  className="btn-editorial btn-editorial-teal justify-center min-h-[48px] text-[0.95rem] border border-white/15 shadow-[0_8px_22px_rgba(7,26,51,0.35)]"
                >
                  <Database className="w-4 h-4" aria-hidden="true" />
                  Explorar Corpus y KWIC
                  <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                </button>
                <Link
                  to="/publicaciones"
                  className="btn-editorial justify-center min-h-[48px] text-[0.95rem] tabular-nums bg-white/14 hover:bg-white/22 text-white border border-white/40 backdrop-blur-sm"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  Publicaciones y Tesis ({db.publications.length})
                </Link>
              </div>

              <p className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#CBD5E1]">
                Campus Sausalito · Viña del Mar · ILCL · PUCV
              </p>
            </div>
          </div>

          <div className="codoc-container py-7 sm:py-8">
            <p className="text-[1.02rem] sm:text-[1.05rem] leading-[1.72] text-[#273445] max-w-[66ch]">
              {db.siteSettings.aboutParagraph}
            </p>
          </div>
        </div>

        {/* === VISTA ESCRITORIO (lg+) — Intacta lado a lado === */}
        <div className="hidden lg:block codoc-container py-16">
          <div className="grid grid-cols-12 gap-10 xl:gap-12 items-stretch">
            <div className="col-span-6 flex flex-col justify-between">
              <div>
                <h1 className="text-[clamp(2.15rem,3.6vw,3.25rem)] font-bold leading-[1.09] text-[#0A2647] tracking-[-0.025em] mb-5">
                  {db.siteSettings.heroTitle}
                </h1>

                <p className="text-[1.06rem] leading-[1.72] text-[#334155] mb-8 max-w-[66ch]">
                  {db.siteSettings.aboutParagraph}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={scrollToKwic}
                  className="btn-editorial btn-editorial-teal justify-center"
                >
                  <Database className="w-4 h-4" aria-hidden="true" />
                  Explorar Corpus y KWIC
                  <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                </button>
                <Link to="/publicaciones" className="btn-editorial btn-editorial-outline justify-center tabular-nums">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  Publicaciones y Tesis ({db.publications.length})
                </Link>
              </div>
            </div>

            <div className="col-span-6 flex">
              <EditorialImageStage
                src={db.siteSettings.heroImageUrl}
                alt="Campus Sausalito, Pontificia Universidad Católica de Valparaíso"
                width={1440}
                height={1082}
                captionLeft="Campus Sausalito · Viña del Mar"
                captionRight="ILCL · Pontificia Universidad Católica de Valparaíso"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOTICIAS Y ACTIVIDADES RECIENTES — Carrusel Embla */}
      <section className="py-14 lg:py-16 border-b border-[#E0E3E8] bg-[#F5F4EF]">
        <div className="codoc-container">
          <Reveal>
            <NewsCarousel items={db.news} />
          </Reveal>
        </div>
      </section>

      {/* 3. LÍNEAS DE INVESTIGACIÓN DEL GRUPO */}
      <section className="py-14 lg:py-16 border-b border-[#E0E3E8] bg-white">
        <div className="codoc-container">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <h2 className="text-[clamp(1.6rem,2.5vw,2.2rem)] font-bold text-[#0A2647]">
                Líneas de investigación del grupo
              </h2>
              <Link to="/lineas" className="btn-editorial btn-editorial-subtle">
                Ver ejemplos y antiejemplos
                <ArrowRight className="w-3.5 h-3.5 arrow-nudge" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 border-t-[2px] border-t-[#0A2647] border-b border-b-[#E0E3E8] divide-y md:divide-y-0 md:divide-x divide-[#E0E3E8]">
            {db.researchLines.map((line) => (
              <StaggerItem
                key={line.id}
                className="relative group p-8 bg-white hover:bg-[#F5F4EF]/75 transition-colors duration-300 flex flex-col justify-between gap-5 overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#0B6079] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <div>
                  <h3 className="text-[1.28rem] font-bold leading-snug text-[#0A2647] mb-3 group-hover:text-[#006EB6] transition-colors">
                    {line.title}
                  </h3>
                  <p className="text-base text-[#4B5768] leading-relaxed">
                    {line.description}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/lineas"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6079] hover:text-[#0A2647] transition-colors"
                  >
                    Explorar ejemplos y antiejemplos
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <span className="inline-block px-2.5 py-0.5 text-[0.72rem] font-bold uppercase tracking-[0.07em] rounded-[2px] bg-[#E8EFF7] text-[#0A2647]">
                    {line.tag}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. EQUIPO CODOC — Retratos editoriales 4:5 con badge por rol y escalado automático */}
      <section className="py-14 lg:py-16 border-b border-[#E0E3E8] bg-[#F5F4EF]">
        <div className="codoc-container">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-[clamp(1.6rem,2.5vw,2.2rem)] font-bold text-[#0A2647]">
                  Equipo CODOC
                </h2>
                <p className="text-sm text-[#4B5768] mt-1">
                  Dirección, personal técnico y tesistas del Instituto de Literatura y Ciencias del Lenguaje (PUCV).
                </p>
              </div>
              <Link to="/equipo" className="btn-editorial btn-editorial-subtle bg-white shrink-0">
                Ver directorio por roles
                <ArrowRight className="w-3.5 h-3.5 arrow-nudge" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
            {visibleHomeTeam.map((member) => {
              const roleMeta = getRoleGroupMeta(resolveMemberRoleGroup(member));
              const primaryFocus = member.personalLines[0];

              return (
                <StaggerItem key={member.id} className="h-full">
                  <Link
                    to={`/equipo/${member.slug}`}
                    className="group relative flex flex-col bg-white border border-[#E0E3E8] rounded-2xl overflow-hidden transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#006EB6]/55 hover:shadow-[0_14px_30px_rgba(10,38,71,0.09)] h-full"
                  >
                    <div className="p-2.5 sm:p-3 pb-0">
                      <div className="aspect-[4/5] bg-[#0A2647] rounded-xl overflow-hidden relative flex items-center justify-center">
                        {member.photoUrl ? (
                          <img
                            src={member.photoUrl}
                            alt={member.fullName}
                            loading="lazy"
                            style={{ objectPosition: member.photoPosition }}
                            className="w-full h-full object-cover transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#0A2647] via-[#0B3B60] to-[#0B6079] relative flex flex-col items-center justify-center p-5">
                            <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/12 border border-white/25 flex items-center justify-center text-xl sm:text-2xl font-bold tracking-[0.06em] text-white">
                              {member.monogram}
                            </span>
                            <span className="text-[0.68rem] uppercase tracking-[0.14em] text-[#BAE6FD] mt-2.5 font-semibold">
                              ILCL · PUCV
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5 sm:gap-3">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-[#0A2647] leading-snug group-hover:text-[#006EB6] transition-colors">
                          {member.fullName}
                        </h3>
                        <span
                          className={`inline-block mt-1.5 px-2.5 py-0.5 text-[0.72rem] font-semibold rounded-full ${roleMeta.badgeClass}`}
                        >
                          {member.roleTitle}
                        </span>
                        {primaryFocus && (
                          <p className="text-xs text-[#4B5768] mt-2 line-clamp-2 leading-relaxed">
                            {primaryFocus}
                          </p>
                        )}
                      </div>

                      <div className="pt-2.5 border-t border-[#E0E3E8] flex items-center justify-between text-xs font-semibold text-[#006EB6]">
                        <span>Ver perfil</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 right-0 h-[3px] ${roleMeta.accentBarClass} origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                    />
                  </Link>
                </StaggerItem>
              );
            })}

            {showOverflowCard && (
              <StaggerItem className="h-full">
                <Link
                  to="/equipo"
                  className="group flex flex-col justify-between p-6 bg-[#0A2647] text-white border border-[#0A2647] rounded-2xl h-full transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:bg-[#0B6079] hover:shadow-[0_14px_30px_rgba(10,38,71,0.18)]"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/12 flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>

                  <div>
                    <span className="text-3xl font-bold tabular-nums tracking-tight block">
                      +{extraCount}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1 leading-snug">
                      Ver todo el equipo
                    </h3>
                    <p className="text-xs text-[#CBD5E1] mt-1.5 leading-relaxed">
                      Explora los perfiles organizados por dirección, personal técnico y tesistas.
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white pt-3 border-t border-white/15">
                    Ir al directorio completo
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </StaggerItem>
            )}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. EXPLORADOR KWIC EN PORTADA */}
      <PucvRibbonExpandStage />
    </>
  );
};
