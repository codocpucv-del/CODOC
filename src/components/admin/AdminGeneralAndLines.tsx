import React, { useEffect, useState } from 'react';
import { Check, Pencil, Plus, Trash2, Upload } from 'lucide-react';
import { useCodoc } from '../../context/CodocContext';
import type { LineExample, ResearchLine } from '../../types/codoc';

export const AdminGeneralTab: React.FC = () => {
  const { db, updateSiteSettings, uploadMediaFile } = useCodoc();
  const [form, setForm] = useState(db.siteSettings);
  const [uploading, setUploading] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(db.siteSettings);
  }, [db.siteSettings]);

  const handlePhotoUpload = async (field: 'heroImageUrl' | 'groupPhotoUrl', file?: File) => {
    if (!file) return;
    setUploading(field);
    try {
      const url = await uploadMediaFile(file, 'site');
      setForm((prev) => ({ ...prev, [field]: url }));
    } catch {
      // El toast de error ya se muestra desde CodocContext
    } finally {
      setUploading(null);
    }
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await updateSiteSettings(form);
    } catch {
      // El toast de error ya se muestra desde CodocContext
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-[#E0E3E8] p-6 rounded-[4px] space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0A2647]">Portada, Quiénes somos y Redes Sociales</h2>
        <p className="text-xs text-[#4B5768] mt-0.5">
          Los cambios aquí se reflejan de inmediato en la portada, la sección Quiénes somos y el pie de página.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-[#0A2647] mb-1">
            Titular principal (Hero de Portada)
          </label>
          <input
            type="text"
            value={form.heroTitle}
            onChange={(e) => setForm((s) => ({ ...s, heroTitle: e.target.value }))}
            className="field-editorial w-full"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-[#0A2647] mb-1">
            Párrafo oficial de Quiénes somos (Portada y página Quiénes somos)
          </label>
          <textarea
            rows={6}
            value={form.aboutParagraph}
            onChange={(e) => setForm((s) => ({ ...s, aboutParagraph: e.target.value }))}
            className="field-editorial w-full"
          />
        </div>

        {/* Hero Photo */}
        <div className="border border-[#E0E3E8] bg-[#F5F4EF]/50 p-4 rounded-[4px] space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647]">
            Fotografía principal de Portada (Hero)
          </p>
          <div className="aspect-[16/9] bg-[#0A2647] overflow-hidden rounded-[3px] border border-[#E0E3E8]">
            <img src={form.heroImageUrl} alt="Vista previa Hero" className="w-full h-full object-cover" />
          </div>
          <label className="btn-editorial btn-editorial-subtle bg-white cursor-pointer w-full">
            <Upload className="w-3.5 h-3.5" />
            {uploading === 'heroImageUrl' ? 'Subiendo...' : 'Cambiar foto de Portada (PNG/JPG)'}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => handlePhotoUpload('heroImageUrl', e.target.files?.[0])}
            />
          </label>
        </div>

        {/* Group Photo */}
        <div className="border border-[#E0E3E8] bg-[#F5F4EF]/50 p-4 rounded-[4px] space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#0A2647]">
            Fotografía grupal (Sección Quiénes somos)
          </p>
          <div className="aspect-[16/9] bg-[#0A2647] overflow-hidden rounded-[3px] border border-[#E0E3E8]">
            <img
              src={form.groupPhotoUrl}
              alt="Vista previa foto grupal"
              className="w-full h-full object-cover"
            />
          </div>
          <label className="btn-editorial btn-editorial-subtle bg-white cursor-pointer w-full">
            <Upload className="w-3.5 h-3.5" />
            {uploading === 'groupPhotoUrl' ? 'Subiendo...' : 'Subir foto grupal de los 5 (PNG/JPG)'}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => handlePhotoUpload('groupPhotoUrl', e.target.files?.[0])}
            />
          </label>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0A2647] mb-1">
            Instagram oficial (opcional — aparece en el pie de página)
          </label>
          <input
            type="url"
            value={form.instagramUrl}
            onChange={(e) => setForm((s) => ({ ...s, instagramUrl: e.target.value }))}
            placeholder="https://instagram.com/codoc.pucv"
            className="field-editorial w-full"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0A2647] mb-1">
            Canal YouTube oficial (opcional — aparece en el pie de página)
          </label>
          <input
            type="url"
            value={form.youtubeUrl}
            onChange={(e) => setForm((s) => ({ ...s, youtubeUrl: e.target.value }))}
            placeholder="https://youtube.com/@codoc"
            className="field-editorial w-full"
          />
        </div>
      </div>

      <button
        type="button"
        disabled={saving || uploading !== null}
        onClick={handleSaveSettings}
        className="btn-editorial btn-editorial-primary disabled:opacity-60"
      >
        <Check className="w-4 h-4" />
        {saving ? 'Guardando en la nube…' : 'Guardar cambios generales'}
      </button>
    </div>
  );
};

