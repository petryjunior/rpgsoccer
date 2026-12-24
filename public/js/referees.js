/**
 * Árbitros nomeados com estatísticas e tendências de arbitragem.
 * Impactam faltas da CPU, distribuição de cartões amarelos/vermelhos,
 * rigor em pênaltis na área e minutos de acréscimo.
 */

/**
 * @typedef {{
 *   id: string,
 *   nome: string,
 *   pais: string,
 *   iso: string,
 *   estilo: string,
 *   descricao: string,
 *   rigorCartoes: number,
 *   toleranciaFaltas: number,
 *   rigorPenalti: number,
 *   acrescimosBias: number,
 * }} ArbitroPerfil
 */

/** @type {readonly ArbitroPerfil[]} */
export const ARBITROS = [
  {
    id: "mateo-valdes",
    nome: "Mateo Valdés",
    pais: "Espanha",
    iso: "es",
    estilo: "Mão pesada",
    descricao: "Saca o cartão amarelo no primeiro deslize e não hesita em expulsar.",
    rigorCartoes: 92,
    toleranciaFaltas: 24,
    rigorPenalti: 88,
    acrescimosBias: 2,
  },
  {
    id: "darren-knox",
    nome: "Darren Knox",
    pais: "Inglaterra",
    iso: "gb-eng",
    estilo: "Deixa o jogo correr",
    descricao: "Estilo clássico britânico: tolera contato físico e segura os cartões ao máximo.",
    rigorCartoes: 26,
    toleranciaFaltas: 86,
    rigorPenalti: 54,
    acrescimosBias: -1,
  },
  {
    id: "lorenzo-ferrari",
    nome: "Lorenzo Ferrari",
    pais: "Itália",
    iso: "it",
    estilo: "Rigoroso na área",
    descricao: "Obsessivo com puxões e contatos dentro da área; marca muitos pênaltis.",
    rigorCartoes: 78,
    toleranciaFaltas: 42,
    rigorPenalti: 95,
    acrescimosBias: 2,
  },
  {
    id: "facundo-benitez",
    nome: "Facundo Benítez",
    pais: "Argentina",
    iso: "ar",
    estilo: "Disciplinador",
    descricao: "Acostumado a clássicos quentes; controla o jogo no apito e nos cartões.",
    rigorCartoes: 84,
    toleranciaFaltas: 35,
    rigorPenalti: 76,
    acrescimosBias: 3,
  },
  {
    id: "rafael-mendes",
    nome: "Rafael Mendes",
    pais: "Brasil",
    iso: "br",
    estilo: "Picota o jogo",
    descricao: "Marca qualquer falta de meio-campo e costuma dar longos acréscimos.",
    rigorCartoes: 68,
    toleranciaFaltas: 22,
    rigorPenalti: 80,
    acrescimosBias: 4,
  },
  {
    id: "lukas-brenner",
    nome: "Lukas Brenner",
    pais: "Alemanha",
    iso: "de",
    estilo: "Metódico",
    descricao: "Equilibrado e previsível: segue a regra à risca sem exageros.",
    rigorCartoes: 56,
    toleranciaFaltas: 58,
    rigorPenalti: 72,
    acrescimosBias: 0,
  },
  {
    id: "antoine-delacroix",
    nome: "Antoine Delacroix",
    pais: "França",
    iso: "fr",
    estilo: "Equilibrado",
    descricao: "Boa leitura de vantagem e critério estável nos dois tempos.",
    rigorCartoes: 52,
    toleranciaFaltas: 62,
    rigorPenalti: 70,
    acrescimosBias: 1,
  },
  {
    id: "kenji-takahashi",
    nome: "Kenji Takahashi",
    pais: "Japão",
    iso: "jp",
    estilo: "Cronômetro exato",
    descricao: "Limpo, discreto e ágil; quase nunca perde o controle da partida.",
    rigorCartoes: 48,
    toleranciaFaltas: 66,
    rigorPenalti: 68,
    acrescimosBias: 0,
  },
  {
    id: "bakary-diallo",
    nome: "Bakary Diallo",
    pais: "Senegal",
    iso: "sn",
    estilo: "Jogo físico",
    descricao: "Permite divididas duras e exige falta clara para apontar a marca da cal.",
    rigorCartoes: 34,
    toleranciaFaltas: 80,
    rigorPenalti: 58,
    acrescimosBias: 1,
  },
  {
    id: "esteban-morales",
    nome: "Esteban Morales",
    pais: "México",
    iso: "mx",
    estilo: "Teatral e rígido",
    descricao: "Adora ser protagonista: cartões rápidos e muita conversa em campo.",
    rigorCartoes: 88,
    toleranciaFaltas: 30,
    rigorPenalti: 85,
    acrescimosBias: 3,
  },
  {
    id: "pieter-van-dijk",
    nome: "Pieter van Dijk",
    pais: "Holanda",
    iso: "nl",
    estilo: "Fluidez total",
    descricao: "Evita interromper o ritmo da partida; raramente distribui cartões cedo.",
    rigorCartoes: 30,
    toleranciaFaltas: 84,
    rigorPenalti: 62,
    acrescimosBias: -1,
  },
  {
    id: "tomasz-kowalski",
    nome: "Tomasz Kowalski",
    pais: "Polônia",
    iso: "pl",
    estilo: "Firme",
    descricao: "Respeitado pela postura firme; pune entradas atrasadas sem hesitar.",
    rigorCartoes: 72,
    toleranciaFaltas: 48,
    rigorPenalti: 78,
    acrescimosBias: 1,
  },
  {
    id: "youssef-el-amrani",
    nome: "Youssef El-Amrani",
    pais: "Marrocos",
    iso: "ma",
    estilo: "Tolerante",
    descricao: "Conversa bastante antes de advertir, mas cobra respeito nos minutos finais.",
    rigorCartoes: 40,
    toleranciaFaltas: 72,
    rigorPenalti: 64,
    acrescimosBias: 2,
  },
  {
    id: "santiago-silva",
    nome: "Santiago Silva",
    pais: "Uruguai",
    iso: "uy",
    estilo: "Raiz",
    descricao: "Deixa o jogo pegado no meio-campo, mas não perdoa entrada violenta.",
    rigorCartoes: 44,
    toleranciaFaltas: 76,
    rigorPenalti: 60,
    acrescimosBias: 1,
  },
  {
    id: "liam-oconnor",
    nome: "Liam O'Connor",
    pais: "Austrália",
    iso: "au",
    estilo: "Dinâmico",
    descricao: "Mantém a bola rolando e adiciona acréscimos generosos quando há paradas.",
    rigorCartoes: 50,
    toleranciaFaltas: 68,
    rigorPenalti: 70,
    acrescimosBias: 2,
  },
  {
    id: "viktor-novak",
    nome: "Viktor Novak",
    pais: "Croácia",
    iso: "hr",
    estilo: "Tolerância zero",
    descricao: "Um dos mais temidos do circuito: cartões vermelhos diretos são frequentes.",
    rigorCartoes: 96,
    toleranciaFaltas: 18,
    rigorPenalti: 90,
    acrescimosBias: 2,
  },
];

