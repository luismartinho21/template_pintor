export interface ColorSwatch {
  code: string;
  name: string;
  hex: string;
}

export interface ColorPalette {
  id: string;
  name: string;
  mood: string;
  description: string;
  mainWall: ColorSwatch;
  accentWall: ColorSwatch;
  trim: ColorSwatch;
  swatches: ColorSwatch[];
}

export interface PaintService {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  priceHint: string;
}

export interface PaintProject {
  id: string;
  title: string;
  category: 'Interiores' | 'Fachadas' | 'Lacagem & Decorativo';
  location: string;
  area: string;
  paletteUsed: ColorSwatch[];
  summary: string;
}

export const COMPANY_INFO = {
  name: 'Cor & Traço — Pinturas, Lda.',
  shortName: 'Cor & Traço',
  heroBadge: 'PINTURA PROFISSIONAL • INTERIORES & EXTERIORES',
  tagline:
    'Transformamos casas, lojas e fachadas com tintas premium, preparação rigorosa e acabamentos impecáveis.',
  phoneDisplay: '+351 912 345 678',
  phoneHref: 'tel:+351912345678',
  whatsappBase: 'https://wa.me/351912345678',
  email: 'orcamentos@coretraco.pt',
  address: 'Rua das Artes, nº 48',
  postalCode: '4700-000 Braga',
  region: 'Braga, Porto, Guimarães e Norte de Portugal',
};

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'nordico',
    name: 'Neutros & Nórdico',
    mood: 'Luminoso & Sereno',
    description: 'Tons claros e quentes que ampliam a luz natural e criam ambientes intemporais.',
    mainWall: { code: 'CT-101', name: 'Linho Claro', hex: '#F3EFE6' },
    accentWall: { code: 'CT-104', name: 'Areia Quente', hex: '#D6C7B2' },
    trim: { code: 'CT-001', name: 'Branco Algodão', hex: '#FFFFFF' },
    swatches: [
      { code: 'CT-001', name: 'Branco Algodão', hex: '#FFFFFF' },
      { code: 'CT-101', name: 'Linho Claro', hex: '#F3EFE6' },
      { code: 'CT-102', name: 'Pedra Suave', hex: '#E5DFD3' },
      { code: 'CT-104', name: 'Areia Quente', hex: '#D6C7B2' },
      { code: 'CT-108', name: 'Taupe Mineral', hex: '#A39686' },
      { code: 'CT-112', name: 'Cinza Nevoeiro', hex: '#CBD0D3' },
    ],
  },
  {
    id: 'terracota',
    name: 'Terracota & Terra',
    mood: 'Acolhedor & Mediterrânico',
    description: 'Pigmentos orgânicos inspirados no barro e no pôr do sol para salas cheias de vida.',
    mainWall: { code: 'CT-201', name: 'Creme Argila', hex: '#F5ECE2' },
    accentWall: { code: 'CT-206', name: 'Terracota Suave', hex: '#C66B4E' },
    trim: { code: 'CT-200', name: 'Marfim Natural', hex: '#FCF9F4' },
    swatches: [
      { code: 'CT-200', name: 'Marfim Natural', hex: '#FCF9F4' },
      { code: 'CT-201', name: 'Creme Argila', hex: '#F5ECE2' },
      { code: 'CT-203', name: 'Pêssego Areia', hex: '#E3B398' },
      { code: 'CT-206', name: 'Terracota Suave', hex: '#C66B4E' },
      { code: 'CT-209', name: 'Ocre Dourado', hex: '#C99449' },
      { code: 'CT-212', name: 'Cacau Escuro', hex: '#6E4E42' },
    ],
  },
  {
    id: 'botanico',
    name: 'Verde Botânico',
    mood: 'Fresco & Equilibrado',
    description: 'Verdes suaves e folhagem natural ideais para quartos, escritórios e zonas de descanso.',
    mainWall: { code: 'CT-301', name: 'Névoa de Menta', hex: '#EEF2EC' },
    accentWall: { code: 'CT-305', name: 'Verde Salva', hex: '#7D9682' },
    trim: { code: 'CT-001', name: 'Branco Algodão', hex: '#FFFFFF' },
    swatches: [
      { code: 'CT-001', name: 'Branco Algodão', hex: '#FFFFFF' },
      { code: 'CT-301', name: 'Névoa de Menta', hex: '#EEF2EC' },
      { code: 'CT-303', name: 'Eucalipto Claro', hex: '#C4D3C3' },
      { code: 'CT-305', name: 'Verde Salva', hex: '#7D9682' },
      { code: 'CT-308', name: 'Oliveira Antiga', hex: '#5D6E52' },
      { code: 'CT-311', name: 'Pinheiro Profundo', hex: '#2F4538' },
    ],
  },
  {
    id: 'costeiro',
    name: 'Azul Costeiro',
    mood: 'Calmo & Refrescante',
    description: 'Inspirado no Atlântico: azuis minerais combinados com brancos luminosos.',
    mainWall: { code: 'CT-401', name: 'Brisa Clara', hex: '#EDF2F6' },
    accentWall: { code: 'CT-406', name: 'Azul Atlântico', hex: '#4B6F8A' },
    trim: { code: 'CT-001', name: 'Branco Algodão', hex: '#FFFFFF' },
    swatches: [
      { code: 'CT-001', name: 'Branco Algodão', hex: '#FFFFFF' },
      { code: 'CT-401', name: 'Brisa Clara', hex: '#EDF2F6' },
      { code: 'CT-403', name: 'Céu de Manhã', hex: '#B9CEDE' },
      { code: 'CT-406', name: 'Azul Atlântico', hex: '#4B6F8A' },
      { code: 'CT-409', name: 'Ardósia Marinha', hex: '#344E63' },
      { code: 'CT-412', name: 'Azul Noite', hex: '#1E2D3D' },
    ],
  },
  {
    id: 'urbano',
    name: 'Urbano & Sofisticado',
    mood: 'Moderno & Contrastante',
    description: 'Cinzentos arquitetónicos e tons profundos para projetos contemporâneos e comerciais.',
    mainWall: { code: 'CT-501', name: 'Cinza Cimento', hex: '#E4E4E2' },
    accentWall: { code: 'CT-506', name: 'Grafite Profundo', hex: '#3B3F45' },
    trim: { code: 'CT-002', name: 'Branco Puro', hex: '#FAFAFA' },
    swatches: [
      { code: 'CT-002', name: 'Branco Puro', hex: '#FAFAFA' },
      { code: 'CT-501', name: 'Cinza Cimento', hex: '#E4E4E2' },
      { code: 'CT-503', name: 'Prata Urbano', hex: '#B6B9BE' },
      { code: 'CT-505', name: 'Chumbo Médio', hex: '#686D75' },
      { code: 'CT-506', name: 'Grafite Profundo', hex: '#3B3F45' },
      { code: 'CT-509', name: 'Antracite Mate', hex: '#23262A' },
    ],
  },
];

