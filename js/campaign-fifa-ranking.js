/**
 * Ranking FIFA (modo Campanha): base de referência ~maio/2026 + evolução estilo elo com pesos por competição.
 */

import { SELECOES, elencoDaSelecao } from "./national-teams.js";
import { forcaMediaSelecao } from "./world-cup.js";

/** Ordem descendente (~melhor antes), referência FIFA ~maio/2026 usando os IDs reais de `SELECOES`. */
const FIFA_HAND_MAI2026 = [
  "arg",
  "esp",
  "fra",
  "ing",
  "bra",
  "por",
  "ned",
  "bel",
  "ale",
  "ita",
  "cro",
  "uru",
  "col",
  "mar",
  "jpn",
  "usa",
  "mex",
  "sen",
  "che",
  "den",
  "irn",
  "aut",
  "kor",
  "ecu",
  "aus",
  "ukr",
  "tur",
  "swe",
  "wal",
  "can",
  "srb",
  "egy",
  "pol",
  "hun",
  "nor",
  "cze",
  "pan",
  "alg",
  "civ",
  "nga",
  "rou",
  "sco",
  "gre",
  "svk",
  "par",
  "ven",
  "per",
  "tun",
  "cmr",
  "chi",
  "crc",
  "qat",
  "svn",
  "ksa",
  "rsa",
  "irq",
  "uzb",
  "mli",
  "gha",
  "jam",
  "uae",
  "nzl",
];

/** Escalamento ~FIFA Ranking (antecipado “we” esperado). */
const RATING_DIVISOR = 600;
/**
 * Mesma ideia dos “K” típicos de ranking internacional: mudanças pequenas por jogo (~1–35 pts).
 * O peso por competição atua só como um multiplicador fracionário (≈ 0,7– 2).
 */
const K_BASE = 20;

/** @returns {string[]} todas as seleções do jogo, ordem inicial FIFA (melhor primeiro). */
export function buildOrdemRankingInicialCompleta() {
  const validIds = new Set(SELECOES.map((s) => s.id));
  const hand = FIFA_HAND_MAI2026.filter((id) => validIds.has(id));
  const seen = new Set(hand);
  const restIds = SELECOES.map((s) => s.id)
    .filter((id) => !seen.has(id))
    .sort((a, b) => {
      const fa = forcaMediaSelecao(elencoDaSelecao(a));
      const fb = forcaMediaSelecao(elencoDaSelecao(b));
      if (fb !== fa) return fb - fa;
      return a.localeCompare(b, "pt-BR");
    });
  return [...hand, ...restIds];
}

/** @returns {Record<string, number>} pontos por id (escala tipo FIFA ~750–2020). */
export function criarRankingFifaInicialTodos() {
  const ordem = buildOrdemRankingInicialCompleta();
  const n = ordem.length || 1;
  const topo = 2010;
  const fundo = 760;
  /** @type {Record<string, number>} */
  const out = {};
  for (let i = 0; i < ordem.length; i++) {
    const t = n > 1 ? i / (n - 1) : 0;
    out[ordem[i]] = Math.round(topo - t * (topo - fundo));
  }
  for (const s of SELECOES) {
    if (out[s.id] == null) out[s.id] = fundo - 40;
  }
  return out;
}

/**
 * Multiplicador de impacto (~importância relativa das competições), comparável à ordem de grandeza FIFA.
 * Vale ~0.7× (amistoso) a ~2.1× (mata-mata de Copa forte). Mantém saltos pontuais pequenos (K_BASE = 20).
 * @param {import('./campaign-calendar.js').TipoEventoCampanha | string | undefined} tipo
 * @param {{ continentalKo?: boolean, copaElim?: boolean, copaFase?: string | null }} opts
 */
export function importanciaPartidaRankingFifa(tipo, opts) {
  opts = opts ?? {};
  if (tipo === "amistoso") return 0.78;
  if (tipo === "eliminatorias_copa") return 1.06;
  if (tipo === "torneio_continental") {
    return opts.continentalKo ? 1.42 : 1.22;
  }
  if (tipo === "copa_mundial" || tipo === "copa_mundial_grupos") {
    return 1.36;
  }
  if (tipo === "copa_mundial_mata") {
    const f = opts.copaFase ?? "";
    if (f === "semi" || f === "final") return 2.05;
    if (f === "quartas") return 1.82;
    if (f === "oitavas") return 1.65;
    if (f === "r32") return 1.55;
    return 1.45;
  }
  return 0.72;
}

/**
 * Probabilidade de vitória esperada (~logística elo) para o mandante.
 * Campo neutro: `bonusCasa = 0` (continental / WC / amistoso costuma ser itinerante).
 */
function probabilidadeVitóriaEsperada(ra, rb, neutral) {
  const adj = neutral ? ra : ra + 45;
  return 1 / (1 + 10 ** ((rb - adj) / RATING_DIVISOR));
}

/**
 * Influência discreta dos gols (~“gols convertidos”), sem inflacionar deltas.
 * @param {number} gh
 * @param {number} ga
 */
