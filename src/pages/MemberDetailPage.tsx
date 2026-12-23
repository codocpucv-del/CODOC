import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, BookOpen, ExternalLink, FileText, Mail } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { sanitizeHref } from '../utils/security';

export const MemberDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { db, isAdminAuthenticated } = useCodoc();

  const rawMember = db.teamMembers.find((m) => m.slug === slug);
  const member =
    rawMember && (rawMember.isActive !== false || isAdminAuthenticated) ? rawMember : undefined;

  useEffect(() => {
    document.title = member
      ? `${member.fullName} — Equipo CODOC · ILCL · PUCV`
      : '404 — Integrante no encontrado · CODOC · ILCL · PUCV';
  }, [member]);

  if (!member) {
    return (
      <PageTransition>
        <section className="py-16 bg-white">
          <div className="codoc-container">
            <h1 className="text-2xl font-bold text-[#0A2647] mb-3">Integrante no encontrado</h1>
            <Link to="/equipo" className="btn-editorial btn-editorial-primary">
              <ArrowLeft className="w-4 h-4" />
              Volver al directorio del equipo
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const memberPublications = db.publications
    .filter((p) => p.memberSlugs.includes(member.slug))
    .sort((a, b) => b.year - a.year);

  return (
    <PageTransition>
      <section className="py-12 bg-white border-b border-[#E0E3E8]">
        <div className="codoc-container">
          <div className="text-xs text-[#4B5768] mb-5 flex items-center gap-2">
            <Link to="/" className="text-[#006EB6] hover:underline">
              Inicio
            </Link>
            <span>/</span>
            <Link to="/equipo" className="text-[#006EB6] hover:underline">
              Equipo
            </Link>
            <span>/</span>
            <span>{member.fullName}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 items-start">
            {/* Photo & Academic Links */}
            <Reveal className="lg:col-span-4">
              <div className="border border-[#E0E3E8] bg-[#F5F4EF] p-3 rounded-2xl shadow-[0_6px_22px_rgba(10,38,71,0.05)]">
                <div className="aspect-square bg-gradient-to-br from-[#0A2647] via-[#0B3B60] to-[#0B6079] rounded-xl overflow-hidden flex items-center justify-center">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.fullName}
                      style={{ objectPosition: member.photoPosition }}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="w-28 h-28 rounded-full bg-white/12 border border-white/25 flex items-center justify-center text-4xl font-bold tracking-[0.06em] text-white">
                      {member.monogram}
                    </span>
                  )}
                </div>

                <div className="p-3 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0A2647]">
                    Perfiles académicos
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sanitizeHref(member.orcidUrl) && (
                      <a
                        href={sanitizeHref(member.orcidUrl)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 lg:py-1 min-h-[38px] lg:min-h-0 text-xs font-semibold bg-white border border-[#E0E3E8] rounded-full text-[#0A2647] hover:border-[#006EB6] hover:text-[#006EB6]"
                      >
                        ORCID <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {sanitizeHref(member.scholarUrl) && (
                      <a
                        href={sanitizeHref(member.scholarUrl)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 lg:py-1 min-h-[38px] lg:min-h-0 text-xs font-semibold bg-white border border-[#E0E3E8] rounded-full text-[#0A2647] hover:border-[#006EB6] hover:text-[#006EB6]"
                      >
                        Google Scholar <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {sanitizeHref(member.researchgateUrl) && (
                      <a
                        href={sanitizeHref(member.researchgateUrl)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 lg:py-1 min-h-[38px] lg:min-h-0 text-xs font-semibold bg-white border border-[#E0E3E8] rounded-full text-[#0A2647] hover:border-[#006EB6] hover:text-[#006EB6]"
                      >
                        ResearchGate <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {sanitizeHref(member.academiaUrl) && (
                      <a
                        href={sanitizeHref(member.academiaUrl)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 lg:py-1 min-h-[38px] lg:min-h-0 text-xs font-semibold bg-white border border-[#E0E3E8] rounded-full text-[#0A2647] hover:border-[#006EB6] hover:text-[#006EB6]"
                      >
                        Academia.edu <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {sanitizeHref(member.linkedinUrl) && (
                      <a
                        href={sanitizeHref(member.linkedinUrl)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 lg:py-1 min-h-[38px] lg:min-h-0 text-xs font-semibold bg-white border border-[#E0E3E8] rounded-full text-[#0A2647] hover:border-[#006EB6] hover:text-[#006EB6]"
                      >
                        LinkedIn <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {sanitizeHref(member.websiteUrl) && (
                      <a
                        href={sanitizeHref(member.websiteUrl)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 lg:py-1 min-h-[38px] lg:min-h-0 text-xs font-semibold bg-white border border-[#E0E3E8] rounded-full text-[#0A2647] hover:border-[#006EB6] hover:text-[#006EB6]"
                      >
                        {member.websiteUrl!.replace(/^https?:\/\//i, '').replace(/\/$/, '')}{' '}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {!sanitizeHref(member.orcidUrl) &&
                      !sanitizeHref(member.scholarUrl) &&
                      !sanitizeHref(member.researchgateUrl) &&
                      !sanitizeHref(member.academiaUrl) &&
                      !sanitizeHref(member.linkedinUrl) &&
                      !sanitizeHref(member.websiteUrl) && (
                        <span className="text-xs text-[#4B5768]">
                          Afiliación oficial: ILCL · PUCV.
                        </span>
                      )}
                  </div>

                  {member.showEmail && member.institutionalEmail && (
                    <div className="pt-2 border-t border-[#E0E3E8]">
                      <a
                        href={`mailto:${member.institutionalEmail}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006EB6] hover:underline"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {member.institutionalEmail}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Bio in 3rd Person + Personal Lines + Publications */}
            <Reveal delay={0.08} className="lg:col-span-8">
              <span className="inline-block px-3 py-1 text-[0.74rem] font-bold uppercase tracking-[0.06em] rounded-full bg-[#E6F4F6] text-[#0B6079] mb-2">
                {member.roleTitle}
              </span>
              <h1 className="text-[clamp(1.8rem,2.8vw,2.45rem)] font-bold text-[#0A2647] leading-tight">
                {member.fullName}
              </h1>
              <p className="text-sm font-medium text-[#4B5768] mt-1 mb-6">
                {member.academicDegree}
              </p>

              <div className="border-t-[2px] border-t-[#0A2647] pt-5 mb-7">
                <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-[#4B5768] mb-2">
                  Reseña biográfica
                </h2>
                <p className="text-[1.01rem] leading-[1.75] text-[#17202E]">
                  {member.bioThirdPerson}
                </p>
              </div>

              {/* Líneas personales / palabras clave bajo la biografía */}
              <div className="mb-9">
                <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-[#4B5768] mb-3">
                  Líneas y palabras clave de investigación
                </h2>
                <div className="flex flex-wrap gap-2">
                  {member.personalLines.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 text-xs font-semibold bg-[#F5F4EF] border border-[#E0E3E8] rounded-full text-[#0A2647]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Publicaciones del integrante con clic directo al enlace/DOI */}
              <div className="border-t border-[#E0E3E8] pt-7">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h2 className="text-lg font-bold text-[#0A2647] flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#0B6079]" />
                    Publicaciones, ponencias y tesis ({memberPublications.length})
                  </h2>
                  <Link
                    to="/publicaciones"
                    className="text-xs font-semibold text-[#006EB6] hover:underline"
                  >
                    Ver archivo completo
                  </Link>
                </div>

                {memberPublications.length === 0 ? (
                  <p className="text-sm text-[#4B5768] bg-[#F5F4EF] p-4 rounded-[3px] border border-[#E0E3E8]">
                    Sin publicaciones individuales registradas por el momento.
                  </p>
                ) : (
                  <div className="divide-y divide-[#E0E3E8] border-y border-[#E0E3E8]">
                    {memberPublications.map((pub) => (
                      <div key={pub.id} className="py-4">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-[0.05em] rounded-full bg-[#E8EFF7] text-[#0A2647]">
                            {pub.pubType}
                          </span>
                          <span className="text-xs font-semibold text-[#4B5768] tabular-nums">
                            {pub.yearLabel ?? pub.year}
                          </span>
                          {pub.awardNote && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[0.68rem] font-bold rounded-[2px] bg-[#FEF3C7] text-[#92400E]">
                              <Award className="w-3 h-3" />
                              Premio
                            </span>
                          )}
                        </div>
                        <h3 className="text-[1rem] font-bold text-[#0A2647] leading-snug">
                          {sanitizeHref(pub.doiOrUrl) ? (
                            <a
                              href={sanitizeHref(pub.doiOrUrl)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-[#006EB6] inline-flex items-baseline gap-1.5"
                            >
                              <span>{pub.title}</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#006EB6]" />
                            </a>
                          ) : (
                            pub.title
                          )}
                        </h3>
                        <p className="text-xs text-[#4B5768] mt-1">
                          {pub.authors} · <em>{pub.venue}</em>
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2.5">
                          {sanitizeHref(pub.doiOrUrl) && (
                            <a
                              href={sanitizeHref(pub.doiOrUrl)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-editorial btn-editorial-subtle py-1 px-2.5 text-xs"
                            >
                              Abrir enlace / DOI
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {sanitizeHref(pub.pdfUrl) && (
                            <a
                              href={sanitizeHref(pub.pdfUrl)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-editorial btn-editorial-subtle py-1 px-2.5 text-xs"
                            >
                              <FileText className="w-3 h-3" />
                              Descargar PDF
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-8">
                <Link to="/equipo" className="btn-editorial btn-editorial-outline">
                  <ArrowLeft className="w-4 h-4" />
                  Volver al equipo
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