export const PAINT_FINISHES = [
  { id: 'mate', name: 'Mate Aveludado', desc: 'Disfarça imperfeições e oferece um aspeto sofisticado.' },
  { id: 'acetinado', name: 'Acetinado Lavável', desc: 'Brilho subtil, ideal para salas, corredores e quartos infantis.' },
  { id: 'esmalte', name: 'Esmalte Aquoso', desc: 'Alta resistência para cozinhas, casas de banho e madeiras.' },
] as const;

export const PAINT_SERVICES: PaintService[] = [
  {
    id: 'interiores',
    badge: 'Residencial & Escritórios',
    title: 'Pintura de Interiores',
    subtitle: 'Paredes, Tetos & Preparação Completa',
    description:
      'Proteção total de mobiliário e pavimentos, reparação de fissuras, barramento fino e aplicação de tintas ecológicas sem cheiro.',
    highlights: [
      'Tintas laváveis e anti-fungos de alta cobertura',
      'Proteção integral de chão, móveis e rodapés',
      'Reparação de fissuras, humidades e lixagem sem pó',
      'Aconselhamento gratuito de paletas de cores',
    ],
    priceHint: 'Desde 8 €/m²',
  },
  {
    id: 'fachadas',
    badge: 'Proteção Exterior',
    title: 'Pintura de Fachadas & Exteriores',
    subtitle: 'Moradias, Prédios & Muros',
    description:
      'Lavagem a alta pressão, tratamento de fissuras e fungos, primário fixador e revestimentos elásticos impermeabilizantes resistentes ao sol e chuva.',
    highlights: [
      'Tintas acrílicas e membranas elásticas anti-fissuração',
      'Lavagem de alta pressão e tratamento anti-verdete',
      'Proteção UV duradoura contra desbotamento',
      'Montagem de andaimes e segurança certificada',
    ],
    priceHint: 'Desde 12 €/m²',
  },
  {
    id: 'lacagem',
    badge: 'Acabamento Fino',
    title: 'Lacagem de Portas, Móveis & Madeiras',
    subtitle: 'Renovação Sem Substituir',
    description:
      'Dê nova vida a portas interiores, roupeiros, cozinhas e rodapés com lacagem suave de toque sedoso em qualquer cor do catálogo RAL ou NCS.',
    highlights: [
      'Esmaltes aquosos de secagem rápida e baixo odor',
      'Acabamento liso à pistola ou rolo de microfibra',
      'Qualquer cor mate, acetinada ou brilhante',
      'Poupança até 70% face à substituição',
    ],
    priceHint: 'Sob orçamento',
  },
  {
    id: 'decorativo',
    badge: 'Design de Parede',
    title: 'Papel de Parede & Estuques Decorativos',
    subtitle: 'Efeito Cimento, Cal & Paredes de Destaque',
    description:
      'Aplicação rigorosa de papel de parede vinílico ou têxtil, estuque veneziano, efeito cimento queimado e pinturas geométricas personalizadas.',
    highlights: [
      'Alinhamento milimétrico de padrões de papel de parede',
      'Efeitos minerais: cimento queimado, cal e areia',
      'Paredes de destaque para salas, lojas e hotéis',
      'Amostras físicas antes da execução',
    ],
    priceHint: 'Desde 18 €/m²',
  },
];