/**
 * Busca árbitro pelo ID.
 * @param {string | null | undefined} id
 * @returns {ArbitroPerfil | null}
 */
export function arbitroPorId(id) {
  if (!id) return null;
  return ARBITROS.find((a) => a.id === id) ?? null;
}

/**
 * Sorteia um árbitro neutro (evitando mesma nacionalidade dos times em campo).
 * @param {string | null | undefined} isoTimeA
 * @param {string | null | undefined} isoTimeB
 * @param {() => number} [rng]
 * @returns {ArbitroPerfil}
 */
export function sortearArbitroParaPartida(isoTimeA, isoTimeB, rng = Math.random) {
  const a = String(isoTimeA || "").toLowerCase();
  const b = String(isoTimeB || "").toLowerCase();
  const neutros = ARBITROS.filter((r) => {
    const iso = r.iso.toLowerCase();
    return iso !== a && iso !== b;
  });
  const pool = neutros.length ? neutros : ARBITROS;
  const idx = Math.floor(rng() * pool.length);
  return pool[Math.max(0, Math.min(pool.length - 1, idx))];
}

/**
 * Chance da CPU cometer falta após perder duelo de campo (base 0.30, modulada pela tolerância do árbitro).
 * Árbitros que picotam o jogo (baixa tolerância) apitam mais faltas; os que deixam correr apitam menos.
 * @param {ArbitroPerfil | null | undefined} arbitro
 */
