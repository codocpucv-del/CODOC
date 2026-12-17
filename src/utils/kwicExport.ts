import type { KwicEntry } from '../types/codoc';
import { escapeCsvCell } from './security';

const ES_COLLATOR = new Intl.Collator('es', { sensitivity: 'base', numeric: true });

/**
 * Ordena las concordancias KWIC de forma limpia y consistente para análisis lingüístico:
 * 1. Ejemplos (uso discursivo) primero, Antiejemplos al final
 * 2. Unidad de interés (A-Z)
 * 3. Fuente (plataforma)
 * 4. Tipo de intervención
 * 5. Contexto izquierdo
 */
export function sortKwicEntries(entries: KwicEntry[]): KwicEntry[] {
  return [...entries].sort((a, b) => {
    if (a.isAntiexample !== b.isAntiexample) {
      return a.isAntiexample ? 1 : -1;
    }
    const byUnit = ES_COLLATOR.compare(a.interestUnit, b.interestUnit);
    if (byUnit !== 0) return byUnit;

    const bySource = ES_COLLATOR.compare(a.sourcePlatform, b.sourcePlatform);
    if (bySource !== 0) return bySource;

    const byType = ES_COLLATOR.compare(a.interactionType, b.interactionType);
    if (byType !== 0) return byType;

    return ES_COLLATOR.compare(a.leftContext, b.leftContext);
  });
}

/**
 * Genera el contenido CSV UTF-8 con BOM y saltos CRLF compatible con Excel y con el importador de CODOC.
 */
