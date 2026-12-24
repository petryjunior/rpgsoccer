/**
 * Copa da Via Láctea: torneio mata-mata real com 8 seleções (Quartas → Semi → Final),
 * elencos completos de 23 jogadores (11 titulares + 12 reservas) e partidas no motor principal.
 */

import { POSITIONS } from "./constants.js";
import { SELECOES } from "./national-teams.js";
import { criarRng, forcaMediaSelecao, simularResultadoEliminatorioCopaCpu } from "./world-cup.js";

/** @param {string} bg1 @param {string} bg2 @param {string} symbol */
function svgBandeiraPlaneta(bg1, bg2, symbol) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="60" height="40" rx="4" fill="url(#g)"/><text x="30" y="27" text-anchor="middle" font-size="20">${symbol}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const PLANETAS_ALIEN = [
  {
    id: "xylos",
    nome: "Xylos-9",
    sigla: "XYL",
    flag: svgBandeiraPlaneta("#3b0764", "#0891b2", "👽"),
    forcaBase: 73,
    prefixos: ["Zor", "Vex", "Krag", "Nyx", "Quor", "Taz", "Brix", "Xan", "Lur", "Drak", "Mev", "Orr"],
    sufixos: ["ax", "on", "ir", "ul", "en", "ok", "is", "ar"],
  },
  {
    id: "marte",
    nome: "Cometas de Marte",
    sigla: "MAR",
    flag: svgBandeiraPlaneta("#7f1d1d", "#ea580c", "☄️"),
    forcaBase: 75,
    prefixos: ["Pyr", "Sol", "Ign", "Rub", "Vulk", "Ares", "Krim", "Flar", "Cind", "Torn", "Mag", "Brz"],
    sufixos: ["os", "ix", "an", "or", "um", "ek", "ar", "el"],
  },
  {
    id: "saturno",
    nome: "Império de Saturno",
    sigla: "SAT",
    flag: svgBandeiraPlaneta("#713f12", "#ca8a04", "🪐"),
    forcaBase: 72,
    prefixos: ["Anel", "Kron", "Tit", "Orb", "Hal", "Rhea", "Dion", "Teth", "Enc", "Mim", "Iap", "Pho"],
    sufixos: ["us", "on", "ia", "or", "is", "an", "ex", "um"],
  },
  {
    id: "netuno",
    nome: "Abismo de Netuno",
    sigla: "NET",
    flag: svgBandeiraPlaneta("#1e3a8a", "#0284c7", "🐙"),
    forcaBase: 74,
    prefixos: ["Krak", "Naut", "Trit", "Aby", "Pel", "Thal", "Cor", "Mael", "Hyd", "Cep", "Ond", "Mar"],
    sufixos: ["en", "is", "or", "ax", "ul", "on", "ir", "as"],
  },
  {
    id: "andromeda",
    nome: "Nova Andrômeda",
    sigla: "AND",
    flag: svgBandeiraPlaneta("#4c1d95", "#c026d3", "🌟"),
    forcaBase: 79,
    prefixos: ["Ast", "Neb", "Pul", "Quas", "Lum", "Cel", "Vega", "Syr", "Lyra", "Ori", "Cos", "Nov"],
    sufixos: ["ar", "is", "on", "el", "ux", "ia", "or", "an"],
  },
  {
    id: "ciborgue",
    nome: "Ciborgues-7",
    sigla: "CYB",
    flag: svgBandeiraPlaneta("#0f172a", "#10b981", "🤖"),
    forcaBase: 76,
    prefixos: ["MK", "TX", "RX", "VX", "ZX", "AX", "NX", "QX", "PX", "KX", "BX", "DX"],
    sufixos: ["-01", "-07", "-09", "-10", "-42", "-88", "-99", "-X"],
  },
  {
    id: "lua",
    nome: "Lua Sombria",
    sigla: "LUA",
    flag: svgBandeiraPlaneta("#1e293b", "#64748b", "🌑"),
    forcaBase: 69,
    prefixos: ["Selen", "Umbr", "Crat", "Noct", "Ecl", "Pen", "Lun", "Apo", "Per", "Mare", "Somb", "Vaz"],
    sufixos: ["is", "or", "um", "en", "ar", "ix", "on", "al"],
  },
];

/**
 * Monta o elenco completo de 23 craques da Seleção da Terra (11 titulares + 12 reservas)
 * puxando os melhores jogadores reais de todas as seleções do jogo.
 */
