import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, CheckCircle2, Shield, AlertCircle } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { EDITORIAL_EASE, EXIT_EASE, Reveal } from '../components/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const { submitContactMessage } = useCodoc();
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [subjectCategory, setSubjectCategory] = useState('Solicitud de corpus completo');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const mountedAtRef = useRef<number>(Date.now());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const cleanName = senderName.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMessage = message.trim();
    if (cleanName.length < 2 || !cleanEmail || cleanMessage.length < 10) {
      setSubmitError(
        'Completa tu nombre (mín. 2 caracteres), un correo válido y un mensaje de al menos 10 caracteres.'
      );
      return;
    }
    setSending(true);
    try {
      await submitContactMessage(
        {
          senderName: cleanName,
          senderEmail: cleanEmail,
          institution: institution.trim(),
          subjectCategory,
          message: cleanMessage,
        },
        honeypot,
        Date.now() - mountedAtRef.current
      );
      setSubmitted(true);
      setSenderName('');
      setSenderEmail('');
      setInstitution('');
      setMessage('');
      setHoneypot('');
      mountedAtRef.current = Date.now();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'No pudimos enviar tu consulta. Revisa tu conexión e inténtalo de nuevo.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="py-12 bg-white border-b border-[#E0E3E8]">
      <div className="codoc-container max-w-4xl">
        <nav aria-label="Ruta de navegación" className="text-xs text-[#4B5768] mb-4">
          <ol className="flex items-center gap-2">
            <li>
              <Link to="/" className="text-[#006EB6] hover:underline">
                Inicio
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Contacto</li>
          </ol>
        </nav>

        <Reveal immediate>
          <h1 className="text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#0A2647] mb-3">
            Formulario de contacto
          </h1>
          <p className="text-[1.02rem] text-[#4B5768] max-w-[68ch] mb-8">
            Escríbenos para solicitar acceso al corpus completo, coordinar talleres con establecimientos educacionales, proponer colaboraciones académicas o consultar por tesis y publicaciones.
          </p>
        </Reveal>

        <div className="border border-[#E0E3E8] border-t-[3px] border-t-[#0A2647] bg-[#F5F4EF]/60 p-6 sm:p-8 rounded-[4px]">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="contact-success"
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.24, ease: EDITORIAL_EASE },
                }}
                exit={{
                  opacity: 0,
                  y: -6,
                  transition: { duration: 0.14, ease: EXIT_EASE },
                }}
                className="bg-white border border-[#BBF7D0] p-6 rounded-[4px] flex flex-col sm:flex-row items-start gap-4"
              >
                <motion.span
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="shrink-0"
                >
                  <CheckCircle2 className="w-7 h-7 text-[#3A9D58]" aria-hidden="true" />
                </motion.span>
                <div>
                  <h2 className="text-lg font-bold text-[#0A2647]">
                    Tu consulta fue recibida correctamente
                  </h2>
                  <p className="text-sm text-[#4B5768] mt-1">
                    El equipo CODOC revisará tu mensaje en la bandeja institucional y responderá al correo que indicaste.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-editorial btn-editorial-outline mt-4 text-xs"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.2 } }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {/* Campo honeypot anti-spam oculto para usuarios humanos */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Sitio web</label>
                  <input
                    id="website-field"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="md:col-span-2 flex items-start gap-2.5 p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm rounded-[3px]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1.5"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={120}
                    type="text"
                    autoComplete="name"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Ej. Dra. Camila Rojas"
                    className="field-editorial w-full"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1.5"
                  >
                    Correo electrónico *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    required
                    maxLength={180}
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="nombre@institucion.cl"
                    className="field-editorial w-full"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-institution"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1.5"
                  >
                    Institución / Universidad / Colegio
                  </label>
                  <input
                    id="contact-institution"
                    name="organization"
                    maxLength={160}
                    type="text"
                    autoComplete="organization"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="Opcional"
                    className="field-editorial w-full"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1.5"
                  >
                    Motivo de la consulta
                  </label>
                  <select
                    id="contact-subject"
                    name="subjectCategory"
                    value={subjectCategory}
                    onChange={(e) => setSubjectCategory(e.target.value)}
                    className="field-editorial w-full"
                  >
                    <option value="Solicitud de corpus completo">Solicitud de corpus completo</option>
                    <option value="Talleres y vinculación escolar / universitaria">
                      Talleres y vinculación escolar / universitaria
                    </option>
                    <option value="Colaboración académica o investigación">
                      Colaboración académica o investigación
                    </option>
                    <option value="Consulta sobre publicaciones o tesis">
                      Consulta sobre publicaciones o tesis
                    </option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1.5"
                  >
                    Mensaje *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={4000}
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuéntanos en qué podemos ayudarte o qué muestra o corpus necesitas…"
                    className="field-editorial w-full resize-y"
                  />
                </div>

                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#4B5768] inline-flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-[#0B6079] shrink-0" aria-hidden="true" />
                    Formulario protegido anti-spam · Entrega directa al equipo CODOC (ILCL · PUCV).
                  </p>
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-editorial btn-editorial-primary disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    {sending ? 'Enviando…' : 'Enviar mensaje'}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