export function buildKwicCsvContent(entries: KwicEntry[]): string {
  const sorted = sortKwicEntries(entries);
  const headers = [
    'Fuente',
    'Intervencion',
    'Contexto_Izquierdo',
    'Unidad_de_Interes',
    'Contexto_Derecho',
    'Categoria_Funcional',
    'Posicion_Sintactica',
    'Funcion_Pragmatica',
    'Es_Antiejemplo',
  ];
  const rows = sorted.map((row) =>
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
  return '\uFEFF' + [headers.join(';'), ...rows].join('\r\n');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}

function colLetter(indexZeroBased: number): string {
  let n = indexZeroBased + 1;
  let out = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    out = String.fromCharCode(65 + rem) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
}

function xmlStringCell(ref: string, value: string, styleIdx: number): string {
  const safe = escapeXml(value);
  return `<c r="${ref}" t="inlineStr" s="${styleIdx}"><is><t xml:space="preserve">${safe}</t></is></c>`;
}

function xmlNumberCell(ref: string, value: number, styleIdx: number): string {
  return `<c r="${ref}" s="${styleIdx}"><v>${value}</v></c>`;
}

/**
 * Construye un libro nativo de Microsoft Excel (.xlsx) ordenado y formateado para KWIC:
 * - Portada institucional CODOC · ILCL · PUCV (fila 1) + resumen de conteos (fila 2)
 * - Encabezados congelados con AutoFiltro activo (fila 3)
 * - Contexto izquierdo alineado a la derecha, Unidad de interés centrada y resaltada, Contexto derecho a la izquierda
 * - Filas ordenadas (Ejemplos primero, Antiejemplos al final con resaltado suave)
 * - Anchos de columna calibrados y ajuste de texto automático
 */
export async function buildKwicXlsxBlob(entries: KwicEntry[]): Promise<Blob> {
  const { default: JSZip } = await import('jszip');
  const sorted = sortKwicEntries(entries);
  const exampleCount = sorted.filter((e) => !e.isAntiexample).length;
  const antiCount = sorted.length - exampleCount;
  const now = new Date();
  const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(
    now.getMonth() + 1
  ).padStart(2, '0')}/${now.getFullYear()}`;

  const columns = [
    { header: 'N.°', width: 6 },
    { header: 'Corpus', width: 13 },
    { header: 'Fuente', width: 13 },
    { header: 'Intervención', width: 15 },
    { header: 'Contexto izquierdo', width: 38 },
    { header: 'Unidad de interés', width: 20 },
    { header: 'Contexto derecho', width: 42 },
    { header: 'Categoría funcional', width: 25 },
    { header: 'Posición sintáctica', width: 24 },
    { header: 'Función pragmática', width: 40 },
    { header: 'Observación / fijación', width: 34 },
    { header: 'Es antiejemplo', width: 15 },
  ];

  const lastCol = colLetter(columns.length - 1); // L
  const lastRow = sorted.length + 3;

  // Índices de estilos en styles.xml:
  // 0: default
  // 1: Banner título (Navy #0A2647, blanco negrita 13pt, izquierda)
  // 2: Subtítulo metadatos (Porcelana #F5F4EF, gris #4B5768 9.5pt, izquierda)
  // 3: Encabezado de tabla (Teal #0B6079, blanco negrita 10pt, centrado/izquierda, wrap)
  // 4: Celda normal izquierda (blanco)
  // 5: Celda normal centrada (blanco)
  // 6: Contexto izquierdo normal (blanco, alineado a la derecha)
  // 7: Unidad de interés ejemplo (celeste #E6F4F6, navy #0A2647 negrita, centrado)
  // 8: Celda zebra izquierda (#FAFBFD)
  // 9: Celda zebra centrada (#FAFBFD)
  // 10: Contexto izquierdo zebra (#FAFBFD, alineado a la derecha)
  // 11: Celda antiejemplo izquierda (#FEF2F2)
  // 12: Celda antiejemplo centrada (#FEF2F2, texto #991B1B negrita)
  // 13: Contexto izquierdo antiejemplo (#FEF2F2, alineado a la derecha)
  // 14: Unidad de interés antiejemplo (#FEE2E2, #991B1B negrita, centrado)

  const rowsXml: string[] = [];

  // Fila 1: Banner título
  const bannerCells = [
    xmlStringCell('A1', 'CODOC · ILCL · PUCV — Concordancias KWIC (Muestra anonimizada)', 1),
    ...Array.from({ length: columns.length - 1 }, (_, i) =>
      xmlStringCell(`${colLetter(i + 1)}1`, '', 1)
    ),
  ].join('');
  rowsXml.push(`<row r="1" ht="28" customHeight="1">${bannerCells}</row>`);

  // Fila 2: Subtítulo metadatos
  const subtitle = `Exportado el ${formattedDate} · Total: ${sorted.length} concordancias (${exampleCount} ejemplos · ${antiCount} antiejemplos) · Ordenado por tipo, unidad de interés y fuente`;
  const subCells = [
    xmlStringCell('A2', subtitle, 2),
    ...Array.from({ length: columns.length - 1 }, (_, i) =>
      xmlStringCell(`${colLetter(i + 1)}2`, '', 2)
    ),
  ].join('');
  rowsXml.push(`<row r="2" ht="20" customHeight="1">${subCells}</row>`);

  // Fila 3: Encabezados de columna
  const headerCells = columns
    .map((col, idx) => xmlStringCell(`${colLetter(idx)}3`, col.header, 3))
    .join('');
  rowsXml.push(`<row r="3" ht="24" customHeight="1">${headerCells}</row>`);

  // Filas de datos (4..N)
  sorted.forEach((entry, idx) => {
    const r = idx + 4;
    const isAnti = entry.isAntiexample;
    const isZebra = !isAnti && idx % 2 === 1;

    const sLeft = isAnti ? 11 : isZebra ? 8 : 4;
    const sCenter = isAnti ? 12 : isZebra ? 9 : 5;
    const sRight = isAnti ? 13 : isZebra ? 10 : 6;
    const sUnit = isAnti ? 14 : 7;

    const cells = [
      xmlNumberCell(`A${r}`, idx + 1, sCenter),
      xmlStringCell(`B${r}`, entry.corpusCode, sCenter),
      xmlStringCell(`C${r}`, entry.sourcePlatform, sCenter),
      xmlStringCell(`D${r}`, entry.interactionType, sCenter),
      xmlStringCell(`E${r}`, entry.leftContext, sRight),
      xmlStringCell(`F${r}`, entry.interestUnit, sUnit),
      xmlStringCell(`G${r}`, entry.rightContext, sLeft),
      xmlStringCell(`H${r}`, entry.functionalCategory, sLeft),
      xmlStringCell(`I${r}`, entry.syntacticPosition, sLeft),
      xmlStringCell(`J${r}`, entry.pragmaticFunction, sLeft),
      xmlStringCell(`K${r}`, entry.fixationNote, sLeft),
      xmlStringCell(`L${r}`, isAnti ? 'SÍ' : 'NO', sCenter),
    ].join('');

    rowsXml.push(`<row r="${r}" ht="26" customHeight="1">${cells}</row>`);
  });

  const colsXml = columns
    .map(
      (col, idx) =>
        `<col min="${idx + 1}" max="${idx + 1}" width="${col.width}" customWidth="1"/>`
    )
    .join('');

  const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/>
      <selection pane="bottomLeft" activeCell="A4" sqref="A4"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="22"/>
  <cols>${colsXml}</cols>
  <sheetData>${rowsXml.join('')}</sheetData>
  <autoFilter ref="A3:${lastCol}${lastRow}"/>
  <mergeCells count="2">
    <mergeCell ref="A1:${lastCol}1"/>
    <mergeCell ref="A2:${lastCol}2"/>
  </mergeCells>
  <pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>
  <pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>
</worksheet>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="6">
    <font><sz val="10"/><color rgb="FF17202E"/><name val="Calibri"/></font>
    <font><b/><sz val="13"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><i/><sz val="9.5"/><color rgb="FF4B5768"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF0A2647"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF991B1B"/><name val="Calibri"/></font>
  </fonts>
  <fills count="9">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF0A2647"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF5F4EF"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF0B6079"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE6F4F6"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFAFBFD"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEF2F2"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEE2E2"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFE0E3E8"/></left>
      <right style="thin"><color rgb="FFE0E3E8"/></right>
      <top style="thin"><color rgb="FFE0E3E8"/></top>
      <bottom style="thin"><color rgb="FFE0E3E8"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="15">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
  </cellXfs>
  <cellStyles count="1">
    <cellStyle name="Normal" xfId="0" builtinId="0"/>
  </cellStyles>
</styleSheet>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Concordancias KWIC" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const zip = new JSZip();
  zip.file('[Content_Types].xml', contentTypesXml);
  zip.file('_rels/.rels', rootRelsXml);
  zip.file('xl/workbook.xml', workbookXml);
  zip.file('xl/_rels/workbook.xml.rels', workbookRelsXml);
  zip.file('xl/styles.xml', stylesXml);
  zip.file('xl/worksheets/sheet1.xml', sheetXml);

  return zip.generateAsync({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}