export function montarElencoSelecaoDaTerra() {
  const todos = [];
  for (const s of SELECOES) {
    for (const j of s.titulares ?? []) {
      todos.push({ ...j, paisOrigem: s.sigla });
    }
  }
  const byPos = (pos) =>
    todos
      .filter((j) => j.posicao === pos)
      .sort((a, b) => b.ataque + b.defesa - (a.ataque + a.defesa));

  const gols = byPos(POSITIONS.GOLEIRO);
  const zags = byPos(POSITIONS.ZAGUEIRO);
  const meis = byPos(POSITIONS.MEIA);
  const atas = byPos(POSITIONS.ATACANTE);

  const clone = (j, idx, tag) => ({
    id: `terra-${tag}-${idx}`,
    nome: `${j.nome} (${j.paisOrigem})`,
    posicao: j.posicao,
    ataque: j.ataque,
    defesa: j.defesa,
  });

  // 1-4-3-3 titulares (11)
  const titulares = [
    clone(gols[0], 0, "t"),
    ...zags.slice(0, 4).map((j, i) => clone(j, i + 1, "t")),
    ...meis.slice(0, 3).map((j, i) => clone(j, i + 5, "t")),
    ...atas.slice(0, 3).map((j, i) => clone(j, i + 8, "t")),
  ];

  // 12 reservas (2 GOL, 4 ZAG, 3 MEI, 3 ATA)
  const reservas = [
    ...gols.slice(1, 3).map((j, i) => clone(j, i, "r")),
    ...zags.slice(4, 8).map((j, i) => clone(j, i + 2, "r")),
    ...meis.slice(3, 6).map((j, i) => clone(j, i + 6, "r")),
    ...atas.slice(3, 6).map((j, i) => clone(j, i + 9, "r")),
  ];

  return {
    id: "terra",
    nome: "Seleção da Terra",
    sigla: "TER",
    flag: svgBandeiraPlaneta("#064e3b", "#0284c7", "🌍"),
    titulares,
    reservas,
  };
}

/**
 * Gera um elenco completo de 23 alienígenas (11 titulares + 12 reservas) para um planeta.
 */
function gerarElencoPlanetaAlien(planeta, rng) {
  const clamp = (v) => Math.max(18, Math.min(96, Math.round(v)));
  let seq = 0;

  function criarJogador(pos, ehTitular) {
    seq++;
    const p = planeta.prefixos[Math.floor(rng() * planeta.prefixos.length)];
    const s = planeta.sufixos[Math.floor(rng() * planeta.sufixos.length)];
    const base = planeta.forcaBase + (ehTitular ? 3 : -4) + (rng() * 10 - 5);
    let ataque = base;
    let defesa = base;
    if (pos === POSITIONS.GOLEIRO) {
      ataque = 22 + rng() * 12;
      defesa = base + 8;
    } else if (pos === POSITIONS.ZAGUEIRO) {
      ataque = base - 14;
      defesa = base + 7;
    } else if (pos === POSITIONS.MEIA) {
      ataque = base + 2;
      defesa = base + 1;
    } else if (pos === POSITIONS.ATACANTE) {
      ataque = base + 9;
      defesa = base - 16;
    }
    return {
      id: `${planeta.id}-${ehTitular ? "t" : "r"}-${seq}`,
      nome: `${p}${s}`,
      posicao: pos,
      ataque: clamp(ataque),
      defesa: clamp(defesa),
    };
  }

  const titulares = [
    criarJogador(POSITIONS.GOLEIRO, true),
    ...Array.from({ length: 4 }, () => criarJogador(POSITIONS.ZAGUEIRO, true)),
    ...Array.from({ length: 3 }, () => criarJogador(POSITIONS.MEIA, true)),
    ...Array.from({ length: 3 }, () => criarJogador(POSITIONS.ATACANTE, true)),
  ];

  const reservas = [
    ...Array.from({ length: 2 }, () => criarJogador(POSITIONS.GOLEIRO, false)),
    ...Array.from({ length: 4 }, () => criarJogador(POSITIONS.ZAGUEIRO, false)),
    ...Array.from({ length: 3 }, () => criarJogador(POSITIONS.MEIA, false)),
    ...Array.from({ length: 3 }, () => criarJogador(POSITIONS.ATACANTE, false)),
  ];

  return {
    id: planeta.id,
    nome: planeta.nome,
    sigla: planeta.sigla,
    flag: planeta.flag,
    titulares,
    reservas,
  };
}

/**
 * Cria uma nova edição completa da Copa da Via Láctea (Quartas → Semi → Final).
 */
