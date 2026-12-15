import React, { useMemo, useRef, useState } from 'react';
import { Move } from 'lucide-react';

interface ImageFocalPickerProps {
  src: string;
  value?: string;
  onChange: (nextPosition: string) => void;
  aspectClass?: string;
  label?: string;
  helperText?: string;
}

function parseToken(token: string | undefined, fallback: number): number {
  if (!token) return fallback;
  const t = token.trim().toLowerCase();
  if (t === 'left' || t === 'top') return 0;
  if (t === 'center') return 50;
  if (t === 'right' || t === 'bottom') return 100;
  const num = Number.parseFloat(t.replace('%', ''));
  return Number.isFinite(num) ? Math.min(100, Math.max(0, Math.round(num))) : fallback;
}

function parseObjectPosition(pos?: string): { x: number; y: number } {
  if (!pos || !pos.trim()) return { x: 50, y: 22 };
  const parts = pos.trim().split(/\s+/);
  if (parts.length === 1) {
    const t = parts[0].toLowerCase();
    if (t === 'top') return { x: 50, y: 0 };
    if (t === 'bottom') return { x: 50, y: 100 };
    if (t === 'left') return { x: 0, y: 50 };
    if (t === 'right') return { x: 100, y: 50 };
    return { x: 50, y: 50 };
  }
  return {
    x: parseToken(parts[0], 50),
    y: parseToken(parts[1], 50),
  };
}

export const ImageFocalPicker: React.FC<ImageFocalPickerProps> = ({
  src,
  value,
  onChange,
  aspectClass = 'aspect-[16/10]',
  label = 'Encuadre en tarjeta de portada',
  helperText = 'Arrastra directamente sobre la imagen o ajusta los controles para elegir qué zona se muestra en la portada y el carrusel.',
}) => {
  const { x, y } = useMemo(() => parseObjectPosition(value), [value]);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const dragOriginRef = useRef<{
    clientX: number;
    clientY: number;
    startX: number;
    startY: number;
  } | null>(null);

  const commit = (nextX: number, nextY: number) => {
    const cx = Math.min(100, Math.max(0, Math.round(nextX)));
    const cy = Math.min(100, Math.max(0, Math.round(nextY)));
    onChange(`${cx}% ${cy}%`);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragOriginRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startX: x,
      startY: y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragOriginRef.current || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const dx = e.clientX - dragOriginRef.current.clientX;
    const dy = e.clientY - dragOriginRef.current.clientY;

    // Arrastrar hacia abajo revela la parte superior de la foto (sensación natural tipo red social)
    const sensitivity = 130;
    const nextX = dragOriginRef.current.startX - (dx / Math.max(rect.width, 1)) * sensitivity;
    const nextY = dragOriginRef.current.startY - (dy / Math.max(rect.height, 1)) * sensitivity;
    commit(nextX, nextY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignora si el puntero ya fue liberado
      }
    }
    setDragging(false);
    dragOriginRef.current = null;
  };

  return (
    <div className="p-3.5 bg-white border border-[#E0E3E8] rounded-[4px] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#0A2647]">{label}</span>
        <span className="font-mono-tech text-[11px] px-2 py-0.5 bg-[#F5F4EF] border border-[#E0E3E8] rounded-[2px] text-[#0B6079] tabular-nums">
          X {x}% · Y {y}%
        </span>
      </div>

      {/* Vista previa interactiva con la proporción exacta de la tarjeta */}
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="application"
        aria-label="Vista previa arrastrable para ajustar el encuadre de la imagen"
        className={`relative w-full max-w-[420px] ${aspectClass} overflow-hidden rounded-[3px] border-2 ${
          dragging ? 'border-[#006EB6] cursor-grabbing' : 'border-[#CBD5E1] cursor-grab'
        } bg-[#0A2647] select-none touch-none`}
      >
        <img
          src={src}
          alt="Vista previa de encuadre en portada"
          draggable={false}
          style={{ objectPosition: `${x}% ${y}%` }}
          className="w-full h-full object-cover pointer-events-none"
        />

        {/* Guías de tercios al arrastrar */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-150 ${
            dragging ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-x-0 top-1/3 border-t border-white/50" />
          <div className="absolute inset-x-0 top-2/3 border-t border-white/50" />
          <div className="absolute inset-y-0 left-1/3 border-l border-white/50" />
          <div className="absolute inset-y-0 left-2/3 border-l border-white/50" />
        </div>

        <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-[#0A2647]/85 text-white rounded-[2px]">
          <Move className="w-3 h-3" aria-hidden="true" />
          {dragging ? 'Ajustando encuadre…' : 'Arrastra para encuadrar'}
        </span>
      </div>

      {/* Controles finos y atajos rápidos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[420px]">
        <label className="block text-[11px] font-semibold text-[#4B5768]">
          Vertical (arriba ↔ abajo): <strong className="text-[#0A2647] tabular-nums">{y}%</strong>
          <input
            type="range"
            min={0}
            max={100}
            value={y}
            onChange={(e) => commit(x, Number(e.target.value))}
            className="w-full accent-[#0B6079] mt-1 cursor-pointer"
          />
        </label>
        <label className="block text-[11px] font-semibold text-[#4B5768]">
          Horizontal (izq. ↔ der.): <strong className="text-[#0A2647] tabular-nums">{x}%</strong>
          <input
            type="range"
            min={0}
            max={100}
            value={x}
            onChange={(e) => commit(Number(e.target.value), y)}
            className="w-full accent-[#0B6079] mt-1 cursor-pointer"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] text-[#4B5768] mr-1">Atajos:</span>
        {[
          { text: 'Superior', px: 50, py: 18 },
          { text: 'Centro', px: 50, py: 50 },
          { text: 'Inferior', px: 50, py: 82 },
        ].map((preset) => (
          <button
            key={preset.text}
            type="button"
            onClick={() => commit(preset.px, preset.py)}
            className="px-2 py-1 text-[11px] font-semibold bg-[#F5F4EF] border border-[#E0E3E8] hover:border-[#006EB6] hover:text-[#006EB6] text-[#0A2647] rounded-[2px] cursor-pointer"
          >
            {preset.text}
          </button>
        ))}
      </div>

      <p className="text-[11px] text-[#4B5768] leading-snug">{helperText}</p>
    </div>
  );
};