export function probFaltaCpuComArbitro(arbitro) {
  if (!arbitro) return 0.3;
  // tolerancia 18 -> ~0.41, tolerancia 55 -> ~0.30, tolerancia 86 -> ~0.20
  const fator = (55 - arbitro.toleranciaFaltas) * 0.003;
  return Math.min(0.45, Math.max(0.16, 0.3 + fator));
}

/**
 * Avalia qual punição disciplinar o árbitro aplica após uma falta cometida por um jogador.
 * @param {ArbitroPerfil | null | undefined} arbitro
 * @param {number} numFaltasNoJogo total de faltas já cometidas pelo jogador (1, 2, 3...)
 * @param {boolean} jaTemAmarelo se o jogador já levou amarelo nesta partida
 * @param {() => number} [rng]
 * @returns {{ cartao: 'nenhum' | 'amarelo' | 'segundo_amarelo' | 'vermelho_direto', advertenciaVerbal: boolean }}
 */
export function avaliarCartaoFaltaArbitro(
  arbitro,
  numFaltasNoJogo,
  jaTemAmarelo,
  rng = Math.random,
) {
  const rigor = arbitro ? arbitro.rigorCartoes : 55;

  // Chance de vermelho direto em falta dura: ~1% (leniente) até ~14% (tolerância zero)
  const probVermelhoDireto =
    rigor >= 75
      ? 0.04 + ((rigor - 75) / 25) * 0.1
      : rigor >= 50
        ? 0.015 + ((rigor - 50) / 25) * 0.025
        : 0.006;

  if (rng() < probVermelhoDireto) {
    return { cartao: "vermelho_direto", advertenciaVerbal: false };
  }

  if (jaTemAmarelo) {
    // Jogador pendurado: árbitro rígido expulsa quase sempre; leniente pode dar última chance na 2ª falta
    const probExpulsar =
      numFaltasNoJogo >= 3
        ? Math.min(0.98, 0.72 + (rigor / 100) * 0.26)
        : Math.min(0.92, 0.35 + (rigor / 100) * 0.55);
    if (rng() < probExpulsar) {
      return { cartao: "segundo_amarelo", advertenciaVerbal: false };
    }
    return { cartao: "nenhum", advertenciaVerbal: true };
  }

  // Sem amarelo ainda
  if (numFaltasNoJogo === 1) {
    // 1ª falta: árbitros rígidos já amarelam com frequência; lenientes quase nunca
    const probAmarelo1 =
      rigor >= 70
        ? 0.22 + ((rigor - 70) / 30) * 0.38
        : rigor >= 45
          ? 0.06 + ((rigor - 45) / 25) * 0.14
          : 0.02;
    if (rng() < probAmarelo1) {
      return { cartao: "amarelo", advertenciaVerbal: false };
    }
    return { cartao: "nenhum", advertenciaVerbal: false };
  }

  if (numFaltasNoJogo === 2) {
    // 2ª falta: ~50% nos lenientes, ~85-98% nos moderados/rígidos
    const probAmarelo2 = Math.min(0.98, 0.42 + (rigor / 100) * 0.56);
    if (rng() < probAmarelo2) {
      return { cartao: "amarelo", advertenciaVerbal: false };
    }
    return { cartao: "nenhum", advertenciaVerbal: true };
  }

  // 3ª falta ou mais sem amarelo: amarelo garantido (ou vermelho se rigor altíssimo)
  return { cartao: "amarelo", advertenciaVerbal: false };
}

