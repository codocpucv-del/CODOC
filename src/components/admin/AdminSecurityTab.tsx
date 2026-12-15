import React, { useCallback, useEffect, useState } from 'react';
import {
  Clock,
  KeyRound,
  LogOut,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';
import { useCodoc } from '../../context/CodocContext';
import { fetchAdminAuditLogs, type AdminAuditLogEntry } from '../../services/codocApi';

const ACTION_STYLES: Record<AdminAuditLogEntry['action'], string> = {
  INSERT: 'bg-[#DCFCE7] text-[#166534]',
  UPDATE: 'bg-[#E8EFF7] text-[#0A2647]',
  DELETE: 'bg-[#FEE2E2] text-[#991B1B]',
};

const TABLE_LABELS: Record<string, string> = {
  site_settings: 'Portada / Config.',
  research_lines: 'Líneas',
  team_members: 'Equipo',
  projects: 'Proyectos',
  publications: 'Publicaciones',
  corpora: 'Corpus',
  kwic_entries: 'KWIC',
  news: 'Noticias',
  contact_messages: 'Mensajes',
};

export const AdminSecurityTab: React.FC = () => {
  const { isCloudConnected, adminEmail, logoutAdmin, changeAdminPassword } = useCodoc();
  const [logs, setLogs] = useState<AdminAuditLogEntry[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdMessage, setPwdMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [savingPwd, setSavingPwd] = useState(false);

  const loadLogs = useCallback(async () => {
    if (!isCloudConnected) return;
    setLoadingLogs(true);
    try {
      const data = await fetchAdminAuditLogs(40);
      setLogs(data);
    } finally {
      setLoadingLogs(false);
    }
  }, [isCloudConnected]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdMessage(null);
    if (newPassword !== confirmPassword) {
      setPwdMessage({ type: 'err', text: 'Las contraseñas no coinciden.' });
      return;
    }
    setSavingPwd(true);
    try {
      const res = await changeAdminPassword(newPassword);
      if (!res.ok) {
        setPwdMessage({ type: 'err', text: res.error ?? 'No se pudo cambiar la contraseña.' });
      } else {
        setPwdMessage({ type: 'ok', text: 'Contraseña actualizada correctamente.' });
        setNewPassword('');
        setConfirmPassword('');
      }
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Estado de controles de seguridad activos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E0E3E8] border-t-[3px] border-t-[#166534] p-4 rounded-[4px]">
          <div className="flex items-center gap-2 text-[#166534] text-xs font-bold uppercase tracking-[0.06em] mb-1">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Doble autenticación (2FA)
          </div>
          <p className="text-sm font-bold text-[#0A2647]">
            {isCloudConnected ? 'Activa · Nivel AAL2 en PostgreSQL' : 'Modo desarrollo local'}
          </p>
          <p className="text-xs text-[#4B5768] mt-1">
            Toda escritura en tablas, lectura de mensajes y subida a Storage exige verificación TOTP activa.
          </p>
        </div>

        <div className="bg-white border border-[#E0E3E8] border-t-[3px] border-t-[#0B6079] p-4 rounded-[4px]">
          <div className="flex items-center gap-2 text-[#0B6079] text-xs font-bold uppercase tracking-[0.06em] mb-1">
            <Clock className="w-4 h-4" aria-hidden="true" />
            Aislamiento de sesión
          </div>
          <p className="text-sm font-bold text-[#0A2647]">sessionStorage + 20 min inactividad</p>
          <p className="text-xs text-[#4B5768] mt-1">
            Al cerrar la pestaña o tras 20 minutos sin uso, la sesión se destruye automáticamente.
          </p>
        </div>

        <div className="bg-white border border-[#E0E3E8] border-t-[3px] border-t-[#0A2647] p-4 rounded-[4px]">
          <div className="flex items-center gap-2 text-[#0A2647] text-xs font-bold uppercase tracking-[0.06em] mb-1">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            Cuenta autorizada
          </div>
          <p className="text-sm font-bold text-[#0A2647] truncate">{adminEmail}</p>
          <p className="text-xs text-[#4B5768] mt-1">
            Validada contra la lista blanca <code className="font-mono">admin_users</code> con registro público deshabilitado.
          </p>
        </div>
      </div>

      {/* Cambio de contraseña y cierre global */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E0E3E8] p-5 rounded-[4px]">
          <div className="flex items-center gap-2 text-[#0A2647] font-bold text-base mb-1">
            <KeyRound className="w-4 h-4 text-[#0B6079]" aria-hidden="true" />
            Actualizar contraseña de acceso
          </div>
          <p className="text-xs text-[#4B5768] mb-4">
            Usa al menos 12 caracteres combinando mayúsculas, minúsculas, números y símbolos.
          </p>
          <form onSubmit={handlePasswordChange} className="space-y-3">
            <div>
              <label
                htmlFor="admin-new-pwd"
                className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1"
              >
                Nueva contraseña
              </label>
              <input
                id="admin-new-pwd"
                type="password"
                autoComplete="new-password"
                minLength={12}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="field-editorial w-full"
                placeholder="Mínimo 12 caracteres"
              />
            </div>
            <div>
              <label
                htmlFor="admin-confirm-pwd"
                className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1"
              >
                Confirmar nueva contraseña
              </label>
              <input
                id="admin-confirm-pwd"
                type="password"
                autoComplete="new-password"
                minLength={12}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="field-editorial w-full"
                placeholder="Repite la nueva contraseña"
              />
            </div>
            {pwdMessage && (
              <p
                role={pwdMessage.type === 'err' ? 'alert' : 'status'}
                className={`text-xs p-2.5 rounded-[3px] border ${
                  pwdMessage.type === 'err'
                    ? 'text-[#A81916] bg-[#FEF2F2] border-[#FECACA]'
                    : 'text-[#166534] bg-[#F0FDF4] border-[#BBF7D0]'
                }`}
              >
                {pwdMessage.text}
              </p>
            )}
            <button
              type="submit"
              disabled={savingPwd || !isCloudConnected}
              className="btn-editorial btn-editorial-primary text-xs disabled:opacity-60"
            >
              {savingPwd ? 'Guardando…' : 'Actualizar contraseña'}
            </button>
          </form>
        </div>

        <div className="bg-white border border-[#E0E3E8] p-5 rounded-[4px] flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0A2647] mb-1">
              Control de sesiones activas
            </h2>
            <p className="text-xs text-[#4B5768] leading-relaxed mb-4">
              Si iniciaste sesión en un computador compartido del ILCL o sospechas que dejaste una ventana abierta en otro equipo, revoca inmediatamente todos los tokens activos en todos los dispositivos.
            </p>
          </div>
          <div className="pt-3 border-t border-[#E0E3E8] flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => logoutAdmin('global')}
              className="btn-editorial text-xs bg-[#A81916] text-white hover:bg-[#8A1412] border border-[#A81916]"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              Cerrar sesión en todos los dispositivos
            </button>
          </div>
        </div>
      </div>

      {/* Registro de Auditoría Inmutable */}
      <div className="bg-white border border-[#E0E3E8] p-5 rounded-[4px]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-[#0A2647]">
              Registro de Auditoría Inmutable (últimos 40 cambios)
            </h2>
            <p className="text-xs text-[#4B5768]">
              Generado automáticamente por triggers de PostgreSQL; no puede ser editado ni borrado desde el navegador.
            </p>
          </div>
          <button
            type="button"
            onClick={loadLogs}
            disabled={loadingLogs || !isCloudConnected}
            className="btn-editorial btn-editorial-outline text-xs disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingLogs ? 'animate-spin' : ''}`} aria-hidden="true" />
            Actualizar registro
          </button>
        </div>

        {!isCloudConnected ? (
          <p className="text-xs text-[#4B5768] bg-[#F5F4EF] p-4 rounded-[3px]">
            Conecta Supabase para visualizar el registro de auditoría en la nube.
          </p>
        ) : logs.length === 0 ? (
          <p className="text-xs text-[#4B5768] bg-[#F5F4EF] p-4 rounded-[3px]">
            Aún no se registran cambios administrativos desde que se activó la auditoría.
          </p>
        ) : (
          <div className="overflow-x-auto border border-[#E0E3E8] rounded-[3px]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F5F4EF] border-b border-[#E0E3E8] text-[#0A2647]">
                  <th className="py-2.5 px-3 font-bold">Fecha y hora</th>
                  <th className="py-2.5 px-3 font-bold">Usuario</th>
                  <th className="py-2.5 px-3 font-bold">Acción</th>
                  <th className="py-2.5 px-3 font-bold">Módulo</th>
                  <th className="py-2.5 px-3 font-bold">Resumen del registro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E3E8]">
                {logs.map((entry) => (
                  <tr key={entry.id} className="hover:bg-[#F5F4EF]/50">
                    <td className="py-2 px-3 font-mono text-[11px] text-[#4B5768] whitespace-nowrap tabular-nums">
                      {new Date(entry.createdAt).toLocaleString('es-CL')}
                    </td>
                    <td className="py-2 px-3 text-[#0A2647] font-medium whitespace-nowrap">
                      {entry.actorEmail}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-[2px] font-bold text-[10px] ${
                          ACTION_STYLES[entry.action] ?? 'bg-[#F5F4EF] text-[#0A2647]'
                        }`}
                      >
                        {entry.action}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-[#4B5768] whitespace-nowrap">
                      {TABLE_LABELS[entry.tableName] ?? entry.tableName}
                    </td>
                    <td className="py-2 px-3 text-[#17202E] max-w-[320px] truncate">
                      {entry.summary || entry.recordId}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
