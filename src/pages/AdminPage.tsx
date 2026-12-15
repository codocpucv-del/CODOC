import React, { useEffect, useState } from 'react';
import { Archive, Cloud, HardDrive, Lock, LogOut, ShieldCheck } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { AdminGeneralTab, AdminLinesTab } from '../components/admin/AdminGeneralAndLines';
import { AdminProjectsTab, AdminTeamTab } from '../components/admin/AdminTeamAndProjects';
import { AdminNewsTab, AdminPublicationsTab } from '../components/admin/AdminPublicationsAndNews';
import {
  AdminBackupTab,
  AdminCorpusKwicTab,
  AdminMessagesTab,
} from '../components/admin/AdminCorpusKwicInboxBackup';
import { AdminMfaGate } from '../components/admin/AdminMfaGate';
import { AdminSecurityTab } from '../components/admin/AdminSecurityTab';

type AdminTab =
  | 'general'
  | 'lineas'
  | 'equipo'
  | 'proyectos'
  | 'publicaciones'
  | 'kwic'
  | 'noticias'
  | 'mensajes'
  | 'respaldo'
  | 'seguridad';

export const AdminPage: React.FC = () => {
  const {
    db,
    isCloudConnected,
    isAdminAuthenticated,
    adminAuthStage,
    adminEmail,
    loginAdmin,
    logoutAdmin,
    downloadFullZipBackup,
  } = useCodoc();

  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  const [tab, setTab] = useState<AdminTab>('general');

  // Evita que buscadores indexen el panel de gestión editorial
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !meta;
    const prevContent = meta?.getAttribute('content') ?? null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.content = 'noindex, nofollow, noarchive';
    return () => {
      if (!meta) return;
      if (created) {
        meta.remove();
      } else if (prevContent !== null) {
        meta.content = prevContent;
      }
    };
  }, []);

  const unreadCount = db.contactMessages.filter((m) => !m.isRead).length;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoggingIn(true);
    try {
      const res = await loginAdmin(emailInput, passwordInput);
      if (!res.ok) {
        setAuthError(res.error ?? 'Error al iniciar sesión');
      } else {
        setPasswordInput('');
      }
    } finally {
      setLoggingIn(false);
    }
  };

  if (adminAuthStage === 'mfa_enroll' || adminAuthStage === 'mfa_verify') {
    return <AdminMfaGate />;
  }

  if (!isAdminAuthenticated) {
    return (
      <section className="py-16 bg-[#F5F4EF]/60 min-h-[72vh]">
        <div className="codoc-container max-w-md">
          <div className="bg-white border border-[#E0E3E8] border-t-[3px] border-t-[#0A2647] p-7 rounded-[4px] shadow-[0_10px_28px_rgba(10,38,71,0.06)]">
            <div className="flex items-center gap-2 text-[#0A2647] mb-2">
              <Lock className="w-5 h-5 text-[#0B6079]" aria-hidden="true" />
              <h1 className="text-xl font-bold">Panel de Gestión Editorial</h1>
            </div>
            <p className="text-xs text-[#4B5768] mb-5">
              Acceso restringido al equipo editorial de CODOC con la cuenta institucional titular.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-login-email"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1"
                >
                  Correo titular
                </label>
                <input
                  id="admin-login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="cuenta.titular@dominio.com"
                  className="field-editorial w-full"
                />
              </div>
              <div>
                <label
                  htmlFor="admin-login-password"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1"
                >
                  Contraseña
                </label>
                <input
                  id="admin-login-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  className="field-editorial w-full"
                />
              </div>
              {authError && (
                <p
                  role="alert"
                  className="text-xs text-[#A81916] bg-[#FEF2F2] border border-[#FECACA] p-2.5 rounded-[3px]"
                >
                  {authError}
                </p>
              )}
              <button
                type="submit"
                disabled={loggingIn}
                className="btn-editorial btn-editorial-primary w-full disabled:opacity-60"
              >
                {loggingIn ? 'Verificando…' : 'Ingresar al panel CODOC'}
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 bg-[#F5F4EF]/60 min-h-[76vh]">
        <div className="codoc-container">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#0A2647]">Panel de Administración CODOC</h1>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5768] mt-1">
                <span>
                  Sesión activa: <strong className="text-[#0A2647]">{adminEmail}</strong>
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] font-semibold ${
                    isCloudConnected
                      ? 'bg-[#DCFCE7] text-[#166534]'
                      : 'bg-[#E8EFF7] text-[#0A2647]'
                  }`}
                >
                  {isCloudConnected ? (
                    <>
                      <Cloud className="w-3 h-3" aria-hidden="true" /> Sincronización en la nube activa
                    </>
                  ) : (
                    <>
                      <HardDrive className="w-3 h-3" aria-hidden="true" /> Modo borrador local en este navegador
                    </>
                  )}
                </span>
                {isCloudConnected && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] font-semibold bg-[#E6F4F6] text-[#0B6079]">
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" /> 2FA · AAL2 verificado
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => downloadFullZipBackup()}
                className="btn-editorial btn-editorial-teal text-xs"
              >
                <Archive className="w-4 h-4" />
                Respaldo completo .ZIP
              </button>
              <button
                type="button"
                onClick={() => logoutAdmin('local')}
                className="btn-editorial btn-editorial-outline text-xs"
              >
                <LogOut className="w-4 h-4" />
                Cerrar sesión
              </button>
            </div>
          </div>

          {/* 10 Module Tabs con roles ARIA (scroll horizontal limpio en móvil/tablet, wrap en desktop) */}
          <div
            role="tablist"
            aria-label="Secciones de administración"
            className="flex flex-nowrap overflow-x-auto lg:flex-wrap gap-1.5 border-b border-[#E0E3E8] pb-3 mb-6"
          >
            {(
              [
                ['general', 'Portada y Quiénes somos'],
                ['lineas', 'Líneas y Ejemplos'],
                ['equipo', 'Equipo'],
                ['proyectos', 'Proyectos'],
                ['publicaciones', `Publicaciones (${db.publications.length})`],
                ['kwic', `Corpus y KWIC (${db.kwicEntries.length})`],
                ['noticias', `Noticias (${db.news.length})`],
                ['mensajes', `Mensajes (${unreadCount})`],
                ['respaldo', 'Respaldo y Restauración'],
                ['seguridad', 'Seguridad y 2FA'],
              ] as Array<[AdminTab, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`shrink-0 px-3 py-2.5 lg:py-2 min-h-[40px] lg:min-h-0 text-xs font-semibold rounded-[3px] border transition-colors cursor-pointer tabular-nums ${
                  tab === key
                    ? 'bg-[#0A2647] text-white border-[#0A2647]'
                    : 'bg-white text-[#17202E] border-[#E0E3E8] hover:border-[#006EB6] hover:text-[#006EB6]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div role="tabpanel">
            {tab === 'general' && <AdminGeneralTab />}
            {tab === 'lineas' && <AdminLinesTab />}
            {tab === 'equipo' && <AdminTeamTab />}
            {tab === 'proyectos' && <AdminProjectsTab />}
            {tab === 'publicaciones' && <AdminPublicationsTab />}
            {tab === 'kwic' && <AdminCorpusKwicTab />}
            {tab === 'noticias' && <AdminNewsTab />}
            {tab === 'mensajes' && <AdminMessagesTab />}
            {tab === 'respaldo' && <AdminBackupTab />}
            {tab === 'seguridad' && <AdminSecurityTab />}
          </div>
        </div>
      </section>
  );
};

export default AdminPage;