export const PAINT_PROJECTS: PaintProject[] = [
  {
    id: 'sala-braga',
    title: 'Apartamento T3 — Paleta Nórdica & Terracota',
    category: 'Interiores',
    location: 'Braga',
    area: '135 m²',
    paletteUsed: [
      { code: 'CT-101', name: 'Linho Claro', hex: '#F3EFE6' },
      { code: 'CT-206', name: 'Terracota Suave', hex: '#C66B4E' },
      { code: 'CT-001', name: 'Branco Algodão', hex: '#FFFFFF' },
    ],
    summary:
      'Pintura integral com tinta mate lavável, parede de destaque em Terracota Suave na sala e lacagem de 7 portas interiores em branco.',
  },
  {
    id: 'moradia-guimaraes',
    title: 'Moradia Unifamiliar — Reabilitação de Fachada',
    category: 'Fachadas',
    location: 'Guimarães',
    area: '340 m²',
    paletteUsed: [
      { code: 'CT-002', name: 'Branco Puro', hex: '#FAFAFA' },
      { code: 'CT-506', name: 'Grafite Profundo', hex: '#3B3F45' },
      { code: 'CT-104', name: 'Areia Quente', hex: '#D6C7B2' },
    ],
    summary:
      'Lavagem, selagem de microfissuras e aplicação de membrana acrílica elástica com contraste arquitetónico em grafite nos volumes superiores.',
  },
  {
    id: 'boutique-porto',
    title: 'Atelier & Showroom — Verde Salva e Estuque',
    category: 'Lacagem & Decorativo',
    location: 'Porto',
    area: '95 m²',
    paletteUsed: [
      { code: 'CT-301', name: 'Névoa de Menta', hex: '#EEF2EC' },
      { code: 'CT-305', name: 'Verde Salva', hex: '#7D9682' },
      { code: 'CT-311', name: 'Pinheiro Profundo', hex: '#2F4538' },
    ],
    summary:
      'Execução em 3 dias sem interromper a atividade, com efeito mineral suave na receção e lacagem de estantes à medida.',
  },
];

export const PAINT_PROCESS = [
  {
    step: '01',
    title: 'Escolha de Cores & Amostras',
    description: 'Experimente no Estúdio de Cores e validamos os tons reais com a luz do seu espaço.',
  },
  {
    step: '02',
    title: 'Proteção & Preparação',
    description: 'Isolamos móveis, pavimentos e ferragens; reparamos fissuras e lixamos as superfícies.',
  },
  {
    step: '03',
    title: 'Pintura & Acabamento',
    description: 'Aplicação de primário e demãos de tinta premium com cortes limpos e cobertura uniforme.',
  },
  {
    step: '04',
    title: 'Limpeza & Entrega',
    description: 'Deixamos o espaço impecavelmente limpo, pronto a usufruir no próprio dia.',
  },
];
