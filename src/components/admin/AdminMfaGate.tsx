import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, KeyRound, ShieldCheck } from 'lucide-react';
import { useCodoc } from '../../context/CodocContext';

export const AdminMfaGate: React.FC = () => {
  const {
    adminAuthStage,
    adminEmail,
    mfaEnrollment,
    verifyAdminMfa,
    cancelAdminMfa,
  } = useCodoc();

  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);

  const isEnroll = adminAuthStage === 'mfa_enroll';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setVerifying(true);
    try {
      const res = await verifyAdminMfa(code);
      if (!res.ok) {
        setError(res.error ?? 'Código de verificación inválido.');
      } else {
        setCode('');
      }
    } finally {
      setVerifying(false);
    }
  };

  const handleCopySecret = async () => {
    if (!mfaEnrollment?.secret) return;
    try {
      await navigator.clipboard.writeText(mfaEnrollment.secret);
      setCopiedSecret(true);
      window.setTimeout(() => setCopiedSecret(false), 2200);
    } catch {
      // Fallback silencioso si el portapapeles no está disponible
    }
  };

  return (
    <section className="py-16 bg-[#F5F4EF]/60 min-h-[72vh]">
      <div className="codoc-container max-w-md">
        <div className="bg-white border border-[#E0E3E8] border-t-[3px] border-t-[#0A2647] p-7 rounded-[4px] shadow-[0_10px_28px_rgba(10,38,71,0.06)]">
          <div className="flex items-center gap-2 text-[#0A2647] mb-2">
            <ShieldCheck className="w-5 h-5 text-[#0B6079]" aria-hidden="true" />
            <h1 className="text-xl font-bold">
              {isEnroll ? 'Activar doble autenticación (2FA)' : 'Verificación en dos pasos (2FA)'}
            </h1>
          </div>

          <p className="text-xs text-[#4B5768] mb-5 leading-relaxed">
            {isEnroll ? (
              <>
                Para proteger el panel editorial de CODOC (<strong className="text-[#0A2647]">{adminEmail}</strong>), vincula una app autenticadora (Google Authenticator, Microsoft Authenticator, Authy o 1Password). Este requisito se valida directamente en la base de datos.
              </>
            ) : (
              <>
                Cuenta verificada: <strong className="text-[#0A2647]">{adminEmail}</strong>. Ingresa el código temporal de 6 dígitos generado por tu app autenticadora.
              </>
            )}
          </p>

          {isEnroll && mfaEnrollment && (
            <div className="mb-5 p-4 bg-[#F5F4EF] border border-[#E0E3E8] rounded-[4px] space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A2647]">
                Paso 1 · Escanea este código QR
              </p>
              <div className="bg-white p-3 border border-[#E0E3E8] rounded-[3px] flex justify-center">
                <img
                  src={mfaEnrollment.qrCode}
                  alt="Código QR para configurar doble autenticación 2FA en CODOC"
                  className="w-44 h-44 object-contain"
                />
              </div>
              <div>
                <p className="text-[11px] text-[#4B5768] mb-1">
                  ¿No puedes escanear el QR? Ingresa esta clave manual en tu app:
                </p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-xs bg-white border border-[#E0E3E8] px-2.5 py-1.5 rounded-[3px] text-[#0A2647] font-mono break-all select-all">
                    {mfaEnrollment.secret}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopySecret}
                    aria-label="Copiar clave secreta 2FA"
                    className="px-2.5 py-1.5 text-xs font-semibold border border-[#E0E3E8] bg-white hover:border-[#006EB6] text-[#0A2647] rounded-[3px] inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {copiedSecret ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
                        Copiada
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copiar
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-mfa-code"
                className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647] mb-1"
              >
                {isEnroll ? 'Paso 2 · Código de 6 dígitos' : 'Código de 6 dígitos'}
              </label>
              <div className="relative">
                <KeyRound
                  className="w-4 h-4 text-[#4B5768] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="admin-mfa-code"
                  name="totpCode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9\s]{6,8}"
                  maxLength={7}
                  required
                  autoFocus
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/[^\d\s]/g, ''))}
                  placeholder="000 000"
                  className="field-editorial w-full pl-9 font-mono text-base tracking-[0.25em] text-center"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs text-[#A81916] bg-[#FEF2F2] border border-[#FECACA] p-2.5 rounded-[3px]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={verifying || code.replace(/\D/g, '').length !== 6}
              className="btn-editorial btn-editorial-primary w-full disabled:opacity-60"
            >
              {verifying
                ? 'Verificando código…'
                : isEnroll
                  ? 'Confirmar y activar 2FA'
                  : 'Verificar e ingresar al panel'}
            </button>

            <button
              type="button"
              onClick={() => cancelAdminMfa()}
              className="w-full py-2 text-xs font-semibold text-[#4B5768] hover:text-[#0A2647] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Cancelar y volver al inicio de sesión
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
