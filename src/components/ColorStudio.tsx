import { useState } from 'react';
import { Palette, Sparkles, Check, ArrowRight, RotateCcw, Home, BedDouble, Sofa } from 'lucide-react';
import {
  COLOR_PALETTES,
  PAINT_FINISHES,
  type ColorSwatch,
} from '../data/painterData';

export type RoomType = 'sala' | 'quarto' | 'fachada';
export type SurfaceTarget = 'mainWall' | 'accentWall' | 'trim';

export interface SelectedColorScheme {
  room: RoomType;
  mainWall: ColorSwatch;
  accentWall: ColorSwatch;
  trim: ColorSwatch;
  finish: string;
}

interface ColorStudioProps {
  onApplyToQuote: (scheme: SelectedColorScheme) => void;
}

export function ColorStudio({ onApplyToQuote }: ColorStudioProps) {
  const [room, setRoom] = useState<RoomType>('sala');
  const [activePaletteId, setActivePaletteId] = useState<string>(COLOR_PALETTES[0].id);
  const [targetSurface, setTargetSurface] = useState<SurfaceTarget>('accentWall');
  const [mainWall, setMainWall] = useState<ColorSwatch>(COLOR_PALETTES[0].mainWall);
  const [accentWall, setAccentWall] = useState<ColorSwatch>(COLOR_PALETTES[0].accentWall);
  const [trim, setTrim] = useState<ColorSwatch>(COLOR_PALETTES[0].trim);
  const [finish, setFinish] = useState<string>(PAINT_FINISHES[0].name);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const activePalette =
    COLOR_PALETTES.find((p) => p.id === activePaletteId) ?? COLOR_PALETTES[0];

  const applyPalette = (paletteId: string) => {
    const pal = COLOR_PALETTES.find((p) => p.id === paletteId);
    if (!pal) return;
    setActivePaletteId(paletteId);
    setMainWall(pal.mainWall);
    setAccentWall(pal.accentWall);
    setTrim(pal.trim);
  };

  const applySwatch = (swatch: ColorSwatch) => {
    if (targetSurface === 'mainWall') setMainWall(swatch);
    else if (targetSurface === 'accentWall') setAccentWall(swatch);
    else setTrim(swatch);
  };

  const handleCustomColor = (hex: string) => {
    const custom: ColorSwatch = {
      code: hex.toUpperCase(),
      name: 'Cor Personalizada',
      hex,
    };
    applySwatch(custom);
  };

  const currentSurfaceSwatch =
    targetSurface === 'mainWall'
      ? mainWall
      : targetSurface === 'accentWall'
        ? accentWall
        : trim;

  const sheenOpacity =
    finish === 'Esmalte Aquoso' ? 0.22 : finish === 'Acetinado Lavável' ? 0.12 : 0.03;

  const handleUseInQuote = () => {
    onApplyToQuote({ room, mainWall, accentWall, trim, finish });
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2500);
    const el = document.getElementById('simulador');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const roomLabel =
    room === 'sala' ? 'Sala de Estar' : room === 'quarto' ? 'Quarto' : 'Fachada Exterior';

  return (
    <section id="estudio-cores" className="bg-[#FAF8F5] py-20 sm:py-24 border-t border-[#E7E2D9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              <Palette className="h-3.5 w-3.5" />
              Estúdio Interativo de Cores
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1C1917] sm:text-4xl">
              Personalize o seu espaço antes de pintar
            </h2>
            <p className="mt-3 text-base text-[#57534E]">
              Escolha o ambiente, teste paletas profissionais ou uma cor personalizada e clique nas
              paredes para visualizar o resultado em tempo real.
            </p>
          </div>

          {/* Room Switcher */}
          <div className="inline-flex rounded-2xl border border-[#E7E2D9] bg-white p-1.5 shadow-sm">
            {[
              { id: 'sala' as RoomType, label: 'Sala', icon: Sofa },
              { id: 'quarto' as RoomType, label: 'Quarto', icon: BedDouble },
              { id: 'fachada' as RoomType, label: 'Fachada', icon: Home },
            ].map((item) => {
              const Icon = item.icon;
              const active = room === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRoom(item.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#1C1917] text-white shadow-sm'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Studio Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive Room Preview */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-3xl border border-[#E7E2D9] bg-white shadow-xl">
              {/* Top Floating Status */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E2D9] bg-[#FAF8F5] px-5 py-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#1C1917]">
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                  <span>Pré-visualização: {roomLabel}</span>
                </div>
                <span className="text-[#78716C]">
                  Clique numa superfície ou escolha a zona à direita
                </span>
              </div>

              {/* SVG Interactive Scene */}
              <div className="aspect-[16/10] w-full bg-[#F5F2EC]">
                {room === 'sala' && (
                  <svg viewBox="0 0 800 500" className="h-full w-full">
                    <defs>
                      <linearGradient id="sheenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity={sheenOpacity} />
                        <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0" />
                        <stop offset="100%" stopColor="#000000" stopOpacity="0.06" />
                      </linearGradient>
                      <linearGradient id="floorWood" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#C8A986" />
                        <stop offset="100%" stopColor="#A68563" />
                      </linearGradient>
                    </defs>

                    {/* Teto */}
                    <polygon
                      points="0,0 800,0 690,72 110,72"
                      fill={trim.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('trim')}
                    />
                    {/* Parede Lateral Esquerda (Principal) */}
                    <polygon
                      points="0,0 110,72 110,380 0,460"
                      fill={mainWall.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('mainWall')}
                    />
                    <polygon points="0,0 110,72 110,380 0,460" fill="#000000" opacity="0.07" pointerEvents="none" />

                    {/* Parede Lateral Direita (Principal) */}
                    <polygon
                      points="800,0 690,72 690,380 800,460"
                      fill={mainWall.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('mainWall')}
                    />
                    <polygon points="800,0 690,72 690,380 800,460" fill="#000000" opacity="0.04" pointerEvents="none" />

                    {/* Parede Central (Destaque) */}
                    <rect
                      x="110"
                      y="72"
                      width="580"
                      height="308"
                      fill={accentWall.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('accentWall')}
                    />
                    <rect x="110" y="72" width="580" height="308" fill="url(#sheenGrad)" pointerEvents="none" />

                    {/* Rodapé */}
                    <rect
                      x="110"
                      y="366"
                      width="580"
                      height="14"
                      fill={trim.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('trim')}
                    />
                    <polygon
                      points="0,442 110,366 110,380 0,460"
                      fill={trim.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('trim')}
                    />
                    <polygon
                      points="800,442 690,366 690,380 800,460"
                      fill={trim.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('trim')}
                    />

                    {/* Chão de Madeira */}
                    <polygon points="0,460 110,380 690,380 800,460 800,500 0,500" fill="url(#floorWood)" />
                    {/* Tapete */}
                    <polygon points="180,455 240,400 560,400 620,455" fill="#EFECE6" opacity="0.92" />

                    {/* Janela na parede esquerda */}
                    <polygon points="18,88 86,120 86,300 18,332" fill="#DCEAF4" stroke={trim.hex} strokeWidth="6" />
                    <line x1="52" y1="104" x2="52" y2="316" stroke={trim.hex} strokeWidth="4" />

                    {/* Quadros Decorativos */}
                    <rect x="270" y="130" width="90" height="115" rx="4" fill="#FFFFFF" stroke="#292524" strokeWidth="4" />
                    <circle cx="315" cy="182" r="24" fill="#D97706" opacity="0.75" />
                    <rect x="385" y="130" width="90" height="115" rx="4" fill="#FFFFFF" stroke="#292524" strokeWidth="4" />
                    <path d="M405 220 L430 165 L455 220 Z" fill="#1C1917" opacity="0.75" />

                    {/* Sofá Moderno */}
                    <rect x="210" y="295" width="340" height="82" rx="18" fill="#E7E2D9" />
                    <rect x="225" y="275" width="150" height="65" rx="12" fill="#D6CFC3" />
                    <rect x="385" y="275" width="150" height="65" rx="12" fill="#D6CFC3" />
                    <rect x="195" y="310" width="26" height="72" rx="10" fill="#CFC7B8" />
                    <rect x="539" y="310" width="26" height="72" rx="10" fill="#CFC7B8" />
                    {/* Almofadas */}
                    <rect x="240" y="295" width="44" height="40" rx="8" fill={accentWall.hex} opacity="0.85" />
                    <rect x="476" y="295" width="44" height="40" rx="8" fill="#292524" opacity="0.75" />
                    {/* Pés do sofá */}
                    <rect x="218" y="377" width="8" height="16" fill="#44403C" />
                    <rect x="534" y="377" width="8" height="16" fill="#44403C" />

                    {/* Planta */}
                    <path d="M625 360 L645 360 L650 392 L620 392 Z" fill="#B45309" />
                    <ellipse cx="635" cy="332" rx="18" ry="30" fill="#4D7C5D" />
                    <ellipse cx="618" cy="342" rx="12" ry="22" transform="rotate(-24 618 342)" fill="#3F6A4E" />
                    <ellipse cx="652" cy="342" rx="12" ry="22" transform="rotate(24 652 342)" fill="#5B8F6C" />

                    {/* Candeeiro de Pé */}
                    <line x1="158" y1="215" x2="158" y2="392" stroke="#292524" strokeWidth="4" />
                    <rect x="142" y="390" width="32" height="5" rx="2" fill="#292524" />
                    <polygon points="136,215 180,215 172,182 144,182" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                  </svg>
                )}

                {room === 'quarto' && (
                  <svg viewBox="0 0 800 500" className="h-full w-full">
                    <defs>
                      <linearGradient id="sheenGradBed" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity={sheenOpacity} />
                        <stop offset="100%" stopColor="#000000" stopOpacity="0.06" />
                      </linearGradient>
                    </defs>
                    {/* Teto */}
                    <polygon
                      points="0,0 800,0 690,70 110,70"
                      fill={trim.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('trim')}
                    />
                    {/* Paredes Laterais */}
                    <polygon
                      points="0,0 110,70 110,382 0,460"
                      fill={mainWall.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('mainWall')}
                    />
                    <polygon points="0,0 110,70 110,382 0,460" fill="#000000" opacity="0.06" pointerEvents="none" />
                    <polygon
                      points="800,0 690,70 690,382 800,460"
                      fill={mainWall.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('mainWall')}
                    />
                    {/* Parede da Cabeceira */}
                    <rect
                      x="110"
                      y="70"
                      width="580"
                      height="312"
                      fill={accentWall.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('accentWall')}
                    />
                    <rect x="110" y="70" width="580" height="312" fill="url(#sheenGradBed)" pointerEvents="none" />
                    {/* Rodapé */}
                    <rect
                      x="110"
                      y="368"
                      width="580"
                      height="14"
                      fill={trim.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('trim')}
                    />
                    {/* Chão */}
                    <polygon points="0,460 110,382 690,382 800,460 800,500 0,500" fill="#C4A685" />
                    {/* Cabeceira */}
                    <rect x="230" y="235" width="340" height="105" rx="14" fill="#8C6D53" />
                    {/* Cama */}
                    <rect x="220" y="315" width="360" height="82" rx="12" fill="#FFFFFF" />
                    <rect x="220" y="345" width="360" height="58" rx="10" fill="#E7E5E4" />
                    {/* Almofadas */}
                    <rect x="255" y="285" width="125" height="42" rx="10" fill="#FAF8F5" stroke="#D6D3D1" />
                    <rect x="420" y="285" width="125" height="42" rx="10" fill="#FAF8F5" stroke="#D6D3D1" />
                    {/* Mesas de cabeceira */}
                    <rect x="145" y="330" width="58" height="58" rx="6" fill="#785A43" />
                    <rect x="597" y="330" width="58" height="58" rx="6" fill="#785A43" />
                    {/* Candeeiros */}
                    <circle cx="174" cy="306" r="14" fill="#FEF3C7" />
                    <circle cx="626" cy="306" r="14" fill="#FEF3C7" />
                  </svg>
                )}

                {room === 'fachada' && (
                  <svg viewBox="0 0 800 500" className="h-full w-full">
                    {/* Céu */}
                    <rect x="0" y="0" width="800" height="390" fill="#E0EDF7" />
                    <circle cx="680" cy="85" r="36" fill="#FDE68A" opacity="0.85" />
                    {/* Jardim / Relva */}
                    <rect x="0" y="385" width="800" height="115" fill="#7FA07A" />
                    <polygon points="340,385 450,385 490,500 300,500" fill="#D6D3D1" />

                    {/* Volume Principal da Moradia */}
                    <rect
                      x="140"
                      y="195"
                      width="330"
                      height="190"
                      fill={mainWall.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('mainWall')}
                    />
                    {/* Volume Superior / Destaque */}
                    <rect
                      x="430"
                      y="135"
                      width="230"
                      height="250"
                      fill={accentWall.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('accentWall')}
                    />
                    {/* Beirais / Molduras (Trim) */}
                    <rect
                      x="130"
                      y="185"
                      width="310"
                      height="14"
                      fill={trim.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('trim')}
                    />
                    <rect
                      x="420"
                      y="125"
                      width="250"
                      height="14"
                      fill={trim.hex}
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setTargetSurface('trim')}
                    />
                    {/* Janelas */}
                    <rect x="180" y="235" width="105" height="90" rx="4" fill="#334155" stroke={trim.hex} strokeWidth="6" />
                    <line x1="232" y1="235" x2="232" y2="325" stroke={trim.hex} strokeWidth="4" />
                    <rect x="475" y="170" width="140" height="80" rx="4" fill="#334155" stroke={trim.hex} strokeWidth="6" />
                    <line x1="545" y1="170" x2="545" y2="250" stroke={trim.hex} strokeWidth="4" />
                    {/* Porta */}
                    <rect x="360" y="275" width="66" height="110" rx="3" fill="#78350F" stroke={trim.hex} strokeWidth="5" />
                    <circle cx="412" cy="332" r="3.5" fill="#FDE68A" />
                    {/* Arbustos */}
                    <circle cx="120" cy="385" r="28" fill="#4D7C5D" />
                    <circle cx="690" cy="385" r="32" fill="#4D7C5D" />
                  </svg>
                )}
              </div>

              {/* Active Colors Strip */}
              <div className="grid grid-cols-3 divide-x divide-[#E7E2D9] border-t border-[#E7E2D9] bg-white">
                {(
                  [
                    { key: 'mainWall', label: 'Parede Principal', swatch: mainWall },
                    { key: 'accentWall', label: 'Parede Destaque', swatch: accentWall },
                    { key: 'trim', label: 'Teto / Rodapés', swatch: trim },
                  ] as const
                ).map((s) => {
                  const isSelected = targetSurface === s.key;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => setTargetSurface(s.key)}
                      className={`flex items-center gap-3 p-3.5 text-left transition-colors ${
                        isSelected ? 'bg-amber-50/80 ring-2 ring-inset ring-amber-500' : 'hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <span
                        className="h-9 w-9 shrink-0 rounded-xl border border-black/15 shadow-inner"
                        style={{ backgroundColor: s.swatch.hex }}
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#78716C]">
                          {s.label}
                        </div>
                        <div className="truncate text-xs font-bold text-[#1C1917]">
                          {s.swatch.name}
                        </div>
                        <div className="text-[10px] font-mono text-[#78716C]">{s.swatch.code}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Palettes & Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-3xl border border-[#E7E2D9] bg-white p-6 shadow-lg">
            <div className="space-y-6">
              {/* 1. Curated Palettes */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#78716C]">
                    1. Paletas Curadas
                  </label>
                  <button
                    type="button"
                    onClick={() => applyPalette(COLOR_PALETTES[0].id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#78716C] hover:text-[#1C1917]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Repor
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {COLOR_PALETTES.map((pal) => {
                    const active = pal.id === activePaletteId;
                    return (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => applyPalette(pal.id)}
                        className={`flex items-center justify-between rounded-2xl border p-3 text-left transition-all ${
                          active
                            ? 'border-amber-600 bg-amber-50/70 shadow-sm'
                            : 'border-[#E7E2D9] hover:border-[#D6CFC3]'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold text-[#1C1917]">{pal.name}</div>
                          <div className="text-[11px] text-[#78716C]">{pal.mood}</div>
                        </div>
                        <div className="flex -space-x-1.5">
                          {[pal.mainWall, pal.accentWall, pal.trim].map((c) => (
                            <span
                              key={c.code}
                              className="h-5 w-5 rounded-full border border-white shadow-sm"
                              style={{ backgroundColor: c.hex }}
                            />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Individual Swatches */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#78716C]">
                    2. Tons da Paleta ({activePalette.name})
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-amber-700 hover:underline">
                    <span>Cor livre</span>
                    <input
                      type="color"
                      value={currentSurfaceSwatch.hex}
                      onChange={(e) => handleCustomColor(e.target.value)}
                      className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                  </label>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {activePalette.swatches.map((sw) => {
                    const selected = currentSurfaceSwatch.hex.toLowerCase() === sw.hex.toLowerCase();
                    return (
                      <button
                        key={sw.code}
                        type="button"
                        onClick={() => applySwatch(sw)}
                        title={`${sw.name} (${sw.code})`}
                        className="group flex flex-col items-center gap-1.5"
                      >
                        <span
                          className={`flex h-11 w-full items-center justify-center rounded-xl border transition-transform group-hover:scale-105 ${
                            selected
                              ? 'border-[#1C1917] ring-2 ring-amber-500 ring-offset-2'
                              : 'border-black/15'
                          }`}
                          style={{ backgroundColor: sw.hex }}
                        >
                          {selected && <Check className="h-4 w-4 text-amber-600 drop-shadow" />}
                        </span>
                        <span className="truncate w-full text-center text-[10px] font-medium text-[#57534E]">
                          {sw.name.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Finish Selector */}
              <div>
                <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#78716C]">
                  3. Tipo de Acabamento
                </label>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {PAINT_FINISHES.map((f) => {
                    const active = finish === f.name;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFinish(f.name)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                          active
                            ? 'border-[#1C1917] bg-[#1C1917] text-white'
                            : 'border-[#E7E2D9] bg-[#FAF8F5] text-[#57534E] hover:border-[#1C1917]/40'
                        }`}
                      >
                        {f.name.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CTA */}
            <button
              type="button"
              onClick={handleUseInQuote}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-600 to-rose-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-amber-600/20 transition-all hover:brightness-110"
            >
              <span>
                {copiedNotice
                  ? 'Cores aplicadas ao Simulador!'
                  : 'Usar estas cores no Pré-Orçamento'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