export function criarEstadoCopaViaLactea(seed = Date.now() >>> 0) {
  const rng = criarRng(seed);
  const terra = montarElencoSelecaoDaTerra();
  const aliens = PLANETAS_ALIEN.map((p) => gerarElencoPlanetaAlien(p, rng));
  // Embaralha ordem dos 7 alienígenas na chave
  for (let i = aliens.length - 1; i > 0; i--) {
    const k = Math.floor(rng() * (i + 1));
    [aliens[i], aliens[k]] = [aliens[k], aliens[i]];
  }

  /** @type {Record<string, ReturnType<typeof montarElencoSelecaoDaTerra>>} */
  const timesPorId = { terra };
  for (const a of aliens) timesPorId[a.id] = a;

  const quartas = [
    { homeId: "terra", awayId: aliens[0].id, gh: null, ga: null, penGh: null, penGa: null, winnerId: null },
    { homeId: aliens[1].id, awayId: aliens[2].id, gh: null, ga: null, penGh: null, penGa: null, winnerId: null },
    { homeId: aliens[3].id, awayId: aliens[4].id, gh: null, ga: null, penGh: null, penGa: null, winnerId: null },
    { homeId: aliens[5].id, awayId: aliens[6].id, gh: null, ga: null, penGh: null, penGa: null, winnerId: null },
  ];

  return {
    seed,
    rng,
    timesPorId,
    fase: /** @type {'quartas' | 'semi' | 'final' | 'fim'} */ ("quartas"),
    quartas,
    semi: /** @type {typeof quartas | null} */ (null),
    final: /** @type {typeof quartas | null} */ (null),
    campeaoId: /** @type {string | null} */ (null),
    terraEliminada: false,
  };
}

/**
 * Simula todos os jogos CPU × CPU pendentes da fase atual da Copa da Via Láctea.
 */
export function simularCpuFaseCopaGalaxia(est, simularTerraTambem = false) {
  const lista =
    est.fase === "quartas" ? est.quartas : est.fase === "semi" ? est.semi : est.final;
  if (!lista) return;
  for (const j of lista) {
    if (j.winnerId) continue;
    const envolveTerra = j.homeId === "terra" || j.awayId === "terra";
    if (envolveTerra && !simularTerraTambem) continue;
    const fH = forcaMediaSelecao(est.timesPorId[j.homeId]);
    const fA = forcaMediaSelecao(est.timesPorId[j.awayId]);
    const r = simularResultadoEliminatorioCopaCpu(fH, fA, est.rng);
    j.gh = r.gh;
    j.ga = r.ga;
    j.penGh = r.penGh ?? null;
    j.penGa = r.penGa ?? null;
    j.winnerId = r.winnerIsHome ? j.homeId : j.awayId;
  }
}

/**
 * Avança a chave quando todos os jogos da fase atual terminaram.
 */
export function avancarFaseCopaGalaxia(est) {
  if (est.fase === "quartas" && est.quartas.every((j) => j.winnerId)) {
    const w = est.quartas.map((j) => j.winnerId);
    est.semi = [
      { homeId: w[0], awayId: w[1], gh: null, ga: null, penGh: null, penGa: null, winnerId: null },
      { homeId: w[2], awayId: w[3], gh: null, ga: null, penGh: null, penGa: null, winnerId: null },
    ];
    est.fase = "semi";
    if (!w.includes("terra")) {
      est.terraEliminada = true;
      simularCpuFaseCopaGalaxia(est, true);
      avancarFaseCopaGalaxia(est);
    }
    return;
  }
  if (est.fase === "semi" && est.semi && est.semi.every((j) => j.winnerId)) {
    const w = est.semi.map((j) => j.winnerId);
    est.final = [
      { homeId: w[0], awayId: w[1], gh: null, ga: null, penGh: null, penGa: null, winnerId: null },
    ];
    est.fase = "final";
    if (!w.includes("terra")) {
      est.terraEliminada = true;
      simularCpuFaseCopaGalaxia(est, true);
      avancarFaseCopaGalaxia(est);
    }
    return;
  }
  if (est.fase === "final" && est.final && est.final.every((j) => j.winnerId)) {
    est.campeaoId = est.final[0].winnerId;
    if (est.campeaoId !== "terra") est.terraEliminada = true;
    est.fase = "fim";
  }
}

/** Retorna o jogo atual pendente da Terra na fase atual, ou null. */
export function jogoAtualTerraCopaGalaxia(est) {
  const lista =
    est.fase === "quartas" ? est.quartas : est.fase === "semi" ? est.semi : est.final;
  if (!lista) return null;
  return lista.find((j) => !j.winnerId && (j.homeId === "terra" || j.awayId === "terra")) ?? null;
}
