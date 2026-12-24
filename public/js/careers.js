/**
 * Demissão de técnico, propostas de seleções em crise e carreiras alternativas
 * (Chef de Cozinha & Motorista de App) com progressão própria e ofertas de retorno.
 */

import { SELECOES } from "./national-teams.js";
import {
  linhasRankingFifaOrdenadas,
  criarRankingFifaInicialTodos,
} from "./campaign-fifa-ranking.js";

const CAREER_PROGRESS_KEY = "qwerty-football-alt-careers-v1";

/**
 * @typedef {{
 *   chef: { nivel: number, xp: number, dinheiro: number, pratosServidos: number, melhorSequencia: number },
 *   uber: { nivel: number, xp: number, dinheiro: number, corridas: number, nota: number },
 * }} ProgressoCarreirasAlt
 */

const CHEF_NIVEIS = [
  "Ajudante de Cozinha",
  "Chapeiro",
  "Cozinheiro",
  "Subchef",
  "Chef Executivo",
  "Chef Estrela Michelin",
];

const UBER_NIVEIS = [
  "Motorista Novato",
  "Motorista 5 Estrelas",
  "Motorista Comfort",
  "Motorista Black",
  "Rei da Madrugada",
  "Lenda do Asfalto",
];

/** @type {readonly { nome: string, icone: string, letras: number, pagamento: number }[]} */
export const PRATOS_CHEF = [
  { nome: "Pão na chapa", icone: "🥖", letras: 3, pagamento: 28 },
  { nome: "PF de picanha", icone: "🥩", letras: 4, pagamento: 55 },
  { nome: "Moqueca baiana", icone: "🍲", letras: 4, pagamento: 68 },
  { nome: "Feijoada completa", icone: "🍛", letras: 5, pagamento: 82 },
  { nome: "Risoto de funghi", icone: "🍄", letras: 4, pagamento: 74 },
  { nome: "Hambúrguer artesanal", icone: "🍔", letras: 3, pagamento: 46 },
  { nome: "Lasanha bolonhesa", icone: "🍝", letras: 4, pagamento: 62 },
  { nome: "Pudim sem furinhos", icone: "🍮", letras: 5, pagamento: 90 },
  { nome: "Coxinha de catupiry", icone: "🥟", letras: 3, pagamento: 32 },
  { nome: "Salmão grelhado", icone: "🐟", letras: 4, pagamento: 78 },
];

/** @type {readonly { texto: string, icone: string, pagamento: number }[]} */
export const EVENTOS_UBER = [
  { texto: "Sinal fechando — freie rápido!", icone: "🚦", pagamento: 18 },
  { texto: "Motoboy cortou pela direita!", icone: "🏍️", pagamento: 24 },
  { texto: "Buraco gigante na pista!", icone: "🕳️", pagamento: 20 },
  { texto: "Radar de 60 km/h logo à frente!", icone: "📸", pagamento: 22 },
  { texto: "Passageiro pediu para aumentar o ar!", icone: "❄️", pagamento: 16 },
  { texto: "Atalho livre na avenida — acelere!", icone: "🛣️", pagamento: 28 },
  { texto: "Pedestre atravessando fora da faixa!", icone: "🚶", pagamento: 25 },
  { texto: "Entrega VIP no aeroporto!", icone: "✈️", pagamento: 42 },
  { texto: "Chuva forte — limpe o para-brisa!", icone: "🌧️", pagamento: 21 },
  { texto: "Rotatória lotada — entre na brecha!", icone: "🔄", pagamento: 26 },
];

/** @returns {ProgressoCarreirasAlt} */
export function carregarProgressoCarreirasAlt() {
  const padrao = {
    chef: { nivel: 0, xp: 0, dinheiro: 0, pratosServidos: 0, melhorSequencia: 0 },
    uber: { nivel: 0, xp: 0, dinheiro: 0, corridas: 0, nota: 4.8 },
  };
  try {
    if (typeof localStorage === "undefined") return padrao;
    const raw = localStorage.getItem(CAREER_PROGRESS_KEY);
    if (!raw) return padrao;
    const d = JSON.parse(raw);
    return {
      chef: { ...padrao.chef, ...(d?.chef ?? {}) },
      uber: { ...padrao.uber, ...(d?.uber ?? {}) },
    };
  } catch {
    return padrao;
  }
}

