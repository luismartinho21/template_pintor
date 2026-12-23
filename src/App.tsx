import { useState } from 'react';
import {
  Palette,
  Paintbrush,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { ColorStudio, type SelectedColorScheme } from './components/ColorStudio';
import { PaintQuoteSimulator } from './components/PaintQuoteSimulator';
import {
  COMPANY_INFO,
  PAINT_SERVICES,
  PAINT_PROJECTS,
  PAINT_PROCESS,
} from './data/painterData';

export function App() {
  const [selectedScheme, setSelectedScheme] = useState<SelectedColorScheme | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div id="topo" className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1C1917]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#topo" aria-label={COMPANY_INFO.name}>
            <BrandLogo compact />
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-stone-300 md:flex">
            <a href="#estudio-cores" className="hover:text-amber-400 transition-colors">
              Estúdio de Cores
            </a>
            <a href="#servicos" className="hover:text-amber-400 transition-colors">
              Serviços
            </a>
            <a href="#simulador" className="hover:text-amber-400 transition-colors">
              Pré-Orçamento
            </a>
            <a href="#trabalhos" className="hover:text-amber-400 transition-colors">
              Trabalhos
            </a>
            <a href="#contactos" className="hover:text-amber-400 transition-colors">
              Contactos
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#estudio-cores"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:brightness-110"
            >
              <Palette className="h-4 w-4" />
              <span>Testar Cores</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg p-2 text-stone-300 hover:bg-white/10 md:hidden"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#1C1917] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-stone-200">
              <a href="#estudio-cores" onClick={() => setMobileMenuOpen(false)}>
                Estúdio de Cores
              </a>
              <a href="#servicos" onClick={() => setMobileMenuOpen(false)}>
                Serviços
              </a>
              <a href="#simulador" onClick={() => setMobileMenuOpen(false)}>
                Pré-Orçamento
              </a>
              <a href="#trabalhos" onClick={() => setMobileMenuOpen(false)}>
                Trabalhos
              </a>
              <a href="#contactos" onClick={() => setMobileMenuOpen(false)}>
                Contactos
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1C1917] py-20 text-white sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(217,119,6,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(225,29,72,0.16),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{COMPANY_INFO.heroBadge}</span>
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl leading-[1.08]">
              Dê nova{' '}
              <span className="bg-gradient-to-r from-amber-400 via-rose-400 to-sky-400 bg-clip-text text-transparent">
                cor e vida
              </span>{' '}
              aos seus espaços
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-stone-300 sm:text-xl leading-relaxed">
              {COMPANY_INFO.tagline}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#estudio-cores"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-600 to-rose-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-amber-600/25 transition-all hover:brightness-110"
              >
                <Palette className="h-5 w-5" />
                <span>Abrir Estúdio de Cores</span>
              </a>
              <a
                href="#simulador"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                <Paintbrush className="h-4 w-4" />
                <span>Simular Orçamento</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Color Studio */}
      <ColorStudio onApplyToQuote={(scheme) => setSelectedScheme(scheme)} />

      {/* Services */}
      <section id="servicos" className="bg-white py-20 sm:py-24 border-t border-[#E7E2D9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Serviços de Pintura
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#1C1917] sm:text-4xl">
              Acabamentos profissionais para cada superfície
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PAINT_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E7E2D9] bg-[#FAF8F5] p-7 transition-all hover:border-amber-500/50 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-800">
                      {srv.badge}
                    </span>
                    <span className="text-xs font-bold text-[#78716C]">{srv.priceHint}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#1C1917]">
                    {srv.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                    {srv.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{srv.description}</p>
                  <ul className="mt-5 space-y-2">
                    {srv.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-[#44403C]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Simulator */}
      <PaintQuoteSimulator selectedScheme={selectedScheme} />

      {/* Projects with Color Swatches */}
      <section id="trabalhos" className="bg-[#FAF8F5] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Portfólio &amp; Paletas Aplicadas
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#1C1917] sm:text-4xl">
              Trabalhos recentes
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PAINT_PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E7E2D9] bg-white p-6 shadow-sm"
              >
                <div>
                  {/* Color Bar Preview */}
                  <div className="flex h-20 overflow-hidden rounded-2xl border border-black/10">
                    {proj.paletteUsed.map((c) => (
                      <div
                        key={c.code}
                        className="flex-1"
                        style={{ backgroundColor: c.hex }}
                        title={`${c.name} (${c.code})`}
                      />
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#78716C]">
                    <span>{proj.category}</span>
                    <span>
                      {proj.location} • {proj.area}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#1C1917]">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{proj.summary}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E7E2D9] pt-4">
                  {proj.paletteUsed.map((c) => (
                    <span
                      key={c.code}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-[11px] font-medium text-[#44403C]"
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Process */}
          <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PAINT_PROCESS.map((p) => (
              <div key={p.step} className="rounded-2xl border border-[#E7E2D9] bg-white p-5">
                <div className="font-display text-2xl font-extrabold text-amber-600">{p.step}</div>
                <h4 className="mt-2 font-display text-base font-bold text-[#1C1917]">{p.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contactos" className="bg-white py-20 border-t border-[#E7E2D9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#1C1917] p-8 sm:p-12 text-white shadow-2xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                  Contactos Diretos
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                  Pronto para renovar as suas paredes?
                </h2>
                <p className="mt-3 text-sm text-stone-300 sm:text-base">
                  Fale connosco para agendar uma visita gratuita e validar as cores escolhidas no
                  local.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(
                      `Olá ${COMPANY_INFO.shortName}! Gostaria de pedir um orçamento de pintura.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-[#0B0C0E]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <Mail className="h-5 w-5 text-amber-400" />
                  <div className="mt-3 text-xs uppercase tracking-wider text-stone-400">E-mail</div>
                  <div className="mt-1 text-sm font-bold break-all">{COMPANY_INFO.email}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <MapPin className="h-5 w-5 text-amber-400" />
                  <div className="mt-3 text-xs uppercase tracking-wider text-stone-400">
                    Área de Atuação
                  </div>
                  <div className="mt-1 text-sm font-semibold text-stone-200">
                    {COMPANY_INFO.region}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#141210] py-10 text-stone-400">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <BrandLogo compact />
            <p className="mt-2 text-xs text-stone-500">
              {COMPANY_INFO.address} • {COMPANY_INFO.postalCode}
            </p>
          </div>
          <p className="text-xs text-stone-500">
            © 2026 {COMPANY_INFO.name} Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
