// ─── Design System — Biblioteca IFMA ─────────────────────────────────────────

export const cores = {
  // Primária — azul IFMA
  primary:        "#1E40AF",
  primaryLight:   "#3B82F6",
  primaryDark:    "#1E3A8A",
  primaryGhost:   "#EFF6FF",

  // Superfícies
  bg:             "#F0F4F8",
  surface:        "#FFFFFF",
  surfaceHover:   "#F8FAFC",
  border:         "#E2E8F0",
  borderFocus:    "#3B82F6",

  // Texto
  textPrimary:    "#0F172A",
  textSecondary:  "#475569",
  textMuted:      "#94A3B8",
  textInverted:   "#FFFFFF",

  // Semânticas
  success:        "#059669",
  successLight:   "#D1FAE5",
  danger:         "#DC2626",
  dangerLight:    "#FEF2F2",
  dangerBorder:   "#FECACA",
  warning:        "#D97706",
  warningLight:   "#FEF3C7",

  // Categorias
  catRomance:         { bg: "#FEF3C7", text: "#92400E" },
  catInfantil:        { bg: "#D1FAE5", text: "#065F46" },
  catFiccao:          { bg: "#EDE9FE", text: "#5B21B6" },
  catNaturalismo:     { bg: "#FCE7F3", text: "#9D174D" },
  catPoesia:          { bg: "#FEE2E2", text: "#991B1B" },
  catHistoria:        { bg: "#DBEAFE", text: "#1E40AF" },
  catBiografia:       { bg: "#F3F4F6", text: "#374151" },
  catTecnologia:      { bg: "#CFFAFE", text: "#164E63" },
  catCiencia:         { bg: "#E0E7FF", text: "#3730A3" },
  catPadrao:          { bg: "#F1F5F9", text: "#475569" },
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 999,
};

export const sombra = {
  sm: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 10,
    elevation: 4,
  },
  lg: {
    shadowColor: "#1E40AF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.20,
    shadowRadius: 20,
    elevation: 8,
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
