import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import type {
  CodocDatabase,
  ContactMessage,
  CorpusCard,
  KwicEntry,
  NewsItem,
  ProjectItem,
  PublicationItem,
  ResearchLine,
  SiteSettings,
  TeamMember,
} from '../types/codoc';
import { SEED_DATA } from '../data/seedData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  checkIsCodocAdmin,
  fetchAllFromSupabase,
  removeRow,
  replaceAllKwicEntriesInCloud,
  sendContactAndNotify,
  syncCorpusCard,
  syncFullBackupToCloud,
  syncKwicEntry,
  syncMessageRead,
  syncNewsItem,
  syncProject,
  syncPublication,
  syncResearchLine,
  syncSiteSettings,
  syncTeamMember,
  uploadFileToStorage,
} from '../services/codocApi';
import {
  escapeCsvCell,
  safeJsonParse,
  validateFileMagicBytes,
  validatePasswordStrength,
} from '../utils/security';

const STORAGE_KEY = 'codoc_pucv_db_v2';
const IDLE_LOGOUT_MS = 20 * 60 * 1000; // 20 minutos de inactividad
const IDLE_WARNING_MS = 18 * 60 * 1000; // Aviso a los 18 minutos
const MAX_BACKUP_BYTES = 25 * 1024 * 1024; // 25 MB máx. para restauración

export type AdminAuthStage = 'signed_out' | 'mfa_enroll' | 'mfa_verify' | 'authenticated';

export interface MfaEnrollmentInfo {
  factorId: string;
  qrCode: string;
  secret: string;
}

interface ToastState {
  message: string;
  id: number;
}

interface CodocContextValue {
  db: CodocDatabase;
  isLoading: boolean;
  isCloudConnected: boolean;
  toast: ToastState | null;
  showToast: (message: string) => void;
  isAdminAuthenticated: boolean;
  adminAuthStage: AdminAuthStage;
  mfaEnrollment: MfaEnrollmentInfo | null;
  adminEmail: string | null;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  verifyAdminMfa: (code: string) => Promise<{ ok: boolean; error?: string }>;
  cancelAdminMfa: () => Promise<void>;
  logoutAdmin: (scope?: 'local' | 'global') => Promise<void>;
  changeAdminPassword: (newPassword: string) => Promise<{ ok: boolean; error?: string }>;
  uploadMediaFile: (file: File, folder: string) => Promise<string>;
  uploadPdfFile: (file: File, folder: string) => Promise<string>;
  updateSiteSettings: (settings: SiteSettings) => Promise<void>;
  upsertResearchLine: (line: ResearchLine) => Promise<void>;
  deleteResearchLine: (id: string) => Promise<void>;
  upsertTeamMember: (member: TeamMember) => Promise<void>;
  deleteTeamMember: (id: string) => Promise<void>;
  upsertProject: (project: ProjectItem) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  upsertPublication: (pub: PublicationItem) => Promise<void>;
  deletePublication: (id: string) => Promise<void>;
  upsertCorpusCard: (card: CorpusCard) => Promise<void>;
  deleteCorpusCard: (id: string) => Promise<void>;
  upsertKwicEntry: (entry: KwicEntry) => Promise<void>;
  importKwicEntries: (entries: KwicEntry[], replaceAll?: boolean) => Promise<void>;
  deleteKwicEntry: (id: string) => Promise<void>;
  upsertNews: (item: NewsItem) => Promise<void>;
  deleteNews: (id: string) => Promise<void>;
  submitContactMessage: (
    msg: Omit<ContactMessage, 'id' | 'isRead' | 'createdAt'>,
    honeypot?: string,
    elapsedMs?: number
  ) => Promise<void>;
  toggleMessageRead: (id: string, isRead: boolean) => Promise<void>;
  deleteContactMessage: (id: string) => Promise<void>;
  downloadFullZipBackup: (onProgress?: (pct: number, label: string) => void) => Promise<void>;
  restoreFromBackupFile: (file: File) => Promise<void>;
  refreshFromCloud: () => Promise<void>;
  resetDemoData: () => void;
}

const CodocContext = createContext<CodocContextValue | null>(null);

