import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, UserCheck, Users, ArrowRight } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { Reveal } from '../components/MotionPrimitives';

export const ProjectsPage: React.FC = () => {
  const { db } = useCodoc();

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
            <li aria-current="page">Proyectos</li>
          </ol>
        </nav>

        <Reveal immediate>
          <h1 className="text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#0A2647] mb-3">
            Proyectos CODOC
          </h1>
          <p className="text-[1.03rem] text-[#4B5768] max-w-[70ch] mb-9">
            Proyectos de investigación financiados por ANID / Fondecyt directamente vinculados al grupo CODOC en la Pontificia Universidad Católica de Valparaíso.
          </p>
        </Reveal>

        <div className="space-y-6">
          {db.projects.map((proj) => (
            <Reveal key={proj.id}>
              <article className="border border-[#E0E3E8] border-t-[3px] border-t-[#A81916] bg-white p-6 sm:p-8 rounded-xl shadow-[0_2px_12px_rgba(10,38,71,0.04)]">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E0E3E8]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-bold tracking-[0.02em] px-3 py-1 bg-[#E8EFF7] text-[#0A2647] rounded-full tabular-nums">
                      {proj.code}
                    </span>
                    <span
                      className={`text-xs font-bold uppercase tracking-[0.05em] px-3 py-1 rounded-full ${
                        proj.status === 'Vigente'
                          ? 'bg-[#DCFCE7] text-[#166534]'
                          : 'bg-[#F5F4EF] text-[#4B5768] border border-[#E0E3E8]'
                      }`}
                    >
                      {proj.status}
                    </span>
                  </div>
                  <img
                    src="./assets/anid_color.svg"
                    alt="ANID"
                    loading="lazy"
                    className="h-9 w-auto object-contain"
                  />
                </div>

                <h2 className="text-xl font-bold text-[#0A2647] leading-snug mb-3">
                  {proj.title}
                </h2>
                <p className="text-base text-[#334155] leading-relaxed mb-5 max-w-[74ch]">
                  {proj.summary}
                </p>

                <div className="flex flex-wrap items-center gap-6 text-sm text-[#4B5768] pt-4 border-t border-[#E0E3E8]">
                  <span className="inline-flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-[#0B6079]" aria-hidden="true" />
                    <strong className="text-[#0A2647]">IR:</strong> {proj.principalInvestigator}
                  </span>
                  {proj.hostResearcher && (
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#0B6079]" aria-hidden="true" />
                      <strong className="text-[#0A2647]">Investigadora anfitriona:</strong>{' '}
                      {proj.hostResearcher}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar className="w-4 h-4 text-[#0B6079]" aria-hidden="true" />
                    <strong className="text-[#0A2647]">Período:</strong> {proj.period}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/publicaciones" className="btn-editorial btn-editorial-primary">
              Ver publicaciones y tesis derivadas
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>
            <Link to="/corpus" className="btn-editorial btn-editorial-outline">
              Explorar Corpus y KWIC
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
