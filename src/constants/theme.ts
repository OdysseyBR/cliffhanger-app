/**
 * Tema oficial Litterae — paleta da marca (mesma identidade da loja web):
 * laranja #e67817 (primário/destaque), off-white #f7f4f3 (texto) e
 * quase-preto #02000e (superfícies), com cinzas neutros só para
 * superfícies, divisores e texto secundário. O modo escuro "Escuro" é o
 * padrão; o claro "Claro" inverte as áreas escuras → claras.
 *
 * O app nasce escuro; sem "auto". A escolha fica em `cliffhanger:appearance`
 * (AsyncStorage, veja lib/useTheme.tsx). As cores vivas ficam no objeto
 * único `Colors`, mutado pelo motor — quem render lê no momento do render,
 * e os componentes inscritos via `useThemeColors()` re-renderizam ao trocar.
 */
import { useSyncExternalStore } from "react";

import "@/global.css";

export type ThemeMode = "dark" | "light";

/** Paleta-base (escuro) — mesma identidade do site. */
export const Palette = {
  /** fundo principal */
  bg: "#02000E",
  /** cor primária (laranja da marca) */
  primary: "#E67817",
  /** texto/foreground claro (off-white) */
  fg: "#F7F4F3",
  /** destaque (mesmo polo da marca) */
  accent: "#E67817",
} as const;

/** Conjunto completo de cores — as mesmas chaves nos dois modos. */
export type ThemeColors = {
  /** fundo principal das telas */
  background: string;
  /** cartões e superfícies elevadas */
  surface: string;
  /** superfície alternada (inputs, steppers) */
  surfaceAlt: string;
  /** borda tingida por modo */
  border: string;
  /** linha sutil (divisores) */
  line: string;
  /** texto/foreground */
  text: string;
  /** texto secundário */
  textMuted: string;
  /** texto terciário */
  textFaint: string;
  /** cor primária (CTAs) */
  primary: string;
  /** texto sobre o primário (inversão chapada) */
  onPrimary: string;
  /** destaque (ícones, ativos, links — mesmo polo do primário) */
  accent: string;
  /** texto sobre o destaque */
  onAccent: string;
  /** mensagens de erro/atenção */
  warning: string;
};

/** Modo escuro oficial — "Escuro" (espelha o tema `theme-default` do site). */
const DARK: ThemeColors = {
  background: "#02000E",
  surface: "#14121F",
  surfaceAlt: "#0B0913",
  border: "#F7F4F324", // rgba(247, 244, 243, .14)
  line: "#F7F4F31A",
  text: "#F7F4F3",
  textMuted: "#A3A0A8",
  textFaint: "#F7F4F366",
  primary: "#E67817",
  onPrimary: "#02000E",
  accent: "#E67817",
  onAccent: "#02000E",
  warning: "#E5484D",
};

/** Modo claro oficial — "Claro" (espelha o tema `theme-claro` do site). */
const LIGHT: ThemeColors = {
  background: "#F7F4F3",
  surface: "#FFFFFF",
  surfaceAlt: "#ECE8E7",
  border: "#02000E29", // rgba(2, 0, 14, .16)
  line: "#02000E1A",
  text: "#02000E",
  textMuted: "#56525E",
  textFaint: "#02000E99",
  primary: "#E67817",
  onPrimary: "#02000E",
  accent: "#E67817",
  onAccent: "#02000E",
  warning: "#E5484D",
};

/**
 * Cores vivas — objeto único mutado pelo motor (Object.assign). Todo o app
 * lê `Colors.x` no render; ao trocar o modo, os inscritos re-renderizam e
 * enxergam os novos valores na mesma batida.
 */
export const Colors: ThemeColors = { ...DARK };

/** Padrão escuro (sem "auto"): idêntico ao site para visitante novo. */
let mode: ThemeMode = "dark";
const listeners = new Set<() => void>();

export function getThemeMode(): ThemeMode {
  return mode;
}

/** Troca o modo, atualiza `Colors` e notifica os inscritos. */
export function setThemeMode(next: ThemeMode): void {
  if (next === mode) return;
  mode = next;
  Object.assign(Colors, next === "light" ? LIGHT : DARK);
  listeners.forEach((notify) => notify());
}

/** Assinatura p/ useSyncExternalStore (retorna o cleanup). */
export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Assina o motor de tema — chame no topo de CADA rota (tela/layout): telas
 * ficam montadas no navigator e não re-renderizam sozinhas quando o modo muda.
 */
export function useThemeColors(): void {
  useSyncExternalStore(subscribeTheme, getThemeMode, getThemeMode);
}

/** Famílias registradas em app/_layout.tsx via useFonts. */
export const Fonts = {
  display: "BebasNeue",
  body: "BarlowRegular",
  bodyMedium: "BarlowMedium",
  bodySemi: "BarlowSemiBold",
  bodyBold: "BarlowBold",
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

/** Padding lateral padrão das telas. */
export const ScreenPadding = 16;
