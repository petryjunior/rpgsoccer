/**
 * Preferências do jogo (salvas em localStorage).
 * Dificuldade (aplicada aos QTE em todos os modos) e teclado virtual na tela (para celular/touch).
 */

const SETTINGS_STORAGE_KEY = "qwerty-football-settings-v1";

export const DIFICULDADE_FACIL = "facil";
export const DIFICULDADE_MEDIA = "media";
export const DIFICULDADE_DIFICIL = "dificil";

export const TECLADO_VIRTUAL_AUTO = "auto";
export const TECLADO_VIRTUAL_SEMPRE = "sempre";
export const TECLADO_VIRTUAL_OCULTO = "oculto";

/** @type {typeof DIFICULDADE_FACIL | typeof DIFICULDADE_MEDIA | typeof DIFICULDADE_DIFICIL} */
let dificuldadeSessao = DIFICULDADE_MEDIA;

/** @type {typeof TECLADO_VIRTUAL_AUTO | typeof TECLADO_VIRTUAL_SEMPRE | typeof TECLADO_VIRTUAL_OCULTO} */
let tecladoVirtualModo = TECLADO_VIRTUAL_AUTO;

function carregarPreferenciasSalvas() {
  try {
    if (typeof localStorage === "undefined") return;
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (
      d?.dificuldade === DIFICULDADE_FACIL ||
      d?.dificuldade === DIFICULDADE_MEDIA ||
      d?.dificuldade === DIFICULDADE_DIFICIL
    ) {
      dificuldadeSessao = d.dificuldade;
    }
    if (
      d?.tecladoVirtualModo === TECLADO_VIRTUAL_AUTO ||
      d?.tecladoVirtualModo === TECLADO_VIRTUAL_SEMPRE ||
      d?.tecladoVirtualModo === TECLADO_VIRTUAL_OCULTO
    ) {
      tecladoVirtualModo = d.tecladoVirtualModo;
    }
  } catch {
    /* ignore storage errors */
  }
}

function salvarPreferencias() {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify({
        dificuldade: dificuldadeSessao,
        tecladoVirtualModo,
      }),
    );
  } catch {
    /* ignore storage errors */
  }
}

carregarPreferenciasSalvas();

/**
 * @returns {typeof DIFICULDADE_FACIL | typeof DIFICULDADE_MEDIA | typeof DIFICULDADE_DIFICIL}
 */
export function getDificuldadeSessao() {
  return dificuldadeSessao;
}

/**
 * @param {string} v
 */
export function setDificuldadeSessao(v) {
  if (v === DIFICULDADE_FACIL || v === DIFICULDADE_MEDIA || v === DIFICULDADE_DIFICIL) {
    dificuldadeSessao = v;
    salvarPreferencias();
  }
}

/**
 * @returns {typeof TECLADO_VIRTUAL_AUTO | typeof TECLADO_VIRTUAL_SEMPRE | typeof TECLADO_VIRTUAL_OCULTO}
 */
export function getTecladoVirtualModo() {
  return tecladoVirtualModo;
}

/**
 * @param {string} v
 */
export function setTecladoVirtualModo(v) {
  if (
    v === TECLADO_VIRTUAL_AUTO ||
    v === TECLADO_VIRTUAL_SEMPRE ||
    v === TECLADO_VIRTUAL_OCULTO
  ) {
    tecladoVirtualModo = v;
    salvarPreferencias();
  }
}

/**
 * Detecta se o dispositivo tem tela sensível ao toque (celular/tablet).
 */
export function isDispositivoTouch() {
  if (typeof window === "undefined") return false;
  const coarse = Boolean(window.matchMedia?.("(pointer: coarse)")?.matches);
  const touchPoints = typeof navigator !== "undefined" && (navigator.maxTouchPoints ?? 0) > 0;
  const narrowMobile = window.innerWidth <= 768;
  return coarse || touchPoints || narrowMobile;
}

/**
 * Indica se o teclado QWERTY na tela deve ser exibido durante o QTE.
 */
export function deveMostrarTecladoVirtualQte() {
  if (tecladoVirtualModo === TECLADO_VIRTUAL_SEMPRE) return true;
  if (tecladoVirtualModo === TECLADO_VIRTUAL_OCULTO) return false;
  return isDispositivoTouch();
}

/**
 * Multiplicador no tempo de cada letra e na contagem 3–2–1 dos QTE.
 * Acima de 1 = mais tempo = mais fácil; abaixo de 1 = mais difícil.
 * Média = 1 (comportamento atual). Fácil/difícil = ±25 % em relação à média.
 */
export function multiplicadorTempoQtePorDificuldade() {
  switch (dificuldadeSessao) {
    case DIFICULDADE_FACIL:
      return 1.25;
    case DIFICULDADE_DIFICIL:
      return 0.75;
    default:
      return 1;
  }
}
