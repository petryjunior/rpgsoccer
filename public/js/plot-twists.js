/**
 * Desvios Malucos (Plot Twists):
 * 1. Copa da Via Láctea (Space Jam — Seleção da Terra × Armada Alienígena)
 * 2. Perdidos no Pacífico (Queda de avião numa ilha deserta — 6 dias de sobrevivência)
 */

import { SELECOES } from "./national-teams.js";

/** @param {() => number} [rng] */
export function sortearLetraTwist(rng = Math.random) {
  return String.fromCharCode(65 + Math.floor(rng() * 26));
}

/**
 * Monta uma Seleção da Terra estrelada puxando craques de vários países.
 */
export function montarSelecaoDaTerra(rng = Math.random) {
  const tops = ["bra", "arg", "fra", "esp", "ing", "por", "ale", "ned", "bel", "ita", "cro", "uru"];
  const pool = SELECOES.filter((s) => tops.includes(s.id));
  const picks = [];
  for (const s of pool) {
    const tit = s.titulares ?? [];
    if (!tit.length) continue;
    const best = [...tit].sort((a, b) => (b.ataque + b.defesa) - (a.ataque + a.defesa))[0];
    if (best) picks.push({ nome: best.nome, pais: s.nome, iso: s.iso });
  }
  // Embaralha e retorna 6 representantes para narrativas
  for (let i = picks.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [picks[i], picks[j]] = [picks[j], picks[i]];
  }
  return picks.slice(0, 6);
}

/**
 * @typedef {{
 *   tipo: 'ataque' | 'defesa',
 *   icone: string,
 *   minuto: number,
 *   titulo: string,
 *   descricao: string,
 *   letras: number,
 *   tempoBaseMs: number,
 *   msgAcerto: string,
 *   msgFalha: string,
 * }} LanceEspacialDef
 */

/** @returns {LanceEspacialDef[]} */
export function gerarLancesCopaViaLactea(craques) {
  const c = (idx, fallback) => craques[idx]?.nome ?? fallback;
  return [
    {
      tipo: "ataque",
      icone: "☄️",
      minuto: 12,
      titulo: "Bola em gravidade zero!",
      descricao: `${c(0, "Seu camisa 10")} flutua 4 metros acima da marca do pênalti. Acerte a sequência para mandar uma bicicleta orbital!`,
      letras: 3,
      tempoBaseMs: 2450,
      msgAcerto: "GOLAÇO ORBITAL DA TERRA! A bola furou a rede a laser!",
      msgFalha: "A bola saiu flutuando rumo a Saturno!",
    },
    {
      tipo: "defesa",
      icone: "🛸",
      minuto: 29,
      titulo: "Chute de plasma a 400 km/h!",
      descricao: `O atacante de quatro braços de Xylos-9 dispara um míssil no ângulo! Reaja rápido para defender!`,
      letras: 3,
      tempoBaseMs: 2250,
      msgAcerto: "DEFESA MILAGROSA! O goleiro terráqueo segurou o plasma com luvas de amianto!",
      msgFalha: "GOL DOS ALIENÍGENAS! O estádio espacial vibra em frequências estranhas.",
    },
    {
      tipo: "ataque",
      icone: "🐙",
      minuto: 47,
      titulo: "Tentáculo de 9 metros na marcação!",
      descricao: `${c(1, "O ponta")} encara o zagueiro-polvo de Netuno na linha de fundo. Drible interdimensional agora!`,
      letras: 4,
      tempoBaseMs: 2800,
      msgAcerto: "GOL DA TERRA! O zagueiro alienígena deu nó nos próprios tentáculos!",
      msgFalha: "Desarmado por três tentáculos ao mesmo tempo!",
    },
    {
      tipo: "defesa",
      icone: "⚡",
      minuto: 64,
      titulo: "Contra-ataque com teletransporte!",
      descricao: `O camisa 9 alienígena sumiu no meio-campo e reapareceu na pequena área! Corte antes que ele finalize!`,
      letras: 4,
      tempoBaseMs: 2650,
      msgAcerto: "CARRINHO CÓSMICO LIMPO! A nave-mãe até piscou os faróis!",
      msgFalha: "GOL DE XYLOS-9! Ele literalmente atravessou o zagueiro!",
    },
    {
      tipo: "ataque",
      icone: "👽",
      minuto: 78,
      titulo: "Falta cósmica na entrada da área!",
      descricao: `O árbitro marciano de 4 olhos marcou falta. ${c(2, "O batedor")} ajeita a bola sob baixa gravidade!`,
      letras: 4,
      tempoBaseMs: 2750,
      msgAcerto: "NO ÂNGULO GALÁCTICO! A torcida da Terra explode nas arquibancadas!",
      msgFalha: "A barreira levitou 3 metros e bloqueou a cobrança!",
    },
    {
      tipo: "ataque",
      icone: "🌍",
      minuto: 90,
      titulo: "Último lance pelo destino do planeta!",
      descricao: `Acréscimos finais! ${c(3, "O artilheiro")} fica cara a cara com o goleiro de três cabeças. É agora ou vira estacionamento!`,
      letras: 5,
      tempoBaseMs: 3250,
      msgAcerto: "GOOOOOL DA HUMANIDADE! O planeta Terra está salvo!",
      msgFalha: "O goleiro de três cabeças defendeu com a cabeça do meio!",
    },
  ];
}

