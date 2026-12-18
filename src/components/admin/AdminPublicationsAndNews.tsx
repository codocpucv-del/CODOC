import React, { useState } from 'react';
import { Check, Pencil, Plus, Trash2, Upload, FileText } from 'lucide-react';
import { useCodoc } from '../../context/CodocContext';
import type { NewsItem, PublicationItem, PublicationType } from '../../types/codoc';
import { ImageFocalPicker } from './ImageFocalPicker';

export const AdminPublicationsTab: React.FC = () => {
  const { db, upsertPublication, deletePublication, uploadPdfFile } = useCodoc();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchList, setSearchList] = useState('');

  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');
  const [memberSlugs, setMemberSlugs] = useState<string[]>(['hernan-robledo']);
  const [year, setYear] = useState(2026);
  const [yearLabel, setYearLabel] = useState('');
  const [pubType, setPubType] = useState<PublicationType>('Artículo');
  const [venue, setVenue] = useState('');
  const [doiOrUrl, setDoiOrUrl] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [awardNote, setAwardNote] = useState('');
  const [apaCitation, setApaCitation] = useState('');
  const [bibtex, setBibtex] = useState('');
  const [saving, setSaving] = useState(false);

  const reset = () => {
    setEditingId(null);
    setTitle('');
    setAuthors('');
    setMemberSlugs(['hernan-robledo']);
    setYear(2026);
    setYearLabel('');
    setPubType('Artículo');
    setVenue('');
    setDoiOrUrl('');
    setPdfUrl('');
    setAwardNote('');
    setApaCitation('');
    setBibtex('');
  };

  const loadEdit = (p: PublicationItem) => {
    setEditingId(p.id);
    setTitle(p.title);
    setAuthors(p.authors);
    setMemberSlugs(p.memberSlugs.length ? p.memberSlugs : ['hernan-robledo']);
    setYear(p.year);
    setYearLabel(p.yearLabel ?? '');
    setPubType(p.pubType);
    setVenue(p.venue);
    setDoiOrUrl(p.doiOrUrl ?? '');
    setPdfUrl(p.pdfUrl ?? '');
    setAwardNote(p.awardNote ?? '');
    setApaCitation(p.apaCitation);
    setBibtex(p.bibtex);
  };

  const toggleMember = (slug: string) => {
    setMemberSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const handleSave = async () => {
    if (!title.trim() || !authors.trim()) return;
    const autoApa =
      apaCitation.trim() ||
      `${authors.trim()} (${yearLabel.trim() || year}). ${title.trim()}. ${venue.trim() || 'ILCL · PUCV'}.${
        doiOrUrl.trim() ? ` ${doiOrUrl.trim()}` : ''
      }`;
    const autoBib =
      bibtex.trim() ||
      `@misc{codoc_${year},\n  author = {${authors.trim()}},\n  title = {${title.trim()}},\n  howpublished = {${venue.trim()}},\n  year = {${year}}\n}`;

    setSaving(true);
    try {
      await upsertPublication({
        id: editingId ?? `pub-${Date.now()}`,
        title: title.trim(),
        authors: authors.trim(),
        memberSlugs: memberSlugs.length ? memberSlugs : ['hernan-robledo'],
        year,
        yearLabel: yearLabel.trim() || undefined,
        pubType,
        venue: venue.trim() || 'ILCL · PUCV',
        doiOrUrl: doiOrUrl.trim() || undefined,
        pdfUrl: pdfUrl.trim() || undefined,
        awardNote: awardNote.trim() || undefined,
        apaCitation: autoApa,
        bibtex: autoBib,
      });
      reset();
    } catch {
      // Mantiene los campos editados
    } finally {
      setSaving(false);
    }
  };

  const filteredList = db.publications.filter((p) => {
    const q = searchList.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.authors.toLowerCase().includes(q) ||
      p.pubType.toLowerCase().includes(q) ||
      String(p.year).includes(q)
    );
  });

  return (
    <div className="bg-white border border-[#E0E3E8] p-6 rounded-[4px] space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0A2647]">
            Publicaciones, Ponencias, Pósters y Tesis asociadas ({db.publications.length})
          </h2>
          <p className="text-xs text-[#4B5768]">
            Prioriza enlaces DOI/Drive y adjunta PDFs opcionales. Marca los coautores para vincular la obra a sus perfiles.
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
          placeholder="Título completo *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="field-editorial md:col-span-2"
        />
        <input
          type="text"
          placeholder="Autores en formato APA (ej. Robledo, H., & Sandoval, J.) *"
          value={authors}
          onChange={(e) => setAuthors(e.target.value)}
          className="field-editorial"
        />
        <div className="grid grid-cols-3 gap-2">
          <select
            value={pubType}
            onChange={(e) => setPubType(e.target.value as PublicationType)}
            className="field-editorial"
          >
            <option value="Artículo">Artículo</option>
            <option value="Capítulo">Capítulo</option>
            <option value="Ponencia">Ponencia</option>
            <option value="Póster">Póster</option>
            <option value="Tesis asociada">Tesis asociada</option>
            <option value="Seminario">Seminario</option>
            <option value="Reseña">Reseña</option>
          </select>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="field-editorial tabular-nums"
          />
          <input
            type="text"
            placeholder="Etiqueta año (ej. En prensa)"
            value={yearLabel}
            onChange={(e) => setYearLabel(e.target.value)}
            className="field-editorial text-xs"
          />
        </div>
        <input
          type="text"
          placeholder="Revista, congreso, editorial o programa *"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          className="field-editorial"
        />
        <input
          type="url"
          placeholder="Enlace DOI / Repositorio PUCV / Drive"
          value={doiOrUrl}
          onChange={(e) => setDoiOrUrl(e.target.value)}
          className="field-editorial"
        />
        <input
          type="text"
          placeholder="Distinción o premio opcional (ej. Premio Mejor Tesis SOCHIL)"
          value={awardNote}
          onChange={(e) => setAwardNote(e.target.value)}
          className="field-editorial md:col-span-2"
        />

        {/* Multi-author team mapping */}
        <div className="md:col-span-2">
          <span className="block text-xs font-bold text-[#0A2647] mb-1.5">
            Vincular automáticamente al perfil de:
          </span>
          <div className="flex flex-wrap gap-2">
            {db.teamMembers.map((m) => (
              <label
                key={m.slug}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-[3px] border cursor-pointer focus-within:ring-2 focus-within:ring-[#006EB6] focus-within:ring-offset-1 ${
                  memberSlugs.includes(m.slug)
                    ? 'bg-[#0A2647] text-white border-[#0A2647]'
                    : 'bg-white text-[#17202E] border-[#E0E3E8]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={memberSlugs.includes(m.slug)}
                  onChange={() => toggleMember(m.slug)}
                  className="sr-only"
                />
                {m.fullName}
              </label>
            ))}
          </div>
        </div>

        <textarea
          rows={2}
          placeholder="Cita APA 7 personalizada (si se deja vacío, se genera automáticamente)"
          value={apaCitation}
          onChange={(e) => setApaCitation(e.target.value)}
          className="field-editorial md:col-span-2 text-xs"
        />
        <textarea
          rows={2}
          placeholder="BibTeX personalizado (opcional — si se deja vacío, se genera automáticamente)"
          value={bibtex}
          onChange={(e) => setBibtex(e.target.value)}
          className="field-editorial md:col-span-2 text-xs font-mono"
        />

        <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <label className="btn-editorial btn-editorial-subtle bg-white cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              {pdfUrl ? 'Reemplazar PDF adjunto' : 'Subir archivo PDF (máx. 25 MB)'}
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  try {
                    const url = await uploadPdfFile(f, 'publications');
                    setPdfUrl(url);
                  } catch {
                    // Error mostrado en toast
                  }
                }}
              />
            </label>
            {pdfUrl && (
              <>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#166534]">
                  <FileText className="w-3.5 h-3.5" /> PDF adjunto listo
                </span>
                <button
                  type="button"
                  onClick={() => setPdfUrl('')}
                  className="text-xs font-semibold text-[#A81916] hover:underline cursor-pointer"
                >
                  Quitar PDF
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="btn-editorial btn-editorial-primary disabled:opacity-60"
          >
            <Check className="w-4 h-4" />
            {saving ? 'Guardando…' : editingId ? 'Guardar cambios' : 'Agregar publicación / tesis'}
          </button>
        </div>
      </div>

      {/* Filterable existing list */}
      <div className="space-y-3">
        <input
          type="text"
          value={searchList}
          onChange={(e) => setSearchList(e.target.value)}
          placeholder="Filtrar lista de publicaciones por título, autor o año..."
          className="field-editorial w-full max-w-md text-xs"
        />

        <div className="divide-y divide-[#E0E3E8] border-y border-[#E0E3E8] max-h-[420px] overflow-y-auto">
          {filteredList.map((p) => (
            <div key={p.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pr-2">
              <div className="min-w-0">
                <span className="text-xs font-bold text-[#0B6079] mr-2">
                  [{p.pubType} · {p.yearLabel ?? p.year}]
                </span>
                <span className="text-sm font-semibold text-[#0A2647]">{p.title}</span>
                <p className="text-xs text-[#4B5768] truncate">{p.authors}</p>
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
                    if (window.confirm(`¿Eliminar "${p.title}"?`)) deletePublication(p.id);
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
    </div>
  );
};

export const AdminNewsTab: React.FC = () => {
  const { db, upsertNews, deleteNews, uploadMediaFile, uploadPdfFile } = useCodoc();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Congreso');
  const [publishedDate, setPublishedDate] = useState(new Date().toISOString().slice(0, 10));
  const [summary, setSummary] = useState('');
  const [body, setBody] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [externalUrl, setExternalUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePosition, setImagePosition] = useState('center 22%');
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [pdfUrl, setPdfUrl] = useState('');
  const [pdfLabel, setPdfLabel] = useState('');
  const [isFeatured, setIsFeatured] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const reset = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Congreso');
    setPublishedDate(new Date().toISOString().slice(0, 10));
    setSummary('');
    setBody('');
    setYoutubeUrl('');
    setExternalUrl('');
    setImageUrl('');
    setImagePosition('center 22%');
    setGalleryUrls([]);
    setPdfUrl('');
    setPdfLabel('');
    setIsFeatured(true);
    setIsPublished(true);
  };

  const loadEdit = (n: NewsItem) => {
    setEditingId(n.id);
    setTitle(n.title);
    setCategory(n.category);
    setPublishedDate(n.publishedDate);
    setSummary(n.summary);
    setBody(n.body);
    setYoutubeUrl(n.youtubeUrl ?? '');
    setExternalUrl(n.externalUrl ?? '');
    setImageUrl(n.imageUrl ?? '');
    setImagePosition(n.imagePosition ?? 'center 22%');
    setGalleryUrls(n.galleryUrls ?? []);
    setPdfUrl(n.pdfUrl ?? '');
    setPdfLabel(n.pdfLabel ?? '');
    setIsFeatured(Boolean(n.isFeatured));
    setIsPublished(n.isPublished !== false);
  };

  const handleSave = async () => {
    if (!title.trim() || !summary.trim()) return;
    const existing = editingId ? db.news.find((n) => n.id === editingId) : undefined;
    const slug =
      existing?.slug ??
      `${title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-3)}`;

    setSaving(true);
    try {
      await upsertNews({
        id: editingId ?? `news-${Date.now()}`,
        slug,
        title: title.trim(),
        category: category.trim() || 'Congreso',
        publishedDate: publishedDate || new Date().toISOString().slice(0, 10),
        summary: summary.trim(),
        body: body.trim() || summary.trim(),
        imageUrl: imageUrl || undefined,
        imagePosition: imagePosition || 'center 22%',
        galleryUrls: galleryUrls.length ? galleryUrls : undefined,
        pdfUrl: pdfUrl || undefined,
        pdfLabel: pdfLabel.trim() || (pdfUrl ? 'Descargar presentación (PDF)' : undefined),
        externalUrl: externalUrl.trim() || undefined,
        youtubeUrl: youtubeUrl.trim() || undefined,
        isFeatured,
        isPublished,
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
          <h2 className="text-lg font-bold text-[#0A2647]">
            Noticias, Galerías Fotográficas, PDFs y YouTube ({db.news.length})
          </h2>
          <p className="text-xs text-[#4B5768]">
            Si una noticia no tiene fotografía, el sitio muestra automáticamente la tarjeta estándar con el logo CODOC.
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
          placeholder="Título de la noticia *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="field-editorial md:col-span-2"
        />
        <input
          type="text"
          list="news-categories-list"
          placeholder="Categoría flexible (Congreso, Formación, Estancia...)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="field-editorial"
        />
        <datalist id="news-categories-list">
          <option value="Congreso" />
          <option value="Formación" />
          <option value="Estancia de Investigación" />
          <option value="Vinculación con el medio" />
          <option value="Seminario" />
          <option value="Proyecto" />
          <option value="Publicación" />
          <option value="Corpus" />
        </datalist>
        <input
          type="date"
          value={publishedDate}
          onChange={(e) => setPublishedDate(e.target.value)}
          className="field-editorial"
        />
        <input
          type="url"
          placeholder="Enlace YouTube opcional (se embebe en la nota)"
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
          className="field-editorial"
        />
        <input
          type="url"
          placeholder="Enlace externo oficial del evento (opcional)"
          value={externalUrl}
          onChange={(e) => setExternalUrl(e.target.value)}
          className="field-editorial"
        />
        <textarea
          rows={2}
          placeholder="Bajada / resumen breve para portada y carrusel *"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="field-editorial md:col-span-2"
        />
        <textarea
          rows={4}
          placeholder="Texto completo de la noticia *"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="field-editorial md:col-span-2"
        />

        <div className="md:col-span-2 flex flex-wrap items-center gap-3">
          <label className="btn-editorial btn-editorial-subtle bg-white cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            {imageUrl ? 'Cambiar foto portada' : 'Foto portada (PNG/JPG)'}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                try {
                  const url = await uploadMediaFile(f, 'news');
                  setImageUrl(url);
                } catch {
                  // Error mostrado en toast
                }
              }}
            />
          </label>
          {imageUrl && (
            <button
              type="button"
              onClick={() => setImageUrl('')}
              className="text-xs font-semibold text-[#A81916] hover:underline cursor-pointer"
            >
              Quitar portada
            </button>
          )}

          <label className="btn-editorial btn-editorial-subtle bg-white cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
            Añadir foto a galería ({galleryUrls.length})
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                try {
                  const url = await uploadMediaFile(f, 'news-gallery');
                  setGalleryUrls((prev) => [...prev, url]);
                } catch {
                  // Error mostrado en toast
                }
              }}
            />
          </label>

          <label className="btn-editorial btn-editorial-subtle bg-white cursor-pointer">
            <FileText className="w-3.5 h-3.5" />
            {pdfUrl ? 'Cambiar PDF adjunto' : 'Adjuntar PDF (máx. 25 MB)'}
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                try {
                  const url = await uploadPdfFile(f, 'news-pdfs');
                  setPdfUrl(url);
                  if (!pdfLabel) setPdfLabel(`Descargar ${f.name}`);
                } catch {
                  // Error mostrado en toast
                }
              }}
            />
          </label>
          {pdfUrl && (
            <button
              type="button"
              onClick={() => {
                setPdfUrl('');
                setPdfLabel('');
              }}
              className="text-xs font-semibold text-[#A81916] hover:underline cursor-pointer"
            >
              Quitar PDF
            </button>
          )}
        </div>

        {(imageUrl || pdfUrl) && (
          <div className="md:col-span-2 space-y-3">
            {imageUrl && (
              <ImageFocalPicker
                src={imageUrl}
                value={imagePosition}
                onChange={setImagePosition}
                aspectClass="aspect-[16/10]"
                label="Vista previa y encuadre en tarjetas de portada (Noticias y Carrusel)"
                helperText="Ideal para fotos tomadas con celular: arrastra la foto hasta ver correctamente a las personas y el contenido dentro del recuadro."
              />
            )}
            {pdfUrl && (
              <div>
                <label className="block text-xs font-bold text-[#0A2647] mb-1">
                  Etiqueta del botón PDF
                </label>
                <input
                  type="text"
                  value={pdfLabel}
                  onChange={(e) => setPdfLabel(e.target.value)}
                  placeholder="Ej. Descargar presentación (PDF)"
                  className="field-editorial w-full max-w-md text-xs"
                />
              </div>
            )}
          </div>
        )}

        {galleryUrls.length > 0 && (
          <div className="md:col-span-2 space-y-2">
            <span className="block text-xs font-bold text-[#0A2647]">
              Galería fotográfica ({galleryUrls.length})
            </span>
            <div className="flex flex-wrap gap-2">
              {galleryUrls.map((gUrl, idx) => (
                <div
                  key={`${gUrl}-${idx}`}
                  className="relative w-20 h-16 rounded-[3px] overflow-hidden border border-[#E0E3E8] bg-[#0A2647]"
                >
                  <img src={gUrl} alt={`Galería ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setGalleryUrls((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label={`Quitar foto ${idx + 1} de la galería`}
                    className="absolute top-0.5 right-0.5 bg-[#A81916] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[2px] cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A2647]">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
              />
              Destacar en carrusel de portada
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A2647]">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              Publicada (desmarca para guardar como borrador)
            </label>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="btn-editorial btn-editorial-primary disabled:opacity-60"
          >
            <Check className="w-4 h-4" />
            {saving
              ? 'Guardando…'
              : editingId
                ? 'Guardar cambios de la noticia'
                : isPublished
                  ? 'Publicar noticia'
                  : 'Guardar borrador'}
          </button>
        </div>
      </div>

      <div className="divide-y divide-[#E0E3E8] border-t border-[#E0E3E8]">
        {db.news.map((n) => (
          <div key={n.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-[#0B6079] mr-2">
                [{n.category} · {n.publishedDate}]
              </span>
              <span className="text-sm font-semibold text-[#0A2647]">{n.title}</span>
              {n.isPublished === false && (
                <span className="ml-2 px-1.5 py-0.5 text-[0.68rem] font-bold rounded-[2px] bg-[#FEF3C7] text-[#92400E]">
                  Borrador
                </span>
              )}
              {(n.galleryUrls?.length || n.pdfUrl) && (
                <span className="ml-2 text-[0.72rem] text-[#4B5768]">
                  {n.galleryUrls?.length ? `· ${n.galleryUrls.length} fotos` : ''}{' '}
                  {n.pdfUrl ? '· PDF' : ''}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => loadEdit(n)}
                className="text-xs font-semibold text-[#006EB6] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Editar
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`¿Eliminar la noticia "${n.title}"?`)) deleteNews(n.id);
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
