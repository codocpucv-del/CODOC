import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import {
  EDITORIAL_EASE,
  SPRING_PILL,
  TAP_TRANSITION,
  Reveal,
} from '../components/MotionPrimitives';
import type { TeamMember, TeamRoleGroup } from '../types/codoc';
import { groupTeamMembers } from '../utils/teamRoles';

export const TeamPage: React.FC = () => {
  const { db } = useCodoc();
  const [activeGroup, setActiveGroup] = useState<'all' | TeamRoleGroup>('all');

  const sections = useMemo(() => groupTeamMembers(db.teamMembers), [db.teamMembers]);
  const totalActive = useMemo(
    () => sections.reduce((sum, s) => sum + s.members.length, 0),
    [sections]
  );

  const visibleSections = useMemo(
    () =>
      activeGroup === 'all'
        ? sections
        : sections.filter((section) => section.meta.id === activeGroup),
    [sections, activeGroup]
  );

  const getPubCount = (member: TeamMember) =>
    db.publications.filter((p) => p.memberSlugs.includes(member.slug)).length;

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
            <li aria-current="page">Equipo</li>
          </ol>
        </nav>

        <Reveal immediate>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#E0E3E8]">
            <div>
              <h1 className="text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#0A2647] mb-2.5">
                Equipo CODOC
              </h1>
              <p className="text-[1.02rem] text-[#4B5768] max-w-[66ch]">
                Integrantes del grupo de investigación en el Instituto de Literatura y Ciencias del Lenguaje (ILCL · PUCV), organizados según su rol.
              </p>
            </div>

            {/* Filtro rápido por rol */}
            {sections.length > 1 && (
              <div
                className="flex flex-wrap gap-1.5 shrink-0"
                role="group"
                aria-label="Filtrar equipo por rol"
              >
                <motion.button
                  type="button"
                  aria-pressed={activeGroup === 'all'}
                  whileTap={{ scale: 0.96 }}
                  transition={TAP_TRANSITION}
                  onClick={() => setActiveGroup('all')}
                  className={`relative px-4 py-2 min-h-[36px] text-xs font-semibold rounded-full border transition-colors cursor-pointer tabular-nums ${
                    activeGroup === 'all'
                      ? 'text-white border-[#0A2647]'
                      : 'bg-[#F5F4EF] text-[#17202E] border-[#E0E3E8] hover:border-[#006EB6] hover:text-[#006EB6]'
                  }`}
                >
                  {activeGroup === 'all' && (
                    <motion.span
                      layoutId="teamGroupPill"
                      transition={SPRING_PILL}
                      className="absolute inset-0 bg-[#0A2647] rounded-full"
                    />
                  )}
                  <span className="relative z-10">Todos ({totalActive})</span>
                </motion.button>

                {sections.map(({ meta, members }) => {
                  const isSelected = activeGroup === meta.id;
                  return (
                    <motion.button
                      key={meta.id}
                      type="button"
                      aria-pressed={isSelected}
                      whileTap={{ scale: 0.96 }}
                      transition={TAP_TRANSITION}
                      onClick={() => setActiveGroup(meta.id)}
                      className={`relative px-4 py-2 min-h-[36px] text-xs font-semibold rounded-full border transition-colors cursor-pointer tabular-nums ${
                        isSelected
                          ? 'text-white border-[#0A2647]'
                          : 'bg-[#F5F4EF] text-[#17202E] border-[#E0E3E8] hover:border-[#006EB6] hover:text-[#006EB6]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="teamGroupPill"
                          transition={SPRING_PILL}
                          className="absolute inset-0 bg-[#0A2647] rounded-full"
                        />
                      )}
                      <span className="relative z-10">
                        {meta.shortLabel} ({members.length})
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>

        {/* Secciones editoriales en retícula de 2 zonas: Rail de rol (izq) + Fichas horizontales compactas (der) */}
        <div className="divide-y divide-[#E0E3E8]">
          {visibleSections.map(({ meta, members }, secIdx) => {
            const isSingle = members.length === 1;

            return (
              <section
                key={meta.id}
                aria-labelledby={`team-sec-${meta.id}`}
                className={`${secIdx === 0 ? 'pt-2 pb-10' : 'py-10'} grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-10 items-start`}
              >
                {/* Columna izquierda: identidad y conteo de la sección de rol */}
                <div className={`pt-3.5 border-t-[2px] ${meta.ruleClass} lg:sticky lg:top-24`}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2
                      id={`team-sec-${meta.id}`}
                      className="text-xl sm:text-lg font-bold text-[#0A2647] leading-snug"
                    >
                      {meta.label}
                    </h2>
                  </div>
                  <p className="text-xs text-[#4B5768] mt-2 leading-relaxed">
                    {meta.description}
                  </p>
                </div>

                {/* Columna derecha: fichas horizontales proporcionadas y consistentes */}
                <div
                  className={
                    isSingle
                      ? 'max-w-[780px]'
                      : 'grid grid-cols-1 xl:grid-cols-2 gap-5'
                  }
                >
                  {members.map((member, idx) => {
                    const pubCount = getPubCount(member);
                    return (
                      <motion.div
                        key={member.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.26,
                          delay: Math.min(idx * 0.04, 0.16),
                          ease: EDITORIAL_EASE,
                        }}
                        className="h-full"
                      >
                        <Link
                          to={`/equipo/${member.slug}`}
                          className={`group flex flex-col sm:grid ${
                            isSingle
                              ? 'sm:grid-cols-[196px_1fr]'
                              : 'sm:grid-cols-[164px_1fr]'
                          } bg-white border border-[#E0E3E8] rounded-2xl overflow-hidden h-full shadow-[0_2px_12px_rgba(10,38,71,0.04)] transition-[transform,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#006EB6]/60 hover:shadow-[0_14px_30px_rgba(10,38,71,0.09)]`}
                        >
                          {/* Retrato amplio en celular (aspect 4/3 sin alargar) y lateral en tablet/PC */}
                          <div className="p-3 pb-0 sm:p-3 flex">
                            <div className="w-full aspect-[4/3] sm:aspect-auto sm:min-h-[192px] bg-[#0A2647] rounded-xl overflow-hidden relative flex items-center justify-center">
                              {member.photoUrl ? (
                                <img
                                  src={member.photoUrl}
                                  alt={member.fullName}
                                  loading="lazy"
                                  style={{ objectPosition: member.photoPosition }}
                                  className="w-full h-full object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-br from-[#0A2647] to-[#0B6079] relative flex flex-col items-center justify-center p-4">
                                  <div
                                    aria-hidden="true"
                                    className="w-20 h-20 sm:w-14 sm:h-14 rounded-full bg-white/12 border border-white/25 flex items-center justify-center"
                                  >
                                    <span className="text-3xl sm:text-xl font-bold tracking-[0.06em] text-white">
                                      {member.monogram}
                                    </span>
                                  </div>
                                  <span className="text-xs sm:text-[0.68rem] uppercase tracking-[0.12em] text-[#BAE6FD] mt-2.5 sm:mt-2 font-semibold">
                                    {meta.id === 'colaboradores' ? 'CODOC' : 'ILCL · PUCV'}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Ficha de datos: en celular solo nombre, cargo y botón grande Ver perfil */}
                          <div className="p-4 sm:py-5 sm:pr-5 sm:pl-2 flex flex-col justify-between gap-3.5 sm:gap-3 min-w-0 flex-1">
                            <div>
                              <h3 className="text-lg sm:text-base font-bold text-[#0A2647] leading-snug group-hover:text-[#006EB6] transition-colors">
                                {member.fullName}
                              </h3>
                              <div className="flex flex-wrap items-center gap-2 mt-2 sm:mt-1.5">
                                <span
                                  className={`inline-block px-3 sm:px-2.5 py-1 sm:py-0.5 text-xs sm:text-[0.72rem] font-semibold rounded-full ${meta.badgeClass}`}
                                >
                                  {member.roleTitle}
                                </span>
                              </div>
                              <p className="hidden sm:block text-xs text-[#4B5768] mt-1.5 leading-snug">
                                {member.academicDegree}
                              </p>
                              <p className="hidden sm:line-clamp-3 text-sm text-[#334155] mt-2.5 leading-relaxed max-w-[56ch]">
                                {member.bioThirdPerson}
                              </p>

                              {member.personalLines.length > 0 && (
                                <div className="hidden sm:flex flex-wrap gap-1.5 mt-3">
                                  {member.personalLines.slice(0, isSingle ? 4 : 3).map((line) => (
                                    <span
                                      key={line}
                                      className="px-2.5 py-0.5 text-[0.72rem] bg-[#F5F4EF] border border-[#E0E3E8] text-[#17202E] rounded-full"
                                    >
                                      {line}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>

                            <div className="pt-1 sm:pt-2.5 sm:border-t sm:border-[#E0E3E8] flex items-center sm:justify-between gap-2 text-xs font-semibold">
                              <span className="hidden sm:inline text-[#4B5768] tabular-nums">
                                {pubCount}{' '}
                                {pubCount === 1 ? 'publicación' : 'publicaciones'}
                              </span>
                              <span className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 min-h-[46px] sm:p-0 sm:min-h-0 rounded-full bg-[#0A2647] text-white sm:bg-transparent sm:text-[#006EB6] text-[0.95rem] sm:text-xs font-semibold transition-colors group-hover:bg-[#0B6079] sm:group-hover:bg-transparent">
                                Ver perfil
                                <ArrowRight
                                  className="w-4 h-4 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-1"
                                  aria-hidden="true"
                                />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
};
