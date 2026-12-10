// ─── Design System — Biblioteca IFMA ─────────────────────────────────────────
// Tema: Gradiente Noite — roxo/azul profundo com acentos dourados

export const cores = {
  // Gradiente principal (simulado como cor sólida para componentes)
  primary:        "#7C3AED",   // violeta vibrante
  primaryLight:   "#A78BFA",   // lilás claro
  primaryDark:    "#4C1D95",   // roxo escuro
  primaryGhost:   "#1E1B4B",   // fundo ghosted

  // Acento dourado
  accent:         "#F59E0B",
  accentLight:    "#FDE68A",

  // Superfícies — tema escuro suave
  bg:             "#0F0E17",   // quase preto com tom roxo
  bgCard:         "#1A1830",   // card base
  surface:        "#1E1C35",   // superfície levemente mais clara
  surfaceHover:   "#252240",
  border:         "#2E2A52",
  borderFocus:    "#7C3AED",

  // Texto
  textPrimary:    "#F0EDFF",
  textSecondary:  "#A39EC4",
  textMuted:      "#6B6690",
  textInverted:   "#0F0E17",

  // Semânticas
  success:        "#10B981",
  successLight:   "#064E3B",
  danger:         "#F87171",
  dangerLight:    "#450A0A",
  dangerBorder:   "#7F1D1D",
  warning:        "#FBBF24",
  warningLight:   "#451A03",

  // Gradientes (usados como arrays em LinearGradient ou como bg de hero)
  gradHero:       ["#4C1D95", "#7C3AED", "#A855F7"],
  gradCard:       ["#1E1C35", "#252240"],
  gradAccent:     ["#F59E0B", "#EF4444"],
  gradSuccess:    ["#059669", "#10B981"],

  // Categorias — cores vivas sobre fundo escuro
  catRomance:         { bg: "#3B1E54", text: "#E879F9", border: "#7E22CE" },
  catInfantil:        { bg: "#064E3B", text: "#34D399", border: "#059669" },
  catFiccao:          { bg: "#1E1B4B", text: "#818CF8", border: "#4F46E5" },
  catNaturalismo:     { bg: "#4A1942", text: "#F9A8D4", border: "#BE185D" },
  catPoesia:          { bg: "#450A0A", text: "#FCA5A5", border: "#DC2626" },
  catHistoria:        { bg: "#1E3A5F", text: "#93C5FD", border: "#2563EB" },
  catBiografia:       { bg: "#1C2333", text: "#CBD5E1", border: "#475569" },
  catTecnologia:      { bg: "#0C3348", text: "#67E8F9", border: "#0E7490" },
  catCiencia:         { bg: "#1E1B4B", text: "#A5B4FC", border: "#6366F1" },
  catPadrao:          { bg: "#1A1830", text: "#A39EC4", border: "#2E2A52" },
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  full: 999,
};

export const sombra = {
  sm: {
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  md: {
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 6,
  },
  lg: {
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.40,
    shadowRadius: 24,
    elevation: 12,
  },
  gold: {
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 6,
  },
};

export function corCategoria(categoria) {
  const map = {
    "Romance":           cores.catRomance,
    "Infantil":          cores.catInfantil,
    "Ficção Científica": cores.catFiccao,
    "Ficção":            cores.catFiccao,
    "Naturalismo":       cores.catNaturalismo,
    "Poesia":            cores.catPoesia,
    "História":          cores.catHistoria,
    "Biografia":         cores.catBiografia,
    "Tecnologia":        cores.catTecnologia,
    "Ciência":           cores.catCiencia,
  };
  return map[categoria] ?? cores.catPadrao;
}

export const CATEGORIAS = [
  "Romance",
  "Ficção Científica",
  "Infantil",
  "Naturalismo",
  "Poesia",
  "História",
  "Biografia",
  "Tecnologia",
  "Ciência",
  "Outro",
];

// Emojis por categoria
export const emojiCategoria = {
  "Romance":           "💜",
  "Ficção Científica": "🚀",
  "Infantil":          "🌱",
  "Naturalismo":       "🌿",
  "Poesia":            "🌸",
  "História":          "📜",
  "Biografia":         "👤",
  "Tecnologia":        "💻",
  "Ciência":           "🔬",
  "Outro":             "📖",
};
