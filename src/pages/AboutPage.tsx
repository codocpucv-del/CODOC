import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { EditorialImageStage, PageTransition, Reveal } from '../components/MotionPrimitives';

export const AboutPage: React.FC = () => {
  const { db } = useCodoc();

  return (
    <PageTransition>
      <section className="py-12 lg:py-16 bg-white border-b border-[#E0E3E8]">
        <div className="codoc-container">
          <div className="text-xs text-[#4B5768] mb-4 flex items-center gap-2">
            <Link to="/" className="text-[#006EB6] hover:underline">
              Inicio
            </Link>
            <span>/</span>
            <span>Quiénes somos</span>
          </div>

          <Reveal immediate>
            <h1 className="text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#0A2647] mb-7">
              Quiénes somos
            </h1>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <Reveal immediate delay={0.05} className="lg:col-span-6 flex flex-col justify-between">
              <div className="border-t-[2px] border-t-[#0A2647] pt-5">
                <p className="text-[1.06rem] leading-[1.78] text-[#17202E]">
                  {db.siteSettings.aboutParagraph}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/lineas" className="btn-editorial btn-editorial-primary">
                  Ver líneas de investigación
                  <ArrowRight className="w-4 h-4 arrow-nudge" />
                </Link>
                <Link to="/equipo" className="btn-editorial btn-editorial-outline">
                  Conocer al equipo
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6 flex">
              <EditorialImageStage
                src={db.siteSettings.groupPhotoUrl}
                alt="Grupo de Investigación CODOC · Campus Sausalito PUCV"
                width={1440}
                height={1082}
                captionLeft="Grupo CODOC · ILCL"
                captionRight="Campus Sausalito · Pontificia Universidad Católica de Valparaíso"
              />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
