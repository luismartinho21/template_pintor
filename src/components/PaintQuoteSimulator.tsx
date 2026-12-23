import { useState } from 'react';
import { Calculator, MessageCircle, Mail, Palette } from 'lucide-react';
import { COMPANY_INFO } from '../data/painterData';
import type { SelectedColorScheme } from './ColorStudio';

interface PaintQuoteSimulatorProps {
  selectedScheme: SelectedColorScheme | null;
}

type PaintScope = 'Interior' | 'Exterior / Fachada' | 'Lacagem / Decorativo';
type WallCondition = 'Bom estado' | 'Pequenas fissuras' | 'Recuperação / Humidade';

const RATES: Record<PaintScope, [number, number]> = {
  Interior: [8, 13],
  'Exterior / Fachada': [12, 20],
  'Lacagem / Decorativo': [18, 30],
};

const CONDITION_MULT: Record<WallCondition, number> = {
  'Bom estado': 1,
  'Pequenas fissuras': 1.15,
  'Recuperação / Humidade': 1.35,
};

export function PaintQuoteSimulator({ selectedScheme }: PaintQuoteSimulatorProps) {
  const [scope, setScope] = useState<PaintScope>('Interior');
  const [condition, setCondition] = useState<WallCondition>('Bom estado');
  const [area, setArea] = useState<number>(85);
  const [includeCeilings, setIncludeCeilings] = useState<boolean>(true);
  const [clientName, setClientName] = useState('');
  const [location, setLocation] = useState('');

  const [minRate, maxRate] = RATES[scope];
  const mult = CONDITION_MULT[condition] * (includeCeilings && scope === 'Interior' ? 1.15 : 1);
  const minTotal = Math.round((area * minRate * mult) / 10) * 10;
  const maxTotal = Math.round((area * maxRate * mult) / 10) * 10;

  const buildMessage = () => {
    const colorLines = selectedScheme
      ? `\nPaleta escolhida no Estúdio (${selectedScheme.room}):\n- Parede Principal: ${selectedScheme.mainWall.name} (${selectedScheme.mainWall.code})\n- Parede Destaque: ${selectedScheme.accentWall.name} (${selectedScheme.accentWall.code})\n- Teto/Rodapés: ${selectedScheme.trim.name} (${selectedScheme.trim.code})\n- Acabamento: ${selectedScheme.finish}`
      : '';

    return `Olá ${COMPANY_INFO.shortName}! Gostaria de pedir um orçamento de pintura:\n- Serviço: ${scope}\n- Área aproximada: ${area} m²\n- Estado das superfícies: ${condition}${
      scope === 'Interior' ? `\n- Inclui tetos: ${includeCeilings ? 'Sim' : 'Não'}` : ''
    }${colorLines}${clientName ? `\n- Nome: ${clientName}` : ''}${
      location ? `\n- Localidade: ${location}` : ''
    }\n- Estimativa do simulador: ${minTotal} € a ${maxTotal} €`;
  };

  const whatsappUrl = `${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(buildMessage())}`;
  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Pedido de Orçamento de Pintura — ${scope} (${area} m²)`
  )}&body=${encodeURIComponent(buildMessage())}`;

  return (
    <section id="simulador" className="bg-[#1C1917] py-20 sm:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                <Calculator className="h-3.5 w-3.5" />
                Simulador de Pré-Orçamento
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Calcule uma estimativa em segundos
              </h2>
              <p className="mt-2 text-sm text-stone-300 sm:text-base">
                Indique a área aproximada e o estado das paredes. As cores escolhidas no Estúdio
                são anexadas automaticamente ao seu pedido.
              </p>
            </div>

            {/* Scope */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Tipo de Pintura
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {(['Interior', 'Exterior / Fachada', 'Lacagem / Decorativo'] as PaintScope[]).map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setScope(item)}
                      className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                        scope === item
                          ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                          : 'border-white/10 bg-white/5 text-stone-300 hover:border-white/25'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Area Slider */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Área de Pintura Estimada
                </label>
                <span className="font-display text-xl font-extrabold text-amber-400">
                  {area} m²
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={450}
                step={5}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="mt-3 w-full accent-amber-500"
              />
              <div className="mt-1 flex justify-between text-[11px] text-stone-500">
                <span>20 m² (Divisão)</span>
                <span>120 m² (Apartamento)</span>
                <span>450 m² (Moradia)</span>
              </div>
            </div>

            {/* Condition */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Estado das Paredes
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {(
                  ['Bom estado', 'Pequenas fissuras', 'Recuperação / Humidade'] as WallCondition[]
                ).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCondition(c)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                      condition === c
                        ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                        : 'border-white/10 bg-white/5 text-stone-300 hover:border-white/25'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Ceilings & Contact inputs */}
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="O seu nome (opcional)"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-amber-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Localidade (ex: Braga, Porto...)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-amber-500 focus:outline-none"
              />
            </div>

            {scope === 'Interior' && (
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-stone-300">
                <input
                  type="checkbox"
                  checked={includeCeilings}
                  onChange={(e) => setIncludeCeilings(e.target.checked)}
                  className="h-4 w-4 accent-amber-500"
                />
                <span>Incluir pintura de tetos em branco mate</span>
              </label>
            )}
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[#292524] to-[#1C1917] p-7 shadow-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Estimativa Indicativa
            </div>
            <div className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">
              {minTotal.toLocaleString('pt-PT')} €{' '}
              <span className="text-xl font-semibold text-stone-400">a</span>{' '}
              {maxTotal.toLocaleString('pt-PT')} €
            </div>
            <p className="mt-2 text-xs text-stone-400">
              Inclui proteção de espaços, preparação base e mão-de-obra especializada. Valores
              meramente indicativos sujeitos a visita técnica.
            </p>

            {/* Attached Palette Preview */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-300">
                <Palette className="h-4 w-4 text-amber-400" />
                <span>Paleta anexada do Estúdio</span>
              </div>
              {selectedScheme ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    { label: 'Principal', c: selectedScheme.mainWall },
                    { label: 'Destaque', c: selectedScheme.accentWall },
                    { label: 'Teto', c: selectedScheme.trim },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs"
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/30"
                        style={{ backgroundColor: item.c.hex }}
                      />
                      <span className="text-stone-200">{item.c.name}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-xs text-stone-400">
                  Ainda não selecionou uma paleta. Pode escolher no{' '}
                  <a href="#estudio-cores" className="font-semibold text-amber-400 underline">
                    Estúdio de Cores
                  </a>{' '}
                  acima ou pedir aconselhamento na visita.
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#0B0C0E] transition-all hover:brightness-105"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Enviar Pedido por WhatsApp</span>
              </a>
              <a
                href={mailtoUrl}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                <Mail className="h-4 w-4" />
                <span>Enviar por E-mail</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