function fatorMargemGols(gh, ga) {
  const margin = Math.min(7, Math.abs(gh - ga));
  return Math.min(1.12, 1 + margin * 0.022);
}

/** Mantém valores numa faixa plausível (evita outliers numéricos). */
function limitarPontuacaoRankeamento(x) {
  if (!Number.isFinite(x)) return 1200;
  return Math.round(Math.min(2700, Math.max(380, x)) * 100) / 100;
}

/**
 * @typedef {{
 *   tipo: string,
 *   continentalKo?: boolean,
 *   copaElim?: boolean,
 *   copaFase?: string | null,
 *   campoNeutro?: boolean,
 *   penGh?: number,
 *   penGa?: number,
 *   winnerId?: string | null,
 * }} RankingCtx
 */

/**
 * Atualiza `estado.campanhaFifaRanking` por um confronto já concluído.
 * `homeId` marca o slot “mandante” (usado apenas para esperança; `campoNeutro` zera home advantage).
 *
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {string} homeId
 * @param {string} awayId
 * @param {number} gh gols casa
 * @param {number} ga gols visitante
 * @param {RankingCtx | string} tipoOuCtx objeto com `tipo` ou string legacy
 */
export function aplicarRankingFifaAposPartidaCampanha(
  estado,
  homeId,
  awayId,
  gh,
  ga,
  tipoOuCtx,
) {
  if (!homeId || !awayId || homeId === awayId || !Number.isFinite(gh) || !Number.isFinite(ga)) return;
  const tab = estado.campanhaFifaRanking;
  if (!tab || typeof tab !== "object") return;

  /** @type {RankingCtx} */
  const ctx = typeof tipoOuCtx === "string" ? { tipo: tipoOuCtx } : tipoOuCtx;
  const importante = importanciaPartidaRankingFifa(ctx.tipo, {
    continentalKo: ctx.continentalKo,
    copaElim: ctx.copaElim,
    copaFase: ctx.copaFase,
  });
  const neutral = Boolean(ctx.campoNeutro);

  /** @returns {number} */
  function rOf(id) {
    const x = tab[id];
    return typeof x === "number" && Number.isFinite(x) ? x : 1200;
  }

  let ra = rOf(homeId);
  let rb = rOf(awayId);
  const wa = probabilidadeVitóriaEsperada(ra, rb, neutral);
  const wb = 1 - wa;

  /**
   * Resultado Elo (regra FIFA):
   * - Vitória no tempo normal/prorrogação: 1 vs 0
   * - Empate: 0.5 vs 0.5
   * - Decisão por pênaltis: vencedor 0.75, perdedor 0.5
   */
  /** @type {number} */
  let sa;
  /** @type {number} */
  let sb;
  if (gh > ga) {
    sa = 1;
    sb = 0;
  } else if (gh < ga) {
    sa = 0;
    sb = 1;
  } else {
    const temPen =
      typeof ctx.penGh === "number" &&
      typeof ctx.penGa === "number" &&
      ctx.penGh !== ctx.penGa;
    if (temPen) {
      const homeVencePen = /** @type {number} */ (ctx.penGh) > /** @type {number} */ (ctx.penGa);
      sa = homeVencePen ? 0.75 : 0.5;
      sb = homeVencePen ? 0.5 : 0.75;
    } else if (ctx.winnerId === homeId) {
      sa = 0.75;
      sb = 0.5;
    } else if (ctx.winnerId === awayId) {
      sa = 0.5;
      sb = 0.75;
    } else {
      sa = 0.5;
      sb = 0.5;
    }
  }

  const gFac = fatorMargemGols(gh, ga);

  /** @type {number} */
  let multImp = importante;
  if (!Number.isFinite(multImp)) multImp = 1;
  else multImp = Math.min(3, Math.max(0.65, multImp));

  let dHome = K_BASE * multImp * gFac * (sa - wa);
  let dAway = K_BASE * multImp * gFac * (sb - wb);

  /** Regra oficial FIFA: no mata-mata da Copa do Mundo, quem perde não perde pontos. */
  if (ctx.copaElim) {
    if (dHome < 0) dHome = 0;
    if (dAway < 0) dAway = 0;
  }

  tab[homeId] = limitarPontuacaoRankeamento(ra + dHome);
  tab[awayId] = limitarPontuacaoRankeamento(rb + dAway);
}

/** Garante tabela inicial + quaisquer ids novos. */
export function garantirCampanhaFifaRankingNoEstado(
  estado,
  /** @type {readonly string[] | null} */ todosIdsSelecoes,
) {
  if (!estado.campanhaFifaRanking || typeof estado.campanhaFifaRanking !== "object") {
    estado.campanhaFifaRanking = criarRankingFifaInicialTodos();
  }
  const idsUsar =
    Array.isArray(todosIdsSelecoes) && todosIdsSelecoes.length
      ? todosIdsSelecoes
      : SELECOES.map((s) => s.id);
  /** @type {Record<string, number> | null} */
  let baseIni = null;
  for (const id of idsUsar) {
    if (estado.campanhaFifaRanking[id] == null) {
      if (!baseIni) baseIni = criarRankingFifaInicialTodos();
      estado.campanhaFifaRanking[id] = baseIni[id] ?? 740;
    }
  }
}