function loadInitialDb(): CodocDatabase {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_DATA;
    const parsed = safeJsonParse<Partial<CodocDatabase>>(raw);
    return {
      siteSettings: parsed.siteSettings ?? SEED_DATA.siteSettings,
      researchLines: parsed.researchLines ?? SEED_DATA.researchLines,
      teamMembers: parsed.teamMembers ?? SEED_DATA.teamMembers,
      projects: parsed.projects ?? SEED_DATA.projects,
      publications: parsed.publications ?? SEED_DATA.publications,
      corpora: parsed.corpora ?? SEED_DATA.corpora,
      kwicEntries: parsed.kwicEntries ?? SEED_DATA.kwicEntries,
      news: parsed.news ?? SEED_DATA.news,
      // Privacidad: nunca hidratar mensajes de contacto (PII) desde localStorage
      contactMessages: [],
    };
  } catch {
    return SEED_DATA;
  }
}

export const CodocProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [db, setDb] = useState<CodocDatabase>(loadInitialDb);
  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [adminAuthStage, setAdminAuthStage] = useState<AdminAuthStage>('signed_out');
  const [mfaEnrollment, setMfaEnrollment] = useState<MfaEnrollmentInfo | null>(null);
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const lastActivityRef = useRef<number>(Date.now());
  const idleWarnedRef = useRef<boolean>(false);

  const isAdminAuthenticated = adminAuthStage === 'authenticated';

  useEffect(() => {
    try {
      // Privacidad: excluye contactMessages (PII de terceros) del almacenamiento local del navegador
      const { contactMessages: _omit, ...publicCache } = db;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...publicCache, contactMessages: [] }));
    } catch {
      // Ignora cuota de localStorage en modo preview con archivos binarios grandes
    }
  }, [db]);

  const hydrateFromCloud = useCallback(async (includeMessages: boolean) => {
    if (!isSupabaseConfigured) {
      setIsLoading(false);
      return;
    }
    try {
      const cloud = await fetchAllFromSupabase(includeMessages);
      if (cloud) {
        setDb((prev) => ({
          siteSettings: cloud.siteSettings ?? prev.siteSettings,
          researchLines: cloud.researchLines ?? prev.researchLines,
          teamMembers: cloud.teamMembers ?? prev.teamMembers,
          projects: cloud.projects ?? prev.projects,
          publications: cloud.publications ?? prev.publications,
          corpora: cloud.corpora ?? prev.corpora,
          kwicEntries: cloud.kwicEntries ?? prev.kwicEntries,
          news: cloud.news ?? prev.news,
          contactMessages: includeMessages ? (cloud.contactMessages ?? prev.contactMessages) : [],
        }));
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearAdminState = useCallback(() => {
    setAdminAuthStage('signed_out');
    setMfaEnrollment(null);
    setMfaFactorId(null);
    setAdminEmail(null);
    setDb((prev) => ({ ...prev, contactMessages: [] }));
  }, []);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ message, id });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3400);
  }, []);

  const evaluateMfaSession = useCallback(
    async (emailFallback: string): Promise<{ ok: boolean; stage: AdminAuthStage; error?: string }> => {
      if (!isSupabaseConfigured || !supabase) {
        return { ok: false, stage: 'signed_out', error: 'Supabase no está configurado.' };
      }

      // 1. Verifica que la cuenta pertenezca a la lista blanca public.admin_users
      const isAllowedAdmin = await checkIsCodocAdmin();
      if (!isAllowedAdmin) {
        await supabase.auth.signOut({ scope: 'local' });
        clearAdminState();
        return {
          ok: false,
          stage: 'signed_out',
          error: 'Esta cuenta no está autorizada para acceder al panel editorial de CODOC.',
        };
      }

      // 2. Comprueba nivel de aseguramiento (AAL1 vs AAL2)
      const { data: aalData, error: aalError } =
        await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (aalError) {
        return {
          ok: false,
          stage: 'signed_out',
          error: 'No se pudo verificar el estado de doble autenticación (2FA).',
        };
      }

      const { data: factorsData } = await supabase.auth.mfa.listFactors();
      const verifiedTotp = factorsData?.totp?.find((f) => f.status === 'verified') ?? null;

      setAdminEmail(emailFallback);

      if (aalData?.currentLevel === 'aal2' && verifiedTotp) {
        setMfaFactorId(verifiedTotp.id);
        setMfaEnrollment(null);
        setAdminAuthStage('authenticated');
        lastActivityRef.current = Date.now();
        idleWarnedRef.current = false;
        await hydrateFromCloud(true);
        return { ok: true, stage: 'authenticated' };
      }

      if (verifiedTotp) {
        // Tiene 2FA enrolado: exigir código de 6 dígitos para elevar a AAL2
        setMfaFactorId(verifiedTotp.id);
        setMfaEnrollment(null);
        setAdminAuthStage('mfa_verify');
        return { ok: true, stage: 'mfa_verify' };
      }

      // Aún no tiene factor TOTP verificado: limpiar factores incompletos y enrolar 2FA obligatorio
      const unverifiedFactors = (factorsData?.all ?? []).filter(
        (f) => f.factor_type === 'totp' && f.status !== 'verified'
      );
      for (const stale of unverifiedFactors) {
        await supabase.auth.mfa.unenroll({ factorId: stale.id }).catch(() => undefined);
      }

      const { data: enrollData, error: enrollError } = await supabase.auth.mfa.enroll({
        factorType: 'totp',
        friendlyName: 'CODOC Admin Authenticator',
        issuer: 'CODOC PUCV',
      });

      if (enrollError || !enrollData) {
        return {
          ok: false,
          stage: 'signed_out',
          error:
            'No se pudo iniciar la configuración de doble autenticación (2FA). Verifica que TOTP esté activo en Supabase Auth.',
        };
      }

      setMfaFactorId(enrollData.id);
      setMfaEnrollment({
        factorId: enrollData.id,
        qrCode: enrollData.totp.qr_code,
        secret: enrollData.totp.secret,
      });
      setAdminAuthStage('mfa_enroll');
      return { ok: true, stage: 'mfa_enroll' };
    },
    [clearAdminState, hydrateFromCloud]
  );

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setIsLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      const user = data.session?.user;
      if (user) {
        const res = await evaluateMfaSession(user.email ?? 'Cuenta titular');
        if (res.stage !== 'authenticated') {
          await hydrateFromCloud(false);
        }
      } else {
        await hydrateFromCloud(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        clearAdminState();
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [clearAdminState, evaluateMfaSession, hydrateFromCloud]);

  const logoutAdmin = useCallback(
    async (scope: 'local' | 'global' = 'local') => {
      if (isSupabaseConfigured && supabase) {
        await supabase.auth.signOut({ scope });
      }
      clearAdminState();
      showToast(
        scope === 'global'
          ? 'Se cerraron todas las sesiones activas en todos los dispositivos'
          : 'Sesión cerrada de forma segura'
      );
    },
    [clearAdminState, showToast]
  );

  // Cierre automático por inactividad (20 min) cuando el panel admin está abierto
  useEffect(() => {
    if (!isAdminAuthenticated) return;
    lastActivityRef.current = Date.now();
    idleWarnedRef.current = false;

    const markActivity = () => {
      lastActivityRef.current = Date.now();
      idleWarnedRef.current = false;
    };

    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll'];
    events.forEach((ev) => window.addEventListener(ev, markActivity, { passive: true }));

    const timer = window.setInterval(() => {
      const idleMs = Date.now() - lastActivityRef.current;
      if (idleMs >= IDLE_LOGOUT_MS) {
        logoutAdmin('local').then(() => {
          showToast('Sesión cerrada automáticamente tras 20 minutos de inactividad.');
        });
      } else if (idleMs >= IDLE_WARNING_MS && !idleWarnedRef.current) {
        idleWarnedRef.current = true;
        showToast('Tu sesión editorial expirará en 2 minutos por inactividad.');
      }
    }, 15_000);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, markActivity));
      window.clearInterval(timer);
    };
  }, [isAdminAuthenticated, logoutAdmin, showToast]);

  const loginAdmin = useCallback(
    async (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: normalized,
          password,
        });
        if (error) {
          const msg = error.message.toLowerCase();
          if (msg.includes('invalid login') || msg.includes('invalid credentials')) {
            return { ok: false, error: 'Correo o contraseña incorrectos. Verifica tus credenciales.' };
          }
          if (msg.includes('too many requests') || msg.includes('rate limit')) {
            return { ok: false, error: 'Demasiados intentos seguidos. Espera un momento e intenta de nuevo.' };
          }
          return { ok: false, error: 'No fue posible iniciar sesión. Verifica tu conexión e intenta nuevamente.' };
        }

        const evalRes = await evaluateMfaSession(data.user?.email ?? normalized);
        if (!evalRes.ok) {
          return { ok: false, error: evalRes.error };
        }
        if (evalRes.stage === 'authenticated') {
          showToast('Sesión verificada (2FA activo) en el panel editorial CODOC');
        }
        return { ok: true };
      }

      // Modo borrador local permitido SOLO en desarrollo (nunca en builds de producción)
      if (import.meta.env.DEV) {
        const isExpectedLocalAccount =
          normalized.startsWith('codoc.') && normalized.endsWith('@gmail.com') && password.length >= 4;
        if (isExpectedLocalAccount) {
          setAdminAuthStage('authenticated');
          setAdminEmail(normalized);
          showToast('Sesión editorial iniciada en modo desarrollo local');
          return { ok: true };
        }
      }

      return {
        ok: false,
        error: 'Credenciales inválidas o servicio de autenticación no disponible.',
      };
    },
    [evaluateMfaSession, showToast]
  );

  const verifyAdminMfa = useCallback(
    async (code: string) => {
      if (!isSupabaseConfigured || !supabase || !mfaFactorId) {
        return { ok: false, error: 'No hay una verificación 2FA en curso. Inicia sesión nuevamente.' };
      }
      const cleanCode = code.replace(/\D/g, '');
      if (cleanCode.length !== 6) {
        return { ok: false, error: 'Ingresa el código numérico de 6 dígitos de tu app autenticadora.' };
      }

      const { error } = await supabase.auth.mfa.challengeAndVerify({
        factorId: mfaFactorId,
        code: cleanCode,
      });

      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes('rate limit') || msg.includes('too many')) {
          return { ok: false, error: 'Demasiados intentos de código. Espera un minuto y vuelve a intentar.' };
        }
        return {
          ok: false,
          error: 'Código incorrecto o expirado. Revisa la hora de tu dispositivo e intenta con el código actual.',
        };
      }

      // Confirmar nivel AAL2 real tras verificar el factor
      const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (aal?.currentLevel !== 'aal2') {
        return {
          ok: false,
          error: 'No se pudo elevar la sesión a nivel AAL2. Intenta iniciar sesión nuevamente.',
        };
      }

      setMfaEnrollment(null);
      setAdminAuthStage('authenticated');
      lastActivityRef.current = Date.now();
      idleWarnedRef.current = false;
      await hydrateFromCloud(true);
      showToast('Doble autenticación verificada (AAL2). Bienvenido al panel CODOC.');
      return { ok: true };
    },
    [hydrateFromCloud, mfaFactorId, showToast]
  );

  const cancelAdminMfa = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut({ scope: 'local' });
    }
    clearAdminState();
  }, [clearAdminState]);

  const changeAdminPassword = useCallback(
    async (newPassword: string) => {
      const check = validatePasswordStrength(newPassword);
      if (!check.valid) {
        return { ok: false, error: check.reason };
      }
      if (!isSupabaseConfigured || !supabase) {
        return { ok: false, error: 'Cambio de contraseña disponible solo con Supabase conectado.' };
      }
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        return {
          ok: false,
          error: 'No se pudo actualizar la contraseña. Verifica que cumpla la política de seguridad.',
        };
      }
      showToast('Contraseña actualizada correctamente');
      return { ok: true };
    },
    [showToast]
  );

  const uploadMediaFile = useCallback(
    async (file: File, folder: string) => {
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
        showToast('Solo se admiten imágenes PNG, JPG o WebP');
        throw new Error('Formato no admitido');
      }
      if (file.size > 10 * 1024 * 1024) {
        showToast('La imagen supera el máximo recomendado de 10 MB');
        throw new Error('Archivo demasiado grande');
      }
      const validHeader = await validateFileMagicBytes(file, 'image');
      if (!validHeader) {
        showToast('El archivo no corresponde a una imagen PNG, JPG o WebP válida');
        throw new Error('Contenido binario inválido');
      }
      const url = await uploadFileToStorage(file, 'media', folder);
      showToast('Imagen subida correctamente');
      return url;
    },
    [showToast]
  );

  const uploadPdfFile = useCallback(
    async (file: File, folder: string) => {
      if (file.type !== 'application/pdf') {
        showToast('Solo se admiten archivos PDF');
        throw new Error('Formato no admitido');
      }
      if (file.size > 25 * 1024 * 1024) {
        showToast('El PDF supera el límite de seguridad de 25 MB');
        throw new Error('Archivo demasiado grande');
      }
      const validHeader = await validateFileMagicBytes(file, 'pdf');
      if (!validHeader) {
        showToast('El archivo seleccionado no tiene una cabecera PDF válida');
        throw new Error('Contenido PDF inválido');
      }
      const url = await uploadFileToStorage(file, 'documents', folder);
      showToast('Documento PDF cargado correctamente');
      return url;
    },
    [showToast]
  );

  const runCloudMutation = useCallback(
    async <T,>(action: () => Promise<T>): Promise<T> => {
      try {
        return await action();
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'No se pudo sincronizar el cambio con Supabase.';
        showToast(msg);
        throw err;
      }
    },
    [showToast]
  );

  const updateSiteSettings = useCallback(
    async (siteSettings: SiteSettings) => {
      await runCloudMutation(() => syncSiteSettings(siteSettings));
      setDb((prev) => ({ ...prev, siteSettings }));
      showToast('Configuración general guardada en la nube');
    },
    [runCloudMutation, showToast]
  );

  const upsertResearchLine = useCallback(
    async (line: ResearchLine) => {
      const savedId = await runCloudMutation(() => syncResearchLine(line));
      const nextLine = { ...line, id: savedId };
      setDb((prev) => {
        const exists = prev.researchLines.some((item) => item.id === line.id || item.id === savedId);
        return {
          ...prev,
          researchLines: exists
            ? prev.researchLines.map((item) =>
                item.id === line.id || item.id === savedId ? nextLine : item
              )
            : [...prev.researchLines, nextLine],
        };
      });
      showToast('Línea de investigación guardada');
    },
    [runCloudMutation, showToast]
  );

  const deleteResearchLine = useCallback(
    async (id: string) => {
      await runCloudMutation(() => removeRow('research_lines', id));
      setDb((prev) => ({
        ...prev,
        researchLines: prev.researchLines.filter((item) => item.id !== id),
      }));
      showToast('Línea eliminada');
    },
    [runCloudMutation, showToast]
  );

  const upsertTeamMember = useCallback(
    async (member: TeamMember) => {
      const savedId = await runCloudMutation(() => syncTeamMember(member));
      const nextMember = { ...member, id: savedId };
      setDb((prev) => {
        const exists = prev.teamMembers.some((item) => item.id === member.id || item.slug === member.slug);
        return {
          ...prev,
          teamMembers: exists
            ? prev.teamMembers.map((item) =>
                item.id === member.id || item.slug === member.slug ? nextMember : item
              )
            : [...prev.teamMembers, nextMember],
        };
      });
      showToast('Perfil de integrante guardado');
    },
    [runCloudMutation, showToast]
  );

  const deleteTeamMember = useCallback(
    async (id: string) => {
      await runCloudMutation(() => removeRow('team_members', id));
      setDb((prev) => ({
        ...prev,
        teamMembers: prev.teamMembers.filter((m) => m.id !== id),
      }));
      showToast('Integrante eliminado');
    },
    [runCloudMutation, showToast]
  );

  const upsertProject = useCallback(
    async (project: ProjectItem) => {
      const savedId = await runCloudMutation(() => syncProject(project));
      const nextProject = { ...project, id: savedId };
      setDb((prev) => {
        const exists = prev.projects.some((item) => item.id === project.id || item.id === savedId);
        return {
          ...prev,
          projects: exists
            ? prev.projects.map((item) =>
                item.id === project.id || item.id === savedId ? nextProject : item
              )
            : [nextProject, ...prev.projects],
        };
      });
      showToast('Proyecto CODOC guardado');
    },
    [runCloudMutation, showToast]
  );

  const deleteProject = useCallback(
    async (id: string) => {
      await runCloudMutation(() => removeRow('projects', id));
      setDb((prev) => ({
        ...prev,
        projects: prev.projects.filter((item) => item.id !== id),
      }));
      showToast('Proyecto eliminado');
    },
    [runCloudMutation, showToast]
  );

  const upsertPublication = useCallback(
    async (pub: PublicationItem) => {
      const savedId = await runCloudMutation(() => syncPublication(pub));
      const nextPub = { ...pub, id: savedId };
      setDb((prev) => {
        const exists = prev.publications.some((item) => item.id === pub.id || item.id === savedId);
        return {
          ...prev,
          publications: exists
            ? prev.publications.map((item) =>
                item.id === pub.id || item.id === savedId ? nextPub : item
              )
            : [nextPub, ...prev.publications],
        };
      });
      showToast('Publicación / Tesis guardada');
    },
    [runCloudMutation, showToast]
  );

  const deletePublication = useCallback(
    async (id: string) => {
      await runCloudMutation(() => removeRow('publications', id));
      setDb((prev) => ({
        ...prev,
        publications: prev.publications.filter((item) => item.id !== id),
      }));
      showToast('Registro eliminado de publicaciones');
    },
    [runCloudMutation, showToast]
  );

  const upsertCorpusCard = useCallback(
    async (card: CorpusCard) => {
      const savedId = await runCloudMutation(() => syncCorpusCard(card));
      const nextCard = { ...card, id: savedId };
      setDb((prev) => {
        const exists = prev.corpora.some((c) => c.id === card.id || c.code === card.code);
        return {
          ...prev,
          corpora: exists
            ? prev.corpora.map((c) => (c.id === card.id || c.code === card.code ? nextCard : c))
            : [...prev.corpora, nextCard],
        };
      });
      showToast('Ficha de corpus guardada');
    },
    [runCloudMutation, showToast]
  );

  const deleteCorpusCard = useCallback(
    async (id: string) => {
      await runCloudMutation(() => removeRow('corpora', id));
      setDb((prev) => ({
        ...prev,
        corpora: prev.corpora.filter((c) => c.id !== id),
      }));
      showToast('Ficha de corpus eliminada');
    },
    [runCloudMutation, showToast]
  );

  const upsertKwicEntry = useCallback(
    async (entry: KwicEntry) => {
      const savedId = await runCloudMutation(() => syncKwicEntry(entry));
      const nextEntry = { ...entry, id: savedId };
      setDb((prev) => {
        const exists = prev.kwicEntries.some((item) => item.id === entry.id || item.id === savedId);
        return {
          ...prev,
          kwicEntries: exists
            ? prev.kwicEntries.map((item) =>
                item.id === entry.id || item.id === savedId ? nextEntry : item
              )
            : [nextEntry, ...prev.kwicEntries],
        };
      });
      showToast('Concordancia KWIC guardada');
    },
    [runCloudMutation, showToast]
  );

  const importKwicEntries = useCallback(
    async (entries: KwicEntry[], replaceAll = false) => {
      let persisted = entries;
      if (isSupabaseConfigured) {
        persisted = await runCloudMutation(async () => {
          if (replaceAll) {
            return await replaceAllKwicEntriesInCloud(entries);
          }
          const out: KwicEntry[] = [];
          for (const entry of entries) {
            const id = await syncKwicEntry(entry);
            out.push({ ...entry, id });
          }
          return out;
        });
      }
      setDb((prev) => ({
        ...prev,
        kwicEntries: replaceAll ? persisted : [...persisted, ...prev.kwicEntries],
      }));
      showToast(`Se importaron ${persisted.length} entradas al explorador KWIC`);
    },
    [runCloudMutation, showToast]
  );

  const deleteKwicEntry = useCallback(
    async (id: string) => {
      await runCloudMutation(() => removeRow('kwic_entries', id));
      setDb((prev) => ({
        ...prev,
        kwicEntries: prev.kwicEntries.filter((item) => item.id !== id),
      }));
      showToast('Entrada KWIC eliminada');
    },
    [runCloudMutation, showToast]
  );

  const upsertNews = useCallback(
    async (item: NewsItem) => {
      const savedId = await runCloudMutation(() => syncNewsItem(item));
      const nextItem = { ...item, id: savedId };
      setDb((prev) => {
        const exists = prev.news.some((n) => n.id === item.id || n.slug === item.slug);
        return {
          ...prev,
          news: exists
            ? prev.news.map((n) => (n.id === item.id || n.slug === item.slug ? nextItem : n))
            : [nextItem, ...prev.news],
        };
      });
      showToast('Noticia guardada correctamente');
    },
    [runCloudMutation, showToast]
  );

  const deleteNews = useCallback(
    async (id: string) => {
      await runCloudMutation(() => removeRow('news', id));
      setDb((prev) => ({
        ...prev,
        news: prev.news.filter((n) => n.id !== id),
      }));
      showToast('Noticia eliminada');
    },
    [runCloudMutation, showToast]
  );

  const submitContactMessage = useCallback(
    async (
      payload: Omit<ContactMessage, 'id' | 'isRead' | 'createdAt'>,
      honeypot = '',
      elapsedMs = 3000
    ) => {
      if (honeypot.trim().length > 0) return;
      await sendContactAndNotify(payload, honeypot, elapsedMs);
      if (!isSupabaseConfigured || isAdminAuthenticated) {
        const record: ContactMessage = {
          ...payload,
          id: `msg-${Date.now()}`,
          isRead: false,
          createdAt: new Date().toISOString(),
        };
        setDb((prev) => ({
          ...prev,
          contactMessages: [record, ...prev.contactMessages],
        }));
      }
      showToast('Mensaje enviado. El equipo CODOC recibirá la notificación.');
    },
    [isAdminAuthenticated, showToast]
  );

  const toggleMessageRead = useCallback(
    async (id: string, isRead: boolean) => {
      await runCloudMutation(() => syncMessageRead(id, isRead));
      setDb((prev) => ({
        ...prev,
        contactMessages: prev.contactMessages.map((m) => (m.id === id ? { ...m, isRead } : m)),
      }));
    },
    [runCloudMutation]
  );

  const deleteContactMessage = useCallback(
    async (id: string) => {
      await runCloudMutation(() => removeRow('contact_messages', id));
      setDb((prev) => ({
        ...prev,
        contactMessages: prev.contactMessages.filter((m) => m.id !== id),
      }));
      showToast('Mensaje eliminado de la bandeja');
    },
    [runCloudMutation, showToast]
  );

  const downloadFullZipBackup = useCallback(
    async (onProgress?: (pct: number, label: string) => void) => {
      onProgress?.(10, 'Cargando compresor ZIP...');
      const { default: JSZip } = await import('jszip');
      const zip = new JSZip();
      const dateTag = new Date().toISOString().slice(0, 10);

      zip.file('base_datos.json', JSON.stringify(db, null, 2));

      const kwicHeader = [
        'Fuente',
        'Intervencion',
        'Contexto_Izquierdo',
        'Unidad_de_Interes',
        'Contexto_Derecho',
        'Categoria_Funcional',
        'Posicion_Sintactica',
        'Funcion_Pragmatica',
        'Es_Antiejemplo',
      ].join(';');
      const kwicRows = db.kwicEntries.map((row) =>
        [
          escapeCsvCell(row.sourcePlatform),
          escapeCsvCell(row.interactionType),
          escapeCsvCell(row.leftContext),
          escapeCsvCell(row.interestUnit),
          escapeCsvCell(row.rightContext),
          escapeCsvCell(row.functionalCategory),
          escapeCsvCell(row.syntacticPosition),
          escapeCsvCell(row.pragmaticFunction),
          row.isAntiexample ? 'SI' : 'NO',
        ].join(';')
      );
      zip.file('kwic_export_excel.csv', '\uFEFF' + [kwicHeader, ...kwicRows].join('\n'));

      // Recolecta todas las URLs de imágenes y PDFs referenciados para incluir sus binarios en archivos/
      const assetUrls = new Set<string>();
      if (db.siteSettings.heroImageUrl) assetUrls.add(db.siteSettings.heroImageUrl);
      if (db.siteSettings.groupPhotoUrl) assetUrls.add(db.siteSettings.groupPhotoUrl);
      db.teamMembers.forEach((m) => m.photoUrl && assetUrls.add(m.photoUrl));
      db.publications.forEach((p) => p.pdfUrl && assetUrls.add(p.pdfUrl));
      db.news.forEach((n) => {
        if (n.imageUrl) assetUrls.add(n.imageUrl);
        if (n.pdfUrl) assetUrls.add(n.pdfUrl);
        n.galleryUrls?.forEach((g) => assetUrls.add(g));
      });

      const urlsList = Array.from(assetUrls);
      const manifest: Array<{ url: string; archivedPath: string; status: string }> = [];

      for (let i = 0; i < urlsList.length; i++) {
        const url = urlsList[i];
        const pct = 15 + Math.round(((i + 1) / Math.max(1, urlsList.length)) * 70);
        onProgress?.(pct, `Archivando recurso ${i + 1} de ${urlsList.length}...`);

        const isPdf = url.toLowerCase().includes('.pdf') || url.startsWith('data:application/pdf');
        const folder = isPdf ? 'archivos/documents' : 'archivos/media';

        try {
          if (url.startsWith('data:')) {
            const [meta, b64] = url.split(',');
            const ext = meta.includes('png') ? 'png' : meta.includes('pdf') ? 'pdf' : 'jpg';
            const archivedPath = `${folder}/archivo_${i + 1}.${ext}`;
            zip.file(archivedPath, b64, { base64: true });
            manifest.push({ url: '(data-url)', archivedPath, status: 'ok' });
          } else {
            const resp = await fetch(url);
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const blob = await resp.blob();
            const rawName = decodeURIComponent(url.split('/').pop()?.split('?')[0] || `recurso_${i + 1}`);
            const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, '_');
            const archivedPath = `${folder}/${safeName}`;
            zip.file(archivedPath, blob);
            manifest.push({ url, archivedPath, status: 'ok' });
          }
        } catch {
          manifest.push({ url, archivedPath: '', status: 'external-link-only' });
        }
      }

      zip.file('archivos/manifest.json', JSON.stringify(manifest, null, 2));
      zip.file(
        'README_RESPALDO.txt',
        [
          `Respaldo oficial completo CODOC · ILCL · PUCV (${dateTag})`,
          '==============================================================',
          'Contenido del paquete:',
          '- base_datos.json          : Copia íntegra de las 9 tablas (restaurable desde el panel de gestión).',
          '- kwic_export_excel.csv    : Concordancias KWIC en formato CSV UTF-8 BOM listo para Excel.',
          '- archivos/media/          : Copias físicas de fotografías y recursos gráficos del sitio.',
          '- archivos/documents/      : Copias físicas de documentos PDF subidos.',
          '- archivos/manifest.json   : Inventario de trazabilidad de cada archivo archivado.',
        ].join('\n')
      );

      onProgress?.(92, 'Generando archivo .ZIP final...');
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `respaldo-completo-codoc-${dateTag}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      onProgress?.(100, 'Respaldo completado');
      showToast(`Respaldo completo respaldo-completo-codoc-${dateTag}.zip descargado`);
    },
    [db, showToast]
  );

  const restoreFromBackupFile = useCallback(
    async (file: File) => {
      if (file.size > MAX_BACKUP_BYTES) {
        showToast('El archivo de respaldo supera el límite seguro de 25 MB');
        return;
      }
      let jsonText = '';
      if (file.name.toLowerCase().endsWith('.zip')) {
        const { default: JSZip } = await import('jszip');
        const zip = await JSZip.loadAsync(file);
        const dbFile = zip.file('base_datos.json');
        if (!dbFile) {
          showToast('El archivo .zip no contiene base_datos.json');
          return;
        }
        jsonText = await dbFile.async('string');
      } else {
        jsonText = await file.text();
      }

      if (jsonText.length > 10 * 1024 * 1024) {
        showToast('El archivo base_datos.json excede el tamaño máximo permitido');
        return;
      }

      const parsed = safeJsonParse<Partial<CodocDatabase>>(jsonText);
      if (
        !parsed ||
        typeof parsed !== 'object' ||
        !parsed.siteSettings ||
        typeof parsed.siteSettings.heroTitle !== 'string' ||
        !Array.isArray(parsed.teamMembers)
      ) {
        showToast('El archivo no tiene el formato válido de respaldo CODOC');
        return;
      }

      const restored: CodocDatabase = {
        siteSettings: parsed.siteSettings,
        researchLines: Array.isArray(parsed.researchLines) ? parsed.researchLines : SEED_DATA.researchLines,
        teamMembers: parsed.teamMembers,
        projects: Array.isArray(parsed.projects) ? parsed.projects : SEED_DATA.projects,
        publications: Array.isArray(parsed.publications) ? parsed.publications : SEED_DATA.publications,
        corpora: Array.isArray(parsed.corpora) ? parsed.corpora : SEED_DATA.corpora,
        kwicEntries: Array.isArray(parsed.kwicEntries) ? parsed.kwicEntries : SEED_DATA.kwicEntries,
        news: Array.isArray(parsed.news) ? parsed.news : SEED_DATA.news,
        contactMessages: Array.isArray(parsed.contactMessages) ? parsed.contactMessages : [],
      };
      if (isSupabaseConfigured) {
        await runCloudMutation(() => syncFullBackupToCloud(restored));
        await hydrateFromCloud(true);
      } else {
        setDb(restored);
      }
      showToast('Respaldo restaurado y sincronizado en todas las tablas');
    },
    [hydrateFromCloud, runCloudMutation, showToast]
  );

  const refreshFromCloud = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    await hydrateFromCloud(isAdminAuthenticated);
    showToast('Datos actualizados desde Supabase');
  }, [hydrateFromCloud, isAdminAuthenticated, showToast]);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setDb(SEED_DATA);
    showToast('Datos restaurados a la versión oficial inicial del Drive');
  }, [showToast]);

  return (
    <CodocContext.Provider
      value={{
        db,
        isLoading,
        isCloudConnected: isSupabaseConfigured,
        toast,
        showToast,
        isAdminAuthenticated,
        adminAuthStage,
        mfaEnrollment,
        adminEmail,
        loginAdmin,
        verifyAdminMfa,
        cancelAdminMfa,
        logoutAdmin,
        changeAdminPassword,
        uploadMediaFile,
        uploadPdfFile,
        updateSiteSettings,
        upsertResearchLine,
        deleteResearchLine,
        upsertTeamMember,
        deleteTeamMember,
        upsertProject,
        deleteProject,
        upsertPublication,
        deletePublication,
        upsertCorpusCard,
        deleteCorpusCard,
        upsertKwicEntry,
        importKwicEntries,
        deleteKwicEntry,
        upsertNews,
        deleteNews,
        submitContactMessage,
        toggleMessageRead,
        deleteContactMessage,
        downloadFullZipBackup,
        restoreFromBackupFile,
        refreshFromCloud,
        resetDemoData,
      }}
    >
      {children}
    </CodocContext.Provider>
  );
};

export function useCodoc(): CodocContextValue {
  const ctx = useContext(CodocContext);
  if (!ctx) throw new Error('useCodoc debe usarse dentro de CodocProvider');
  return ctx;
}
