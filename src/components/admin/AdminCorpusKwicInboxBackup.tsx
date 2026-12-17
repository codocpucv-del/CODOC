import React, { useState } from 'react';
import {
  Archive,
  Check,
  Download,
  Mail,
  Pencil,
  Plus,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { useCodoc } from '../../context/CodocContext';
import type { CorpusCard, KwicEntry } from '../../types/codoc';
import { escapeCsvCell } from '../../utils/security';

export const AdminCorpusKwicTab: React.FC = () => {
  const {
    db,
    upsertCorpusCard,
    deleteCorpusCard,
    upsertKwicEntry,
    importKwicEntries,
    deleteKwicEntry,
    showToast,
  } = useCodoc();

  // Corpus card state
  const [editingCorpId, setEditingCorpId] = useState<string | null>(null);
  const [corpCode, setCorpCode] = useState('');
  const [corpName, setCorpName] = useState('');
  const [corpPlatform, setCorpPlatform] = useState('');
  const [corpDesc, setCorpDesc] = useState('');
  const [corpEthics, setCorpEthics] = useState('');

  // KWIC entry state
  const [editingKwicId, setEditingKwicId] = useState<string | null>(null);
  const [kwicSource, setKwicSource] = useState('YouTube');
  const [kwicInteraction, setKwicInteraction] = useState<'Comentario' | 'Respuesta'>('Comentario');
  const [kwicLeft, setKwicLeft] = useState('');
  const [kwicUnit, setKwicUnit] = useState('');
  const [kwicRight, setKwicRight] = useState('');
  const [kwicCategory, setKwicCategory] = useState('Operador discursivo');
  const [kwicPos, setKwicPos] = useState('Intermedia');
  const [kwicFunc, setKwicFunc] = useState('');
  const [kwicNote, setKwicNote] = useState('');
  const [kwicAnti, setKwicAnti] = useState(false);

  // CSV preview staging
  const [csvPreview, setCsvPreview] = useState<KwicEntry[] | null>(null);

  const downloadCsvTemplate = () => {
    const header =
      'Fuente;Intervencion;Contexto_Izquierdo;Unidad_de_Interes;Contexto_Derecho;Categoria_Funcional;Posicion_Sintactica;Funcion_Pragmatica;Es_Antiejemplo';
    const sample1 =
      'YouTube;Comentario;"me pareció interesante el video,";"igual";"creo que faltó otro ejemplo.";"Conector discursivo";"Inicial de cláusula";"Contraargumentación atenuada";NO';
    const sample2 =
      'Instagram;Respuesta;"ese texto es";"igual";"al que leímos en clases.";"Antiejemplo (no discursivo)";"Integrada";"Adjetivo comparativo literal";SI';
    const blob = new Blob(['\uFEFF' + [header, sample1, sample2].join('\r\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'plantilla-codoc-kwic-excel.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Plantilla CSV modelo para Excel descargada');
  };

  const handleCsvSelect = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '').replace(/^\uFEFF/, '');
      const rawLines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
      const lines = /^sep\s*=/i.test(rawLines[0] ?? '') ? rawLines.slice(1) : rawLines;
      if (lines.length < 2) {
        showToast('El CSV debe tener una fila de encabezado y al menos una concordancia');
        return;
      }
      const sep = lines[0].includes(';') ? ';' : ',';
      const parseCsvLine = (raw: string): string[] => {
        const result: string[] = [];
        let current = '';
        let inQuotes = false;
        for (let idx = 0; idx < raw.length; idx++) {
          const ch = raw[idx];
          if (ch === '"') {
            if (inQuotes && raw[idx + 1] === '"') {
              current += '"';
              idx++;
            } else {
              inQuotes = !inQuotes;
            }
          } else if (ch === sep && !inQuotes) {
            result.push(current.trim());
            current = '';
          } else {
            current += ch;
          }
        }
        result.push(current.trim());
        return result;
      };
      const parsed: KwicEntry[] = lines.slice(1).map((line, i) => {
        const cols = parseCsvLine(line);
        const isAnti = /^(s|si|sí|true|1)/i.test(cols[8] ?? '');
        return {
          id: `kwic-csv-${Date.now()}-${i}`,
          corpusCode: (cols[0] || 'YouTube').toLowerCase().includes('insta')
            ? 'CODOC-IG'
            : 'CODOC-YT',
          sourcePlatform: cols[0] || 'YouTube',
          interactionType: /resp/i.test(cols[1] ?? '') ? 'Respuesta' : 'Comentario',
          leftContext: cols[2] || '',
          interestUnit: cols[3] || 'unidad',
          rightContext: cols[4] || '',
          functionalCategory: isAnti
            ? 'Antiejemplo (no discursivo)'
            : cols[5] || 'Operador discursivo',
          syntacticPosition: cols[6] || 'Intermedia',
          pragmaticFunction: cols[7] || 'Anotación importada vía CSV',
          fixationNote: 'Importado desde planilla CSV/Excel',
          isAntiexample: isAnti,
        };
      });
      setCsvPreview(parsed);
    };
    reader.readAsText(file, 'UTF-8');
  };

  const resetCorpusForm = () => {
    setEditingCorpId(null);
    setCorpCode('');
    setCorpName('');
    setCorpPlatform('');
    setCorpDesc('');
    setCorpEthics('');
  };

  const loadCorpusEdit = (c: CorpusCard) => {
    setEditingCorpId(c.id);
    setCorpCode(c.code);
    setCorpName(c.name);
    setCorpPlatform(c.platform);
    setCorpDesc(c.description);
    setCorpEthics(c.ethicalNote);
  };

  const saveCorpus = async () => {
    if (!corpCode.trim() || !corpName.trim()) return;
    try {
      await upsertCorpusCard({
        id: editingCorpId ?? `corp-${Date.now()}`,
        code: corpCode.trim().toUpperCase(),
        name: corpName.trim(),
        platform: corpPlatform.trim() || 'Red social',
        description: corpDesc.trim(),
        ethicalNote:
          corpEthics.trim() ||
          'Muestra anonimizada con metadato mínimo (fuente y tipo de intervención).',
        displayOrder: editingCorpId
          ? (db.corpora.find((c) => c.id === editingCorpId)?.displayOrder ?? 1)
          : db.corpora.length + 1,
      });
      resetCorpusForm();
    } catch {
      // Mantiene el formulario abierto para reintentar
    }
  };

  const resetKwicForm = () => {
    setEditingKwicId(null);
    setKwicLeft('');
    setKwicUnit('');
    setKwicRight('');
    setKwicFunc('');
    setKwicNote('');
    setKwicAnti(false);
  };

  const loadKwicEdit = (k: KwicEntry) => {
    setEditingKwicId(k.id);
    setKwicSource(k.sourcePlatform);
    setKwicInteraction(k.interactionType);
    setKwicLeft(k.leftContext);
    setKwicUnit(k.interestUnit);
    setKwicRight(k.rightContext);
    setKwicCategory(k.functionalCategory);
    setKwicPos(k.syntacticPosition);
    setKwicFunc(k.pragmaticFunction);
    setKwicNote(k.fixationNote);
    setKwicAnti(k.isAntiexample);
  };

  const saveKwic = async () => {
    if (!kwicUnit.trim()) return;
    const matchedCorpus = db.corpora.find(
      (c) => c.platform.toLowerCase() === kwicSource.toLowerCase()
    );
    try {
      await upsertKwicEntry({
        id: editingKwicId ?? `kwic-${Date.now()}`,
        corpusCode:
          matchedCorpus?.code ??
          (kwicSource.toLowerCase().includes('insta') ? 'CODOC-IG' : 'CODOC-YT'),
        sourcePlatform: kwicSource,
        interactionType: kwicInteraction,
        leftContext: kwicLeft.trim(),
        interestUnit: kwicUnit.trim(),
        rightContext: kwicRight.trim(),
        functionalCategory: kwicAnti ? 'Antiejemplo (no discursivo)' : kwicCategory.trim(),
        syntacticPosition: kwicPos.trim(),
        pragmaticFunction: kwicFunc.trim() || 'Anotación editorial',
        fixationNote: kwicNote.trim() || 'Registro editorial CODOC',
        isAntiexample: kwicAnti,
      });
      resetKwicForm();
    } catch {
      // Mantiene el formulario abierto para reintentar
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Fichas de Corpus */}
      <div className="bg-white border border-[#E0E3E8] p-6 rounded-[4px] space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#0A2647]">Fichas descriptivas de Corpus</h2>
            <p className="text-xs text-[#4B5768]">
              Edita las fichas visibles arriba del explorador KWIC (YouTube, Instagram u otras plataformas futuras).
            </p>
          </div>
          {editingCorpId && (
            <button type="button" onClick={resetCorpusForm} className="btn-editorial btn-editorial-subtle">
              Cancelar edición
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-[#F5F4EF]/70 border border-[#E0E3E8] rounded-[4px]">
          <input
            type="text"
            placeholder="Código (ej. CODOC-YT) *"
            value={corpCode}
            onChange={(e) => setCorpCode(e.target.value)}
            className="field-editorial"
          />
          <input
            type="text"
            placeholder="Plataforma (ej. YouTube)"
            value={corpPlatform}
            onChange={(e) => setCorpPlatform(e.target.value)}
            className="field-editorial"
          />
          <input
            type="text"
            placeholder="Nombre público de la ficha *"
            value={corpName}
            onChange={(e) => setCorpName(e.target.value)}
            className="field-editorial"
          />
          <textarea
            rows={2}
            placeholder="Descripción del corpus"
            value={corpDesc}
            onChange={(e) => setCorpDesc(e.target.value)}
            className="field-editorial md:col-span-3"
          />
          <textarea
            rows={2}
            placeholder="Nota ética / aviso de solicitud de corpus completo"
            value={corpEthics}
            onChange={(e) => setCorpEthics(e.target.value)}
            className="field-editorial md:col-span-3"
          />
          <div className="md:col-span-3 flex justify-end">
            <button type="button" onClick={saveCorpus} className="btn-editorial btn-editorial-primary text-xs">
              <Check className="w-4 h-4" />
              {editingCorpId ? 'Guardar ficha editada' : 'Agregar ficha de corpus'}
            </button>
          </div>
        </div>

        <div className="divide-y divide-[#E0E3E8] border-t border-[#E0E3E8]">
          {db.corpora.map((c) => (
            <div key={c.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-mono-tech text-xs font-bold text-[#0B6079] mr-2">{c.code}</span>
                <strong className="text-sm text-[#0A2647]">{c.name}</strong>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => loadCorpusEdit(c)}
                  className="text-xs font-semibold text-[#006EB6] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" /> Editar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`¿Eliminar la ficha ${c.code}?`)) deleteCorpusCard(c.id);
                  }}
                  className="text-xs font-semibold text-[#A81916] hover:underline cursor-pointer"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Concordancias KWIC + CSV Validator */}
      <div className="bg-white border border-[#E0E3E8] p-6 rounded-[4px] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#0A2647]">
              Concordancias KWIC ({db.kwicEntries.length})
            </h2>
            <p className="text-xs text-[#4B5768]">
              Metadato ético mínimo: solo Fuente, Intervención, Contextos, Unidad de interés y categoría.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={downloadCsvTemplate}
              className="btn-editorial btn-editorial-subtle text-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Plantilla CSV Excel
            </button>
            <label className="btn-editorial btn-editorial-teal text-xs cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              Importar CSV (Excel)
              <input
                type="file"
                accept=".csv,.tsv,text/csv"
                className="hidden"
                onChange={(e) => handleCsvSelect(e.target.files?.[0])}
              />
            </label>
          </div>
        </div>

        {/* Vista previa antes de confirmar CSV */}
        {csvPreview && (
          <div className="p-4 bg-[#E6F4F6] border border-[#0B6079] rounded-[4px] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-sm text-[#0A2647]">
                Vista previa lista: {csvPreview.length} filas detectadas del CSV
              </strong>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await importKwicEntries(csvPreview, false);
                    setCsvPreview(null);
                  }}
                  className="btn-editorial btn-editorial-primary text-xs py-1.5"
                >
                  Sumar a las existentes
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (window.confirm('¿Reemplazar toda la tabla KWIC actual por este CSV?')) {
                      await importKwicEntries(csvPreview, true);
                      setCsvPreview(null);
                    }
                  }}
                  className="btn-editorial btn-editorial-outline text-xs py-1.5"
                >
                  Reemplazar tabla actual
                </button>
                <button
                  type="button"
                  onClick={() => setCsvPreview(null)}
                  className="btn-editorial btn-editorial-subtle bg-white text-xs py-1.5"
                >
                  Cancelar
                </button>
              </div>
            </div>
            <div className="text-xs font-mono-tech bg-white p-2.5 rounded border border-[#E0E3E8] max-h-36 overflow-y-auto space-y-1">
              {csvPreview.slice(0, 6).map((row) => (
                <div key={row.id}>
                  [{row.sourcePlatform} · {row.interactionType}] {row.leftContext}{' '}
                  <strong>{row.interestUnit}</strong> {row.rightContext}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-[#F5F4EF]/70 border border-[#E0E3E8] rounded-[4px]">
          <input
            type="text"
            placeholder="Contexto izquierdo"
            value={kwicLeft}
            onChange={(e) => setKwicLeft(e.target.value)}
            className="field-editorial"
          />
          <input
            type="text"
            placeholder="Unidad de interés *"
            value={kwicUnit}
            onChange={(e) => setKwicUnit(e.target.value)}
            className="field-editorial"
          />
          <input
            type="text"
            placeholder="Contexto derecho"
            value={kwicRight}
            onChange={(e) => setKwicRight(e.target.value)}
            className="field-editorial"
          />
          <select
            value={kwicSource}
            onChange={(e) => setKwicSource(e.target.value)}
            className="field-editorial"
          >
            {Array.from(new Set(['YouTube', 'Instagram', ...db.corpora.map((c) => c.platform)])).map(
              (p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              )
            )}
          </select>
          <select
            value={kwicInteraction}
            onChange={(e) => setKwicInteraction(e.target.value as 'Comentario' | 'Respuesta')}
            className="field-editorial"
          >
            <option value="Comentario">Comentario</option>
            <option value="Respuesta">Respuesta</option>
          </select>
          <input
            type="text"
            placeholder="Categoría funcional"
            value={kwicCategory}
            onChange={(e) => setKwicCategory(e.target.value)}
            className="field-editorial"
          />
          <input
            type="text"
            placeholder="Posición sintáctica"
            value={kwicPos}
            onChange={(e) => setKwicPos(e.target.value)}
            className="field-editorial"
          />
          <input
            type="text"
            placeholder="Función pragmático-discursiva"
            value={kwicFunc}
            onChange={(e) => setKwicFunc(e.target.value)}
            className="field-editorial md:col-span-2"
          />
          <input
            type="text"
            placeholder="Observación / nota de fijación"
            value={kwicNote}
            onChange={(e) => setKwicNote(e.target.value)}
            className="field-editorial md:col-span-2"
          />
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#A81916]">
            <input
              type="checkbox"
              checked={kwicAnti}
              onChange={(e) => setKwicAnti(e.target.checked)}
            />
            Antiejemplo (no discursivo)
          </label>
          <div className="md:col-span-3 flex justify-end gap-2">
            {editingKwicId && (
              <button type="button" onClick={resetKwicForm} className="btn-editorial btn-editorial-subtle">
                Cancelar edición
              </button>
            )}
            <button type="button" onClick={saveKwic} className="btn-editorial btn-editorial-primary text-xs">
              <Plus className="w-4 h-4" />
              {editingKwicId ? 'Guardar concordancia' : 'Agregar concordancia'}
            </button>
          </div>
        </div>

        <div className="divide-y divide-[#E0E3E8] border-y border-[#E0E3E8] max-h-[340px] overflow-y-auto">
          {db.kwicEntries.map((k) => (
            <div key={k.id} className="py-2.5 flex items-center justify-between gap-3 text-xs pr-2">
              <span className="font-mono-tech">
                {k.leftContext}{' '}
                <strong className={k.isAntiexample ? 'text-[#A81916]' : 'text-[#0B6079]'}>
                  [{k.interestUnit}]
                </strong>{' '}
                {k.rightContext}
              </span>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => loadKwicEdit(k)}
                  className="text-[#006EB6] font-semibold hover:underline cursor-pointer"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`¿Eliminar la concordancia «${k.interestUnit}»?`)) {
                      deleteKwicEntry(k.id);
                    }
                  }}
                  className="text-[#A81916] font-semibold hover:underline cursor-pointer"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AdminMessagesTab: React.FC = () => {
  const { db, toggleMessageRead, deleteContactMessage, showToast } = useCodoc();
  const [filterUnread, setFilterUnread] = useState(false);

  const items = filterUnread ? db.contactMessages.filter((m) => !m.isRead) : db.contactMessages;

  const exportInboxCsv = () => {
    const header = 'Fecha;Nombre;Correo;Institucion;Motivo;Mensaje;Leido';
    const rows = db.contactMessages.map((m) =>
      [
        escapeCsvCell(m.createdAt.slice(0, 10)),
        escapeCsvCell(m.senderName),
        escapeCsvCell(m.senderEmail),
        escapeCsvCell(m.institution || ''),
        escapeCsvCell(m.subjectCategory),
        escapeCsvCell(m.message),
        m.isRead ? 'SI' : 'NO',
      ].join(';')
    );
    const blob = new Blob(['\uFEFF' + [header, ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mensajes-contacto-codoc-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Bandeja exportada a CSV');
  };

  return (
    <div className="bg-white border border-[#E0E3E8] p-6 rounded-[4px] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0A2647]">
            Bandeja de Contacto ({db.contactMessages.length})
          </h2>
          <p className="text-xs text-[#4B5768]">
            Cada envío también notifica automáticamente al correo titular mediante la Edge Function de Supabase.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterUnread((v) => !v)}
            className="btn-editorial btn-editorial-subtle text-xs"
          >
            {filterUnread ? 'Ver todos' : 'Solo no leídos'}
          </button>
          <button
            type="button"
            onClick={exportInboxCsv}
            className="btn-editorial btn-editorial-subtle text-xs"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar CSV
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-[#4B5768] py-4">No hay mensajes en esta vista.</p>
      ) : (
        <div className="space-y-3">
          {items.map((m) => (
            <div
              key={m.id}
              className={`p-4 border rounded-[4px] ${
                m.isRead ? 'bg-white border-[#E0E3E8]' : 'bg-[#F5F4EF] border-[#0B6079]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <strong className="text-sm text-[#0A2647]">
                  {m.senderName} — <span className="font-normal text-[#006EB6]">{m.senderEmail}</span>
                </strong>
                <span className="text-xs font-semibold text-[#0B6079]">
                  {m.subjectCategory} · {m.createdAt.slice(0, 10)}
                </span>
              </div>
              {m.institution && (
                <p className="text-xs text-[#4B5768] mb-2">Institución: {m.institution}</p>
              )}
              <p className="text-sm text-[#17202E] whitespace-pre-line">{m.message}</p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <a
                  href={`mailto:${m.senderEmail}?subject=${encodeURIComponent(`Re: ${m.subjectCategory} — CODOC PUCV`)}`}
                  className="btn-editorial btn-editorial-subtle bg-white text-xs"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Responder por correo
                </a>
                <button
                  type="button"
                  onClick={() => toggleMessageRead(m.id, !m.isRead)}
                  className="btn-editorial btn-editorial-subtle bg-white text-xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  {m.isRead ? 'Marcar como no leído' : 'Marcar como leído'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('¿Eliminar este mensaje?')) deleteContactMessage(m.id);
                  }}
                  className="text-xs font-semibold text-[#A81916] hover:underline ml-auto cursor-pointer"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const AdminBackupTab: React.FC = () => {
  const {
    isCloudConnected,
    downloadFullZipBackup,
    restoreFromBackupFile,
    refreshFromCloud,
    resetDemoData,
  } = useCodoc();
  const [progress, setProgress] = useState<{ pct: number; label: string } | null>(null);
  const [restoring, setRestoring] = useState(false);

  const handleZip = async () => {
    setProgress({ pct: 5, label: 'Iniciando respaldo...' });
    try {
      await downloadFullZipBackup((pct, label) => setProgress({ pct, label }));
    } finally {
      window.setTimeout(() => setProgress(null), 2000);
    }
  };

  const handleRestore = async (file: File) => {
    setRestoring(true);
    try {
      await restoreFromBackupFile(file);
    } catch {
      // Error mostrado en toast
    } finally {
      setRestoring(false);
    }
  };

  return (
    <div className="bg-white border border-[#E0E3E8] p-6 rounded-[4px] space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0A2647]">
          Respaldo total (.ZIP con imágenes y PDFs) y Restauración
        </h2>
        <p className="text-sm text-[#4B5768] max-w-3xl mt-1">
          Descarga en un solo archivo <code>.zip</code> todas las tablas de la base de datos (<code>base_datos.json</code>), la planilla <code>kwic_export_excel.csv</code> y las copias físicas de <strong>imágenes y PDFs</strong> dentro de la carpeta <code>archivos/</code>.
        </p>
      </div>

      {progress && (
        <div className="p-4 bg-[#F5F4EF] border border-[#0B6079] rounded-[4px] space-y-2">
          <div className="flex justify-between text-xs font-semibold text-[#0A2647]">
            <span>{progress.label}</span>
            <span className="tabular-nums">{progress.pct}%</span>
          </div>
          <div className="h-2 bg-[#E0E3E8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0B6079] transition-all duration-200"
              style={{ width: `${progress.pct}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={handleZip} className="btn-editorial btn-editorial-teal">
          <Archive className="w-4 h-4" />
          Descargar respaldo total (.ZIP)
        </button>

        <label
          className={`btn-editorial btn-editorial-primary cursor-pointer ${
            restoring ? 'opacity-60 pointer-events-none' : ''
          }`}
        >
          <Upload className="w-4 h-4" />
          {restoring ? 'Restaurando en Supabase…' : 'Restaurar desde .ZIP o .JSON'}
          <input
            type="file"
            accept=".zip,.json,application/zip,application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = '';
              if (
                f &&
                window.confirm(
                  '¿Restaurar todas las tablas desde este respaldo? Esta acción sincronizará los cambios en la base de datos.'
                )
              ) {
                handleRestore(f);
              }
            }}
          />
        </label>

        {isCloudConnected ? (
          <button
            type="button"
            onClick={() => refreshFromCloud()}
            className="btn-editorial btn-editorial-outline"
          >
            <RotateCcw className="w-4 h-4" />
            Recargar datos desde Supabase
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (window.confirm('¿Restablecer los datos locales a la carga oficial inicial del Drive?')) {
                resetDemoData();
              }
            }}
            className="btn-editorial btn-editorial-outline"
          >
            <RotateCcw className="w-4 h-4" />
            Restablecer carga inicial local
          </button>
        )}
      </div>

      <div className="p-4 bg-[#FAFBFD] border border-[#E0E3E8] rounded-[4px] text-xs text-[#4B5768] space-y-1.5">
        <strong className="text-[#0A2647] block">Cómo recuperar un respaldo ante cualquier contingencia:</strong>
        <p>1. Conserva el archivo <code>respaldo-completo-codoc-AAAA-MM-DD.zip</code> en Google Drive institucional.</p>
        <p>2. Para restaurar los textos, publicaciones, noticias y KWIC en segundos, haz clic en <strong>Restaurar desde .ZIP o .JSON</strong> y selecciona ese mismo archivo.</p>
        <p>3. Las fotos y PDFs originales se conservan además de forma independiente dentro de <code>archivos/media/</code> y <code>archivos/documents/</code>.</p>
      </div>
    </div>
  );
};
