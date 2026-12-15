import React, { useState } from 'react';
import { Check, Pencil, Plus, Trash2, Upload } from 'lucide-react';
import { useCodoc } from '../../context/CodocContext';
import type { ProjectItem, TeamMember, TeamRoleGroup } from '../../types/codoc';
import {
  TEAM_ROLE_GROUPS,
  getRoleGroupMeta,
  resolveMemberRoleGroup,
} from '../../utils/teamRoles';
import { ImageFocalPicker } from './ImageFocalPicker';

export const AdminTeamTab: React.FC = () => {
  const { db, upsertTeamMember, deleteTeamMember, uploadMediaFile } = useCodoc();
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [linesInput, setLinesInput] = useState('');
  const [saving, setSaving] = useState(false);

  const startNew = () => {
    setEditing({
      id: `mem-${Date.now()}`,
      slug: '',
      fullName: '',
      roleTitle: 'Tesista de Magíster',
      roleGroup: 'tesistas',
      academicDegree: 'Pontificia Universidad Católica de Valparaíso',
      bioThirdPerson: '',
      personalLines: [],
      photoUrl: null,
      photoPosition: 'center 20%',
      monogram: 'NC',
      showEmail: false,
      displayOrder: db.teamMembers.length + 1,
      isActive: true,
    });
    setLinesInput('');
  };

  const startEdit = (m: TeamMember) => {
    setEditing({ ...m, roleGroup: resolveMemberRoleGroup(m) });
    setLinesInput(m.personalLines.join(', '));
  };

  const handleSave = async () => {
    if (!editing || !editing.fullName.trim()) return;
    const slug =
      editing.slug.trim() ||
      editing.fullName
        .toLowerCase()
        .replace(/^dr\.?\s*/i, '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const parts = editing.fullName.replace(/^Dr\.?\s*/i, '').trim().split(/\s+/);
    const monogram = ((parts[0]?.[0] ?? 'C') + (parts[1]?.[0] ?? '')).toUpperCase();

    setSaving(true);
    try {
      await upsertTeamMember({
        ...editing,
        slug,
        monogram,
        personalLines: linesInput
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setEditing(null);
    } catch {
      // Mantiene el formulario abierto para reintentar
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-[#E0E3E8] p-6 rounded-[4px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0A2647]">
            Equipo investigador (biografías en 3.ª persona, fotos PNG/JPG y perfiles)
          </h2>
          <p className="text-xs text-[#4B5768]">
            Edita textos, encuadre fotográfico, palabras clave personales y enlaces académicos de cada integrante.
          </p>
        </div>
        <button type="button" onClick={startNew} className="btn-editorial btn-editorial-primary text-xs">
          <Plus className="w-4 h-4" />
          Nuevo integrante
        </button>
      </div>

      {editing && (
        <div className="p-5 bg-[#F5F4EF]/80 border border-[#0B6079] rounded-[4px] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0A2647]">
              {editing.fullName ? `Editando: ${editing.fullName}` : 'Nuevo integrante'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="btn-editorial btn-editorial-subtle bg-white text-xs"
            >
              Cancelar
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-3">
              {editing.photoUrl ? (
                <ImageFocalPicker
                  src={editing.photoUrl}
                  value={editing.photoPosition}
                  onChange={(pos) =>
                    setEditing((prev) => (prev ? { ...prev, photoPosition: pos } : null))
                  }
                  aspectClass="aspect-[4/5]"
                  label="Vista previa y encuadre del retrato"
                  helperText="Arrastra para centrar el rostro exactamente como aparecerá en Inicio y /equipo."
                />
              ) : (
                <div className="aspect-[4/5] bg-[#0A2647] rounded-[4px] overflow-hidden border border-[#E0E3E8] flex items-center justify-center">
                  <span className="text-4xl font-bold text-white/90">{editing.monogram}</span>
                </div>
              )}
              <label className="btn-editorial btn-editorial-subtle bg-white w-full cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                Subir foto PNG/JPG
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    try {
                      const url = await uploadMediaFile(f, 'team');
                      setEditing((prev) => (prev ? { ...prev, photoUrl: url } : null));
                    } catch {
                      // Error mostrado en toast
                    }
                  }}
                />
              </label>
              {editing.photoUrl && (
                <button
                  type="button"
                  onClick={() => setEditing((prev) => (prev ? { ...prev, photoUrl: null } : null))}
                  className="w-full py-1.5 text-xs font-semibold text-[#A81916] hover:underline cursor-pointer"
                >
                  Quitar fotografía (usar monograma)
                </button>
              )}
            </div>

            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0A2647] mb-1">Nombre completo *</label>
                <input
                  type="text"
                  value={editing.fullName}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, fullName: e.target.value } : null))
                  }
                  className="field-editorial w-full"
                />
              </div>
              <div>
                <label
                  htmlFor="admin-team-group"
                  className="block text-xs font-bold text-[#0A2647] mb-1"
                >
                  Sección en /equipo *
                </label>
                <select
                  id="admin-team-group"
                  value={resolveMemberRoleGroup(editing)}
                  onChange={(e) => {
                    const nextGroup = e.target.value as TeamRoleGroup;
                    const meta = getRoleGroupMeta(nextGroup);
                    setEditing((prev) => {
                      if (!prev) return null;
                      const inferredFromTitle = resolveMemberRoleGroup({
                        roleTitle: prev.roleTitle,
                      });
                      const shouldUpdateTitle =
                        !prev.roleTitle.trim() || inferredFromTitle !== nextGroup;
                      return {
                        ...prev,
                        roleGroup: nextGroup,
                        roleTitle: shouldUpdateTitle ? meta.defaultRoleTitle : prev.roleTitle,
                      };
                    });
                  }}
                  className="field-editorial w-full"
                >
                  {TEAM_ROLE_GROUPS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="admin-team-role"
                  className="block text-xs font-bold text-[#0A2647] mb-1"
                >
                  Cargo específico (Rol en CODOC) *
                </label>
                <input
                  id="admin-team-role"
                  type="text"
                  value={editing.roleTitle}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, roleTitle: e.target.value } : null))
                  }
                  placeholder="Ej. Tesista Doctoral, Tesista de Pregrado…"
                  className="field-editorial w-full"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0A2647] mb-1">
                  Grado académico / afiliación
                </label>
                <input
                  type="text"
                  value={editing.academicDegree}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, academicDegree: e.target.value } : null))
                  }
                  className="field-editorial w-full"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0A2647] mb-1">
                  Reseña biográfica (en tercera persona) *
                </label>
                <textarea
                  rows={5}
                  value={editing.bioThirdPerson}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, bioThirdPerson: e.target.value } : null))
                  }
                  className="field-editorial w-full"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0A2647] mb-1">
                  Líneas / palabras clave personales (separadas por coma)
                </label>
                <input
                  type="text"
                  value={linesInput}
                  onChange={(e) => setLinesInput(e.target.value)}
                  placeholder="Pragmática, Lingüística de corpus, Discurso digital"
                  className="field-editorial w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0A2647] mb-1">ORCID</label>
                <input
                  type="url"
                  value={editing.orcidUrl ?? ''}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, orcidUrl: e.target.value } : null))
                  }
                  className="field-editorial w-full text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0A2647] mb-1">Google Scholar</label>
                <input
                  type="url"
                  value={editing.scholarUrl ?? ''}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, scholarUrl: e.target.value } : null))
                  }
                  className="field-editorial w-full text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0A2647] mb-1">ResearchGate</label>
                <input
                  type="url"
                  value={editing.researchgateUrl ?? ''}
                  onChange={(e) =>
                    setEditing((prev) =>
                      prev ? { ...prev, researchgateUrl: e.target.value } : null
                    )
                  }
                  className="field-editorial w-full text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0A2647] mb-1">Academia.edu</label>
                <input
                  type="url"
                  value={editing.academiaUrl ?? ''}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, academiaUrl: e.target.value } : null))
                  }
                  className="field-editorial w-full text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0A2647] mb-1">
                  Correo institucional @pucv.cl (opcional)
                </label>
                <input
                  type="email"
                  value={editing.institutionalEmail ?? ''}
                  onChange={(e) =>
                    setEditing((prev) =>
                      prev ? { ...prev, institutionalEmail: e.target.value } : null
                    )
                  }
                  className="field-editorial w-full text-xs"
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A2647]">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.showEmail)}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, showEmail: e.target.checked } : null))
                    }
                  />
                  Mostrar correo @pucv.cl dentro de su perfil individual
                </label>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0A2647] mb-1">
                  Orden de aparición
                </label>
                <input
                  type="number"
                  min={1}
                  value={editing.displayOrder ?? 1}
                  onChange={(e) =>
                    setEditing((prev) =>
                      prev ? { ...prev, displayOrder: Number(e.target.value) || 1 } : null
                    )
                  }
                  className="field-editorial w-full text-xs tabular-nums"
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A2647]">
                  <input
                    type="checkbox"
                    checked={editing.isActive !== false}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, isActive: e.target.checked } : null))
                    }
                  />
                  Perfil visible públicamente en el sitio
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="btn-editorial btn-editorial-primary disabled:opacity-60"
            >
              <Check className="w-4 h-4" />
              {saving ? 'Guardando…' : 'Guardar integrante'}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {db.teamMembers.map((member) => {
          const groupMeta = getRoleGroupMeta(resolveMemberRoleGroup(member));
          return (
            <div
              key={member.id}
              className="p-4 border border-[#E0E3E8] rounded-[4px] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#0A2647] rounded-[3px] overflow-hidden flex items-center justify-center shrink-0">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.fullName}
                      style={{ objectPosition: member.photoPosition }}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-white font-bold">{member.monogram}</span>
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-[#0A2647] text-sm">{member.fullName}</h3>
                    <span
                      className={`px-2 py-0.5 text-[0.72rem] font-semibold rounded-[2px] ${groupMeta.badgeClass}`}
                    >
                      {groupMeta.shortLabel}
                    </span>
                    {member.isActive === false && (
                      <span className="px-2 py-0.5 text-[0.72rem] font-semibold rounded-[2px] bg-[#FEF2F2] text-[#A81916] border border-[#FECACA]">
                        Oculto
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#4B5768] mt-0.5">
                    {member.roleTitle} · {member.personalLines.length} líneas personales
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(member)}
                  className="btn-editorial btn-editorial-subtle text-xs"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Editar perfil completo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`¿Eliminar a ${member.fullName} del equipo?`)) {
                      deleteTeamMember(member.id);
                    }
                  }}
                  className="text-xs font-semibold text-[#A81916] hover:underline cursor-pointer"
                >
                  Eliminar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AdminProjectsTab: React.FC = () => {
  const { db, upsertProject, deleteProject } = useCodoc();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [fundingAgency, setFundingAgency] = useState('Agencia Nacional de Investigación y Desarrollo (ANID) · PUCV');
  const [period, setPeriod] = useState('2026 – 2029');
  const [status, setStatus] = useState<ProjectItem['status']>('Vigente');
  const [pi, setPi] = useState('Dr. Hernán Robledo Nakagawa');
  const [hostResearcher, setHostResearcher] = useState('');
  const [summary, setSummary] = useState('');
  const [displayOrder, setDisplayOrder] = useState(db.projects.length + 1);
  const [saving, setSaving] = useState(false);

  const reset = () => {
    setEditingId(null);
    setCode('');
    setTitle('');
    setFundingAgency('Agencia Nacional de Investigación y Desarrollo (ANID) · PUCV');
    setPeriod('2026 – 2029');
    setStatus('Vigente');
    setPi('Dr. Hernán Robledo Nakagawa');
    setHostResearcher('');
    setSummary('');
    setDisplayOrder(db.projects.length + 1);
  };

  const loadEdit = (p: ProjectItem) => {
    setEditingId(p.id);
    setCode(p.code);
    setTitle(p.title);
    setFundingAgency(p.fundingAgency);
    setPeriod(p.period);
    setStatus(p.status);
    setPi(p.principalInvestigator);
    setHostResearcher(p.hostResearcher ?? '');
    setSummary(p.summary);
    setDisplayOrder(p.displayOrder ?? 1);
  };

  const save = async () => {
    if (!code.trim() || !title.trim()) return;
    setSaving(true);
    try {
      await upsertProject({
        id: editingId ?? `proj-${Date.now()}`,
        code: code.trim(),
        title: title.trim(),
        fundingAgency: fundingAgency.trim() || 'ANID / Fondecyt',
        period: period.trim(),
        status,
        principalInvestigator: pi.trim(),
        hostResearcher: hostResearcher.trim() || undefined,
        summary: summary.trim(),
        displayOrder: Number.isFinite(displayOrder) ? displayOrder : db.projects.length + 1,
      });
      reset();
    } catch {
      // Mantiene los campos editados
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-[#E0E3E8] p-6 rounded-[4px] space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0A2647]">Proyectos vinculados a CODOC</h2>
          <p className="text-xs text-[#4B5768]">
            Solo proyectos asociados directamente al grupo CODOC (Fondecyt 11260185, 3230617 y futuros fondos).
          </p>
        </div>
        {editingId && (
          <button type="button" onClick={reset} className="btn-editorial btn-editorial-subtle">
            Cancelar edición
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 p-4 bg-[#F5F4EF]/70 border border-[#E0E3E8] rounded-[4px]">
        <input
          type="text"
          placeholder="Código (ej. ANID · Fondecyt de Iniciación 11260185) *"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="field-editorial"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Período (ej. 2026 – 2029)"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="field-editorial"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectItem['status'])}
            className="field-editorial"
          >
            <option value="Vigente">Vigente</option>
            <option value="Antecedente">Antecedente</option>
            <option value="Finalizado">Finalizado</option>
          </select>
        </div>
        <input
          type="text"
          placeholder="Título completo del proyecto *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="field-editorial md:col-span-2"
        />
        <input
          type="text"
          placeholder="Agencia financiadora (ej. ANID · PUCV)"
          value={fundingAgency}
          onChange={(e) => setFundingAgency(e.target.value)}
          className="field-editorial"
        />
        <input
          type="number"
          min={1}
          placeholder="Orden de aparición"
          value={displayOrder}
          onChange={(e) => setDisplayOrder(Number(e.target.value) || 1)}
          className="field-editorial tabular-nums"
        />
        <input
          type="text"
          placeholder="Investigador/a Responsable"
          value={pi}
          onChange={(e) => setPi(e.target.value)}
          className="field-editorial"
        />
        <input
          type="text"
          placeholder="Investigador/a anfitrión/a (opcional)"
          value={hostResearcher}
          onChange={(e) => setHostResearcher(e.target.value)}
          className="field-editorial"
        />
        <textarea
          rows={3}
          placeholder="Descripción / resumen del proyecto"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="field-editorial md:col-span-2"
        />
        <div className="md:col-span-2 flex justify-end">
          <button
            type="button"
            disabled={saving}
            onClick={save}
            className="btn-editorial btn-editorial-primary disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            {saving ? 'Guardando…' : editingId ? 'Guardar cambios del proyecto' : 'Agregar proyecto CODOC'}
          </button>
        </div>
      </div>

      <div className="divide-y divide-[#E0E3E8] border-t border-[#E0E3E8]">
        {db.projects.map((p) => (
          <div key={p.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-mono-tech text-xs font-semibold text-[#0B6079] mr-2">
                {p.code} ({p.period})
              </span>
              <strong className="text-sm text-[#0A2647] block sm:inline">{p.title}</strong>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => loadEdit(p)}
                className="text-xs font-semibold text-[#006EB6] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Editar
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`¿Eliminar el proyecto ${p.code}?`)) deleteProject(p.id);
                }}
                className="text-xs font-semibold text-[#A81916] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