/** @param {ProgressoCarreirasAlt} prog */
export function salvarProgressoCarreirasAlt(prog) {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(CAREER_PROGRESS_KEY, JSON.stringify(prog));
  } catch {
    /* ignore */
  }
}

export function tituloNivelChef(nivel) {
  return CHEF_NIVEIS[Math.max(0, Math.min(CHEF_NIVEIS.length - 1, nivel))];
}

export function tituloNivelUber(nivel) {
  return UBER_NIVEIS[Math.max(0, Math.min(UBER_NIVEIS.length - 1, nivel))];
}

/**
 * Atualiza a confiança da diretoria (0–100) após uma partida da campanha,
 * comparando o resultado com o que se esperava pelo Ranking FIFA.
 *
 * @param {number} confiancaAtual
 * @param {number} ptsHumano pontos FIFA da sua seleção
 * @param {number} ptsAdv pontos FIFA do adversário
 * @param {number} golsHum
 * @param {number} golsAdv
 * @returns {{ novaConfianca: number, delta: number }}
 */
export function atualizarConfiancaDiretoria(
  confiancaAtual,
  ptsHumano,
  ptsAdv,
  golsHum,
  golsAdv,
) {
  const diff = (ptsHumano ?? 1400) - (ptsAdv ?? 1400);
  const favoritoForte = diff > 140;
  const azarao = diff < -140;

  let delta = 0;
  if (golsHum > golsAdv) {
    delta = azarao ? 12 : favoritoForte ? 4 : 7;
  } else if (golsHum === golsAdv) {
    delta = favoritoForte ? -9 : azarao ? 4 : -1;
  } else {
    delta = favoritoForte ? -20 : azarao ? -5 : -12;
  }

  const novaConfianca = Math.max(0, Math.min(100, Math.round((confiancaAtual ?? 75) + delta)));
  return { novaConfianca, delta };
}

/**
 * Gera 3 vagas abertas apenas de seleções em má fase (abaixo das expectativas).
 * @param {string | null | undefined} selecaoAtualId
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido | null} estadoCampanha
 * @param {() => number} [rng]
 */
export function gerarVagasSelecoesEmCrise(selecaoAtualId, estadoCampanha, rng = Math.random) {
  const motivos = [
    "Torcida pediu a cabeça do técnico após sequência ruim.",
    "Caiu no Ranking FIFA e a federação quer renovação.",
    "Resultados recentes ficaram bem abaixo da meta.",
    "Crise no vestiário abriu vaga imediata no comando.",
    "Eliminação precoce custou o cargo do treinador anterior.",
  ];

  /** @type {{ id: string, pos: number, pontos: number }[]} */
  let ranking;
  if (estadoCampanha?.campanhaFifaRanking) {
    ranking = linhasRankingFifaOrdenadas(estadoCampanha).map((r, i) => ({
      id: r.id,
      pos: i + 1,
      pontos: r.pontos,
    }));
  } else {
    const base = criarRankingFifaInicialTodos();
    ranking = SELECOES.map((s) => ({ id: s.id, pontos: base[s.id] ?? 800 }))
      .sort((a, b) => b.pontos - a.pontos)
      .map((r, i) => ({ id: r.id, pos: i + 1, pontos: r.pontos }));
  }

  // Seleções fora do top 6 e fora da última colocação absoluta, excluindo a seleção atual
  const candidatas = ranking.filter((r) => r.id !== selecaoAtualId && r.pos >= 8 && r.pos <= 78);
  const pool = [...candidatas];
  /** @type {{ id: string, nome: string, iso: string, rankPos: number, motivo: string }[]} */
  const vagas = [];

  for (let k = 0; k < 3 && pool.length > 0; k++) {
    const idx = Math.floor(rng() * pool.length);
    const pick = pool.splice(idx, 1)[0];
    const meta = SELECOES.find((s) => s.id === pick.id);
    if (!meta) continue;
    vagas.push({
      id: meta.id,
      nome: meta.nome,
      iso: meta.iso,
      rankPos: pick.pos,
      motivo: motivos[Math.floor(rng() * motivos.length)],
    });
  }
  return vagas;
}

/** Sorteia uma letra A–Z aleatória. */
export function sortearLetraCarreira(rng = Math.random) {
  return String.fromCharCode(65 + Math.floor(rng() * 26));
}