/**
 * Decide se o árbitro marca pênalti numa falta do defensor dentro da área.
 * @param {ArbitroPerfil | null | undefined} arbitro
 * @param {() => number} [rng]
 */
export function arbitroMarcaPenaltiNaArea(arbitro, rng = Math.random) {
  if (!arbitro) return true;
  // rigorPenalti 54 -> 62% de marcar, 75 -> 80%, 95 -> 96%
  const prob = Math.min(0.98, Math.max(0.55, 0.22 + arbitro.rigorPenalti * 0.0078));
  return rng() < prob;
}

/**
 * Ajusta os acréscimos sorteados conforme tendência do árbitro.
 * @param {ArbitroPerfil | null | undefined} arbitro
 * @param {number} baseMinutos
 */
export function ajustarAcrescimosComArbitro(arbitro, baseMinutos) {
  if (!arbitro) return baseMinutos;
  return Math.max(0, Math.min(11, baseMinutos + arbitro.acrescimosBias));
}

/**
 * Simula rapidamente N faltas (incluindo lances na área) para demonstrar o perfil do árbitro no Sandbox.
 * @param {ArbitroPerfil} arbitro
 * @param {number} [qtdFaltas]
 * @param {() => number} [rng]
 */
export function simularAmostraArbitro(arbitro, qtdFaltas = 20, rng = Math.random) {
  let amarelos = 0;
  let segundosAmarelos = 0;
  let vermelhosDiretos = 0;
  let advertencias = 0;
  let penaltisMarcados = 0;
  let penaltisIgnorados = 0;
  /** @type {string[]} */
  const exemplos = [];

  // Simula 6 jogadores hipotéticos cometendo faltas ao longo da amostra
  const faltas = new Array(6).fill(0);
  const temAmarelo = new Array(6).fill(false);
  const expulso = new Array(6).fill(false);

  for (let i = 0; i < qtdFaltas; i++) {
    let idx = Math.floor(rng() * 6);
    if (expulso[idx]) {
      faltas[idx] = 0;
      temAmarelo[idx] = false;
      expulso[idx] = false;
    }
    faltas[idx]++;
    const res = avaliarCartaoFaltaArbitro(arbitro, faltas[idx], temAmarelo[idx], rng);
    if (res.cartao === "amarelo") {
      amarelos++;
      temAmarelo[idx] = true;
      if (exemplos.length < 5) {
        exemplos.push(`Falta #${i + 1} (${faltas[idx]}ª do jogador): 🟨 Cartão amarelo`);
      }
    } else if (res.cartao === "segundo_amarelo") {
      segundosAmarelos++;
      expulso[idx] = true;
      if (exemplos.length < 5) {
        exemplos.push(`Falta #${i + 1} (${faltas[idx]}ª do jogador): 🟨🟥 2º amarelo e expulsão!`);
      }
    } else if (res.cartao === "vermelho_direto") {
      vermelhosDiretos++;
      expulso[idx] = true;
      if (exemplos.length < 5) {
        exemplos.push(`Falta #${i + 1} (${faltas[idx]}ª do jogador): 🟥 Cartão vermelho direto!`);
      }
    } else if (res.advertenciaVerbal) {
      advertencias++;
      if (exemplos.length < 5) {
        exemplos.push(`Falta #${i + 1} (${faltas[idx]}ª do jogador): 🗣️ Advertência verbal (poupou o cartão)`);
      }
    }

    // 25% das faltas simuladas acontecem dentro da área
    if (i % 4 === 0) {
      if (arbitroMarcaPenaltiNaArea(arbitro, rng)) penaltisMarcados++;
      else penaltisIgnorados++;
    }
  }

  return {
    qtdFaltas,
    amarelos,
    segundosAmarelos,
    vermelhosDiretos,
    advertencias,
    penaltisMarcados,
    penaltisIgnorados,
    probFaltaCpuPct: Math.round(probFaltaCpuComArbitro(arbitro) * 100),
    acrescimoMedio: Math.max(1, 4 + arbitro.acrescimosBias),
    exemplos,
  };
}