export const AdminLinesTab: React.FC = () => {
  const { db, upsertResearchLine, deleteResearchLine } = useCodoc();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tag, setTag] = useState('Línea de Investigación');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [displayOrder, setDisplayOrder] = useState(db.researchLines.length + 1);
  const [examples, setExamples] = useState<LineExample[]>([{ quote: '', explanation: '' }]);
  const [antiexamples, setAntiexamples] = useState<LineExample[]>([{ quote: '', explanation: '' }]);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setTag('Línea de Investigación');
    setTitle('');
    setDescription('');
    setDisplayOrder(db.researchLines.length + 1);
    setExamples([{ quote: '', explanation: '' }]);
    setAntiexamples([{ quote: '', explanation: '' }]);
  };

  const loadForEdit = (line: ResearchLine) => {
    setEditingId(line.id);
    setTag(line.tag);
    setTitle(line.title);
    setDescription(line.description);
    setDisplayOrder(line.displayOrder ?? 1);
    setExamples(line.examples.length ? line.examples : [{ quote: '', explanation: '' }]);
    setAntiexamples(line.antiexamples.length ? line.antiexamples : [{ quote: '', explanation: '' }]);
  };

  const handleSave = async () => {
    if (!title.trim() || !description.trim()) return;
    setSaving(true);
    try {
      await upsertResearchLine({
        id: editingId ?? `line-${Date.now()}`,
        tag: tag.trim() || 'Línea Oficial',
        title: title.trim(),
        description: description.trim(),
        examples: examples.filter((e) => e.quote.trim()),
        antiexamples: antiexamples.filter((a) => a.quote.trim()),
        displayOrder: Number.isFinite(displayOrder) ? displayOrder : db.researchLines.length + 1,
      });
      resetForm();
    } catch {
      // Mantiene el formulario abierto para reintentar
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-[#E0E3E8] p-6 rounded-[4px] space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0A2647]">
            {editingId ? 'Editando línea de investigación' : 'Líneas de investigación del grupo'}
          </h2>
          <p className="text-xs text-[#4B5768]">
            Gestiona las líneas oficiales de CODOC junto con sus ejemplos discursivos y antiejemplos.
          </p>
        </div>
        {editingId && (
          <button type="button" onClick={resetForm} className="btn-editorial btn-editorial-subtle">
            Cancelar edición
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-[#F5F4EF]/70 border border-[#E0E3E8] rounded-[4px]">
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#0A2647] mb-1">Etiqueta</label>
            <input
              type="text"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="Ej. Línea Central"
              className="field-editorial w-full"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-[#0A2647] mb-1">Título de la línea *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Lingüística de corpus y lingüística informatizada..."
              className="field-editorial w-full"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0A2647] mb-1">Orden</label>
            <input
              type="number"
              min={1}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value) || 1)}
              className="field-editorial w-full tabular-nums"
            />
          </div>
        </div>
        <div className="md:col-span-3">
          <label className="block text-xs font-bold text-[#0A2647] mb-1">Descripción *</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="field-editorial w-full"
          />
        </div>

        {/* Ejemplos */}
        <div className="md:col-span-3 grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#166534]">
                Ejemplos (uso discursivo)
              </span>
              <button
                type="button"
                onClick={() => setExamples((prev) => [...prev, { quote: '', explanation: '' }])}
                className="text-xs font-semibold text-[#006EB6] hover:underline cursor-pointer"
              >
                + Añadir ejemplo
              </button>
            </div>
            {examples.map((ex, i) => (
              <div key={i} className="p-3 bg-white border border-[#BBF7D0] rounded-[3px] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#166534]">Ejemplo #{i + 1}</span>
                  {examples.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setExamples((prev) => prev.filter((_, idx) => idx !== i))}
                      className="text-[11px] font-semibold text-[#A81916] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Quitar
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Cita de ejemplo (ej. «Me gustó, igual faltó contexto»)"
                  value={ex.quote}
                  onChange={(e) =>
                    setExamples((prev) =>
                      prev.map((item, idx) => (idx === i ? { ...item, quote: e.target.value } : item))
                    )
                  }
                  className="field-editorial w-full text-xs"
                />
                <input
                  type="text"
                  placeholder="Explicación breve"
                  value={ex.explanation}
                  onChange={(e) =>
                    setExamples((prev) =>
                      prev.map((item, idx) =>
                        idx === i ? { ...item, explanation: e.target.value } : item
                      )
                    )
                  }
                  className="field-editorial w-full text-xs"
                />
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#991B1B]">
                Antiejemplos (uso no discursivo)
              </span>
              <button
                type="button"
                onClick={() => setAntiexamples((prev) => [...prev, { quote: '', explanation: '' }])}
                className="text-xs font-semibold text-[#006EB6] hover:underline cursor-pointer"
              >
                + Añadir antiejemplo
              </button>
            </div>
            {antiexamples.map((anti, i) => (
              <div key={i} className="p-3 bg-white border border-[#FECACA] rounded-[3px] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#991B1B]">Antiejemplo #{i + 1}</span>
                  {antiexamples.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setAntiexamples((prev) => prev.filter((_, idx) => idx !== i))}
                      className="text-[11px] font-semibold text-[#A81916] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Quitar
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Cita de antiejemplo (ej. «*Este resultado es igual al anterior»)"
                  value={anti.quote}
                  onChange={(e) =>
                    setAntiexamples((prev) =>
                      prev.map((item, idx) => (idx === i ? { ...item, quote: e.target.value } : item))
                    )
                  }
                  className="field-editorial w-full text-xs"
                />
                <input
                  type="text"
                  placeholder="Explicación del contraste"
                  value={anti.explanation}
                  onChange={(e) =>
                    setAntiexamples((prev) =>
                      prev.map((item, idx) =>
                        idx === i ? { ...item, explanation: e.target.value } : item
                      )
                    )
                  }
                  className="field-editorial w-full text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 flex justify-end">
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="btn-editorial btn-editorial-primary disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            {saving ? 'Guardando…' : editingId ? 'Guardar línea editada' : 'Agregar línea de investigación'}
          </button>
        </div>
      </div>

      {/* Existing Lines */}
      <div className="divide-y divide-[#E0E3E8] border-t border-[#E0E3E8]">
        {db.researchLines.map((line) => (
          <div key={line.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-[#0B6079] mr-2">[{line.tag}]</span>
              <strong className="text-sm text-[#0A2647]">{line.title}</strong>
              <p className="text-xs text-[#4B5768] mt-0.5">
                {line.examples.length} ejemplos · {line.antiexamples.length} antiejemplos
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => loadForEdit(line)}
                className="text-xs font-semibold text-[#006EB6] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Editar
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`¿Eliminar la línea "${line.title}"?`)) {
                    deleteResearchLine(line.id);
                  }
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
