export interface Project {
  id: string;
  client: string;
  category: string;
  description: string;
  palette: string[];
  tags: string[];
  accent: string;
  bg: string;
  mockups: MockupItem[];
}

export interface MockupItem {
  label: string;
  shape: 'card' | 'bag' | 'laptop' | 'business-card';
  color: string;
}

export const projects: Project[] = [
  {
    id: 'fernanda-dayrell',
    client: 'Fernanda Dayrell',
    category: 'Advogada',
    description:
      'Identidade visual completa para escritório jurídico feminino. Logomark com monograma caligráfico, balança da justiça e paleta sofisticada Navy + Gold + Wine.',
    palette: ['#1e2a4a', '#c9a84c', '#7d2035', '#f5f0e8', '#8a9aaa'],
    tags: ['Identidade Visual', 'Branding', 'Web Design', 'Manual de Marca'],
    accent: '#c9a84c',
    bg: '#f5f0e8',
    mockups: [
      { label: 'Ecobag', shape: 'bag', color: '#f5f0e8' },
      { label: 'Cartão', shape: 'business-card', color: '#1e2a4a' },
    ],
  },
  {
    id: 'tauany-pereira',
    client: 'Tauany Pereira',
    category: 'Advogada',
    description:
      'Marca de alto impacto com monograma TP integrado à balança da justiça. Paleta terrosa em dourado/bronze transmite seriedade e prestígio.',
    palette: ['#8b6914', '#c49a2a', '#3d2b0a', '#f5f0e8', '#2d2d2d'],
    tags: ['Identidade Visual', 'Cartão de Visita', 'Papelaria', 'Branding'],
    accent: '#c49a2a',
    bg: '#faf6ee',
    mockups: [
      { label: 'Cartão', shape: 'business-card', color: '#c49a2a' },
      { label: 'Cartão Dark', shape: 'business-card', color: '#2d2d2d' },
    ],
  },
  {
    id: 'clivia-amorim',
    client: 'Clivia Amorim',
    category: 'Beauty',
    description:
      'Identidade luxuosa para marca de beleza com logotipo orgânico em dourado. Aplicações em embalagens, ecobag e materiais gráficos com elegância feminina.',
    palette: ['#c9a84c', '#d4af6a', '#e8c97a', '#f5c8d0', '#ffffff'],
    tags: ['Identidade Visual', 'Packaging', 'Ecobag', 'Beauty Brand'],
    accent: '#c9a84c',
    bg: '#fff9f0',
    mockups: [
      { label: 'Embalagem', shape: 'bag', color: '#e8c97a' },
      { label: 'Caixa', shape: 'card', color: '#f5c8d0' },
    ],
  },
];