/**
 * @typedef {{
 *   dia: number,
 *   icone: string,
 *   titulo: string,
 *   descricao: string,
 *   letras: number,
 *   tempoBaseMs: number,
 *   okDelta: { comida?: number, abrigo?: number, moral?: number },
 *   falhaDelta: { comida?: number, abrigo?: number, moral?: number },
 *   msgAcerto: string,
 *   msgFalha: string,
 * }} DiaIlhaDef
 */

/** @returns {DiaIlhaDef[]} */
export function gerarDiasIlhaDeserta(nomesJogadores, rng = Math.random) {
  const j = (idx, fallback) => nomesJogadores[idx] ?? fallback;
  const miolo = [
    {
      icone: "🥥",
      titulo: "A Crise do Último Coco",
      descricao: `${j(0, "O goleiro reserva")} comeu o último coco sem avisar ninguém. Acalme a briga no vestiário de palha antes que rache o elenco!`,
      letras: 3,
      tempoBaseMs: 2500,
      okDelta: { moral: 14, comida: 5 },
      falhaDelta: { moral: -18 },
      msgAcerto: "Paz selada! Todo mundo concordou em racionar os cocos.",
      msgFalha: "Clima pesou! Metade do elenco fez panelinha do outro lado da praia.",
    },
    {
      icone: "🐗",
      titulo: "Javali Selvagem na Grande Área",
      descricao: `Um javali enorme invadiu o acampamento! ${j(1, "Seu zagueiro")} precisa fazer a marcação individual sem levar cartão!`,
      letras: 3,
      tempoBaseMs: 2350,
      okDelta: { comida: 18, abrigo: 6 },
      falhaDelta: { comida: -12, abrigo: -14 },
      msgAcerto: "Desarme limpo no javali! Acampamento protegido e jantar garantido.",
      msgFalha: "O javali derrubou duas cabanas e fugiu com a mala de chuteiras!",
    },
    {
      icone: "⛈️",
      titulo: "Tempestade Tropical no Pacífico",
      descricao: `Ventania brutal chegando! Amarre as folhas de palmeira e reforce o abrigo usando as redes improvisadas dos gols!`,
      letras: 4,
      tempoBaseMs: 2800,
      okDelta: { abrigo: 20, moral: 8 },
      falhaDelta: { abrigo: -22, moral: -10 },
      msgAcerto: "Abrigo intacto! A seleção passou a noite seca cantando pagode.",
      msgFalha: "O teto voou longe! Todo mundo dormiu encharcado na areia.",
    },
    {
      icone: "🐟",
      titulo: "Pescaria de Primeira na Maré Baixa",
      descricao: `Cardume passando perto dos recifes! ${j(2, "O centroavante")} precisa acertar o tempo exato para garantir comida!`,
      letras: 4,
      tempoBaseMs: 2700,
      okDelta: { comida: 22, moral: 10 },
      falhaDelta: { comida: -16, moral: -8 },
      msgAcerto: "Artilheiro até na pesca! Churrasco de peixe na fogueira.",
      msgFalha: "Chutou água pro alto e espantou o cardume inteiro!",
    },
    {
      icone: "🦀",
      titulo: "Caranguejos Roubaram as Chuteiras",
      descricao: `Um exército de caranguejos gigantes está arrastando os uniformes para o mar! Recupere o material do elenco!`,
      letras: 4,
      tempoBaseMs: 2650,
      okDelta: { moral: 12, comida: 10 },
      falhaDelta: { moral: -14, comida: -6 },
      msgAcerto: "Chuteiras recuperadas — e ainda sobrou ensopado de caranguejo!",
      msgFalha: "Dois titulares ficaram descalços e de mau humor.",
    },
    {
      icone: "🔥",
      titulo: "Navio no Horizonte!",
      descricao: `Um cargueiro apareceu longe no mar! Acenda a fogueira de sinalização com as camisas reserva antes que ele desapareça!`,
      letras: 4,
      tempoBaseMs: 2650,
      okDelta: { moral: 18, abrigo: 5 },
      falhaDelta: { moral: -16 },
      msgAcerto: "Fumaça vista! O navio piscou o farol e avisou a guarda costeira!",
      msgFalha: "O isqueiro falhou e o navio passou direto tocando a buzina!",
    },
  ];
  for (let i = miolo.length - 1; i > 0; i--) {
    const k = Math.floor(rng() * (i + 1));
    [miolo[i], miolo[k]] = [miolo[k], miolo[i]];
  }
  const qtdAntesResgate = 4 + Math.floor(rng() * 3); // 4 a 6 dias antes do resgate (total 5 a 7 dias)
  const escolhidos = miolo.slice(0, Math.min(qtdAntesResgate, miolo.length));
  const finalResgate = {
    icone: "🛶",
    titulo: "Operação Jangada de Traves",
    descricao: `Último esforço: amarre os troncos com os cadarços das chuteiras e lance a seleção de volta ao oceano rumo às Eliminatórias!`,
    letras: 5,
    tempoBaseMs: 3250,
    okDelta: { abrigo: 15, moral: 15 },
    falhaDelta: { abrigo: -18, moral: -15 },
    msgAcerto: "Jangada firme no mar! Barco de resgate encontrou vocês em 2 horas!",
    msgFalha: "A jangada desmontou na primeira onda — sorte que um pesqueiro passou!",
  };
  return [...escolhidos, finalResgate].map((d, idx) => ({ dia: idx + 1, ...d }));
}