/**
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {import('./campaign-calendar.js').EventoCampanha} ev
 * @param {string} selecaoHumanoId
 * @param {number} golsHumano vista “eu vs adversário”
 * @param {number} golsAdversario
 */
export function aplicarRankingFifaAposEventoCalendarioCampanha(
  estado,
  ev,
  selecaoHumanoId,
  golsHumano,
  golsAdversario,
) {
  if (!ev.adversarioId) return;
  garantirCampanhaFifaRankingNoEstado(estado, null);

  let humCasa;
  if (ev.campanhaHumanoCasa === true) humCasa = true;
  else if (ev.campanhaHumanoCasa === false) humCasa = false;
  else if (ev.campanhaParHome) humCasa = ev.campanhaParHome === selecaoHumanoId;
  else humCasa = true;

  const homeId = humCasa ? selecaoHumanoId : ev.adversarioId;
  const awayId = humCasa ? ev.adversarioId : selecaoHumanoId;
  const gh = humCasa ? golsHumano : golsAdversario;
  const ga = humCasa ? golsAdversario : golsHumano;

  aplicarRankingFifaAposPartidaCampanha(estado, homeId, awayId, gh, ga, {
    tipo: ev.tipo,
    continentalKo: Boolean(ev.campanhaKoSlot),
    campoNeutro: true,
  });
}

/**
 * Importa da Copa (modo campanha) todos os resultados de grupo + chave salva em `eliminatoria`.
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {object} copaEstado `copaEstado` do main
 */
export function aplicarRankingFifaAposCopaCampanhaNoEstado(estado, copaEstado) {
  if (!copaEstado?.grupos || !estado) return;
  garantirCampanhaFifaRankingNoEstado(estado, null);

  const anoCopa = Number(
    copaEstado.anoCopaCampanha ?? estado.anoCalendario ?? 2030,
  );
  if (!Array.isArray(estado.campanhaFifaRankingCopasAplicadas)) {
    estado.campanhaFifaRankingCopasAplicadas = [];
  }
  if (estado.campanhaFifaRankingCopasAplicadas.includes(anoCopa)) {
    return;
  }
  estado.campanhaFifaRankingCopasAplicadas.push(anoCopa);

  /** Grupos completos registrados nas tabelas. */
  const letras = Object.keys(copaEstado.partidasPorGrupo ?? {}).sort();
  for (const L of letras) {
    const lista = copaEstado.partidasPorGrupo[L];
    if (!lista) continue;
    for (const p of lista) {
      if (p.gh < 0 || p.ga < 0) continue;
      aplicarRankingFifaAposPartidaCampanha(estado, p.home, p.away, p.gh, p.ga, {
        tipo: "copa_mundial_grupos",
        campoNeutro: true,
      });
    }
  }

  /** Chave até a final guardada quando o jogador conclui. */
  const e = copaEstado.eliminatoria;
  if (!e) return;

  /** @param {{ homeId?: string, awayId?: string, gh?: number, ga?: number, penGh?: number, penGa?: number, winnerId?: string | null, fase?: string }[]} arr */
  function processarLista(arr, fLabel) {
    if (!arr) return;
    for (const j of arr) {
      if (
        !j.homeId ||
        !j.awayId ||
        typeof j.gh !== "number" ||
        typeof j.ga !== "number"
      )
        continue;
      if (j.gh < 0 || j.ga < 0) continue;
      aplicarRankingFifaAposPartidaCampanha(estado, j.homeId, j.awayId, j.gh, j.ga, {
        tipo: "copa_mundial_mata",
        copaElim: true,
        copaFase: /** @type {string} */ (fLabel),
        campoNeutro: true,
        penGh: j.penGh,
        penGa: j.penGa,
        winnerId: typeof j.winnerId === "string" ? j.winnerId : null,
      });
    }
  }

  processarLista(e.r32, "r32");
  processarLista(e.oitavas, "oitavas");
  processarLista(e.quartas, "quartas");
  processarLista(e.semi, "semi");
  processarLista(e.final, "final");
}

/**
 * Lista ordenada para UI: `#pos, seleçãoId, pontos`.
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 */
export function linhasRankingFifaOrdenadas(estado) {
  garantirCampanhaFifaRankingNoEstado(estado, null);
  const tab = estado.campanhaFifaRanking ?? {};
  return SELECOES.map((s) => ({
    id: s.id,
    pontos:
      typeof tab[s.id] === "number" && Number.isFinite(tab[s.id])
        ? Math.round(tab[s.id] * 10) / 10
        : 0,
  })).sort((a, b) => b.pontos - a.pontos || a.id.localeCompare(b.id, "pt-BR"));
}
