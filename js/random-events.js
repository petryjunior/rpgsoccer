/**
 * Eventos aleatórios de partida (baixa probabilidade individual, alta variedade).
 * Cada evento tem categoria, raridade (peso), texto narrativo e impacto real no jogo
 * (acréscimos, fôlego/atributos, ou substituição do árbitro em campo).
 */

const RECENT_EVENTS_STORAGE_KEY = "qwerty-football-recent-events-v1";
const MAX_RECENT_MEMORY = 12;

/**
 * @typedef {'estadio' | 'invasao' | 'torcida' | 'arbitragem' | 'bizarro'} CategoriaEventoAleatorio
 *
 * @typedef {{
 *   acrescimos?: number,
 *   ataqueAmbos?: number,
 *   defesaAmbos?: number,
 *   ataqueJogador?: number,
 *   defesaJogador?: number,
 *   ataqueCpu?: number,
 *   defesaCpu?: number,
 *   trocarArbitro?: boolean,
 * }} EfeitoEventoAleatorio
 *
 * @typedef {{
 *   id: string,
 *   icone: string,
 *   titulo: string,
 *   categoria: CategoriaEventoAleatorio,
 *   raridade: 'incomum' | 'raro' | 'lendario',
 *   peso: number,
 *   descricao: string,
 *   efeito: EfeitoEventoAleatorio,
 * }} EventoAleatorioDef
 */

export const CATEGORIA_EVENTO_LABEL = {
  estadio: "Estádio & Clima",
  invasao: "Invasão de Campo",
  torcida: "Torcida",
  arbitragem: "Arbitragem & Banco",
  bizarro: "Inusitado",
};

export const RARIDADE_EVENTO_LABEL = {
  incomum: "Incomum",
  raro: "Raro",
  lendario: "Lendário",
};

/** @type {readonly EventoAleatorioDef[]} */
export const EVENTOS_ALEATORIOS = [
  // --- Estádio & Clima ---
  {
    id: "apagao",
    icone: "💡",
    titulo: "Apagão no estádio!",
    categoria: "estadio",
    raridade: "raro",
    peso: 2,
    descricao:
      "Os refletores apagam de repente! A torcida acende as lanternas dos celulares enquanto o gerador demora para religar. Os jogadores aproveitam para recuperar o fôlego.",
    efeito: { acrescimos: 5, ataqueAmbos: 3, defesaAmbos: 3 },
  },
  {
    id: "aspersores",
    icone: "💦",
    titulo: "Irrigadores ligam sozinhos!",
    categoria: "estadio",
    raridade: "raro",
    peso: 2,
    descricao:
      "Os sprinklers do gramado disparam em plena jogada! Vários atletas tomam banho inesperado e o campo fica liso como sabão.",
    efeito: { acrescimos: 2, defesaAmbos: -3 },
  },
  {
    id: "chuva-torrencial",
    icone: "⛈️",
    titulo: "Temporal repentino!",
    categoria: "estadio",
    raridade: "incomum",
    peso: 3,
    descricao:
      "Cai um pé d'água daqueles! A bola começa a frear nas poças e os passes curtos viram loteria.",
    efeito: { acrescimos: 3, ataqueAmbos: -3, defesaAmbos: -2 },
  },
  {
    id: "var-travou",
    icone: "🖥️",
    titulo: "Monitor do VAR travou!",
    categoria: "estadio",
    raridade: "incomum",
    peso: 3,
    descricao:
      "A tela à beira do campo congela em uma tela azul. O árbitro fica quatro minutos esperando o técnico de TI reiniciar o sistema.",
    efeito: { acrescimos: 4 },
  },
  {
    id: "drone-estadio",
    icone: "🛸",
    titulo: "Drone misterioso sobre o gramado!",
    categoria: "estadio",
    raridade: "raro",
    peso: 2,
    descricao:
      "Um drone carregando uma faixa irônica sobrevoa o círculo central. O jogo para até a segurança conseguir derrubá-lo.",
    efeito: { acrescimos: 3, ataqueAmbos: 2, defesaAmbos: 2 },
  },
  {
    id: "bola-murcha",
    icone: "⚽",
    titulo: "Bola fura no meio do lance!",
    categoria: "estadio",
    raridade: "incomum",
    peso: 3,
    descricao:
      "A bola murcha na dividida; o gandula joga outra — que também está murcha! Só na terceira tentativa a partida recomeça.",
    efeito: { acrescimos: 1 },
  },

  // --- Invasão de Campo ---
  {
    id: "cachorro-campo",
    icone: "🐕",
    titulo: "Vira-lata caramelo invade o campo!",
    categoria: "invasao",
    raridade: "raro",
    peso: 2,
    descricao:
      "Um simpático caramelo dribla dois zagueiros, deita no círculo central pedindo carinho e só aceita sair no colo do goleiro sob aplausos.",
    efeito: { acrescimos: 3, ataqueAmbos: 2 },
  },
  {
    id: "streaker",
    icone: "🏃",
    titulo: "Invasor peladão cruza o gramado!",
    categoria: "invasao",
    raridade: "lendario",
    peso: 1,
    descricao:
      "Um torcedor sem roupa dá um pique de ponta a ponta enquanto três seguranças escorregam no gramado molhado. As defesas perdem o foco na volta.",
    efeito: { acrescimos: 3, defesaAmbos: -3 },
  },
  {
    id: "gato-area",
    icone: "🐈‍⬛",
    titulo: "Gato preto ocupa a pequena área!",
    categoria: "invasao",
    raridade: "raro",
    peso: 2,
    descricao:
      "Um gato preto senta exatamente sobre a linha do gol e encara o goleiro. Ninguém tem coragem de mexer nele até ele sair andando com toda a calma.",
    efeito: { acrescimos: 2 },
  },
  {
    id: "pombos-area",
    icone: "🕊️",
    titulo: "Bando de pombos toma a área!",
    categoria: "invasao",
    raridade: "incomum",
    peso: 3,
    descricao:
      "Dezenas de pombos pousam na grande área e se recusam a levantar voo. Jogadores precisam correr abanando os braços para liberar o tiro de meta.",
    efeito: { acrescimos: 1 },
  },
  {
    id: "torcedor-selfie",
    icone: "🤳",
    titulo: "Invasor pede selfie com o craque!",
    categoria: "invasao",
    raridade: "incomum",
    peso: 3,
    descricao:
      "Um fã fura o bloqueio só para tirar uma selfie sorridente com seu camisa 10 antes de ser escoltado para fora. Moral lá em cima!",
    efeito: { acrescimos: 2, ataqueJogador: 3 },
  },
  {
    id: "mascote-campo",
    icone: "🦁",
    titulo: "Mascote entra achando que acabou!",
    categoria: "invasao",
    raridade: "lendario",
    peso: 1,
    descricao:
      "O mascote gigante entra comemorando antes da hora e abraça o bandeirinha por engano, rendendo gargalhadas até nos bancos de reservas.",
    efeito: { acrescimos: 2, ataqueAmbos: 2 },
  },

  // --- Torcida ---
  {
    id: "objetos-campo",
    icone: "👟",
    titulo: "Chuva de objetos da arquibancada!",
    categoria: "torcida",
    raridade: "raro",
    peso: 2,
    descricao:
      "Copos, moedas e até um tênis voam na direção da bandeirinha de escanteio. O árbitro recolhe tudo e ameaça paralisar a partida.",
    efeito: { acrescimos: 4, defesaCpu: -3 },
  },
  {
    id: "sinalizadores",
    icone: "🧨",
    titulo: "Fumaça de sinalizadores cobre tudo!",
    categoria: "torcida",
    raridade: "incomum",
    peso: 3,
    descricao:
      "Uma cortina densa de fumaça colorida toma conta do campo. Com a visibilidade reduzida, os goleiros sofrem para enxergar os chutes.",
    efeito: { acrescimos: 4, ataqueAmbos: 3 },
  },
  {
    id: "ola-gigante",
    icone: "🌊",
    titulo: "Ola gigante contagia o estádio!",
    categoria: "torcida",
    raridade: "incomum",
    peso: 3,
    descricao:
      "A arquibancada inteira entra em sincronia perfeita! A energia absurda contagia os dois times em campo.",
    efeito: { ataqueAmbos: 2, defesaAmbos: 2 },
  },
  {
    id: "vuvuzelas",
    icone: "🎺",
    titulo: "Bateria ensurdecedora de vuvuzelas!",
    categoria: "torcida",
    raridade: "raro",
    peso: 2,
    descricao:
      "O barulho de vuvuzelas fica tão alto que os zagueiros não conseguem ouvir os gritos do goleiro para acertar a marcação.",
    efeito: { defesaAmbos: -2 },
  },
  {
    id: "papel-picado",
    icone: "🎊",
    titulo: "Avalanche atrasada de papel picado!",
    categoria: "torcida",
    raridade: "incomum",
    peso: 3,
    descricao:
      "Uma rajada de vento arrasta toneladas de papel picado da arquibancada e soterra a marca do pênalti.",
    efeito: { acrescimos: 2 },
  },

  // --- Arbitragem & Banco ---
  {
    id: "arbitro-lesionado",
    icone: "🩹",
    titulo: "Árbitro se lesiona e é substituído!",
    categoria: "arbitragem",
    raridade: "raro",
    peso: 2,
    descricao:
      "O árbitro principal sente a panturrilha durante um contra-ataque e não consegue continuar! O 4º árbitro assume o apito com um critério totalmente novo.",
    efeito: { acrescimos: 4, trocarArbitro: true },
  },
  {
    id: "bandeirinha-escorrega",
    icone: "🚩",
    titulo: "Bandeirinha leva um tombo cinematográfico!",
    categoria: "arbitragem",
    raridade: "incomum",
    peso: 3,
    descricao:
      "Ao correr pela linha lateral, o assistente escorrega e derruba a bandeira longe. Ele se levanta rindo, sob aplausos da torcida.",
    efeito: { acrescimos: 1 },
  },
  {
    id: "cartao-caiu",
    icone: "🟥",
    titulo: "Árbitro derruba o cartão vermelho!",
    categoria: "arbitragem",
    raridade: "raro",
    peso: 2,
    descricao:
      "O cartão vermelho escapa do bolso do juiz! Um jogador pega do chão e mostra o cartão de brincadeira para o próprio árbitro, arrancando risadas.",
    efeito: { acrescimos: 1 },
  },
  {
    id: "tecnico-expulso",
    icone: "🤬",
    titulo: "Técnico adversário é expulso!",
    categoria: "arbitragem",
    raridade: "raro",
    peso: 2,
    descricao:
      "O treinador da CPU chuta o balde de água após uma marcação e recebe o vermelho direto! Sem comandante na área técnica, o adversário se desorganiza.",
    efeito: { acrescimos: 2, ataqueCpu: -3, defesaCpu: -3 },
  },
  {
    id: "maca-quebra",
    icone: "🚑",
    titulo: "Carrinho-maca morre no meio do campo!",
    categoria: "arbitragem",
    raridade: "lendario",
    peso: 1,
    descricao:
      "O carrinho elétrico enguiça bem no círculo central e os maqueiros precisam empurrá-lo na raça até a lateral. Pausa longa para todo mundo respirar.",
    efeito: { acrescimos: 3, ataqueAmbos: 3, defesaAmbos: 3 },
  },

  // --- Inusitado ---
  {
    id: "alarme-incendio",
    icone: "🚨",
    titulo: "Alarme do vestiário dispara no som!",
    categoria: "bizarro",
    raridade: "lendario",
    peso: 1,
    descricao:
      "Uma sirene ensurdecedora toca pelos alto-falantes por engano após alguém queimar pipoca na cabine de imprensa.",
    efeito: { acrescimos: 2 },
  },
  {
    id: "gandula-cera",
    icone: "😏",
    titulo: "Gandula esconde a bola na cara dura!",
    categoria: "bizarro",
    raridade: "incomum",
    peso: 3,
    descricao:
      "O gandula finge que não vê a bola para ganhar tempo e o árbitro manda substituí-lo imediatamente sob vaias!",
    efeito: { acrescimos: 2, ataqueJogador: 2 },
  },
];

function lerIdsRecentes() {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(RECENT_EVENTS_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** @param {string} id */
export function registrarEventoAleatorioVisto(id) {
  try {
    if (typeof localStorage === "undefined") return;
    const prev = lerIdsRecentes().filter((x) => x !== id);
    prev.unshift(id);
    localStorage.setItem(
      RECENT_EVENTS_STORAGE_KEY,
      JSON.stringify(prev.slice(0, MAX_RECENT_MEMORY)),
    );
  } catch {
    /* ignore */
  }
}

/**
 * Busca um evento aleatório pelo ID.
 * @param {string} id
 * @returns {EventoAleatorioDef | null}
 */
export function eventoAleatorioPorId(id) {
  return EVENTOS_ALEATORIOS.find((e) => e.id === id) ?? null;
}

/**
 * Sorteia um evento aleatório respeitando os pesos de raridade e evitando os últimos eventos vistos.
 * @param {() => number} [rng]
 * @returns {EventoAleatorioDef}
 */
export function sortearEventoAleatorio(rng = Math.random) {
  const recentes = new Set(lerIdsRecentes());
  const frescos = EVENTOS_ALEATORIOS.filter((e) => !recentes.has(e.id));
  const pool = frescos.length >= 4 ? frescos : EVENTOS_ALEATORIOS;
  const totalPeso = pool.reduce((acc, e) => acc + e.peso, 0);
  let r = rng() * totalPeso;
  for (const ev of pool) {
    r -= ev.peso;
    if (r <= 0) return ev;
  }
  return pool[pool.length - 1];
}

/**
 * Chance de disparar um evento aleatório entre dois lances (com limite de 1 evento por partida).
 * ~3.5% por intervalo de lance => ~1 evento a cada 2-3 partidas completas (1-2 por sessão mais longa).
 */
export const PROB_EVENTO_ALEATORIO_POR_LANCE = 0.035;

/**
 * Gera chips de resumo legíveis dos efeitos de um evento.
 * @param {EventoAleatorioDef} ev
 * @returns {string[]}
 */
export function descreverEfeitosEventoAleatorio(ev) {
  const ef = ev.efeito;
  /** @type {string[]} */
  const chips = [];
  if (ef.acrescimos) chips.push(`+${ef.acrescimos}′ acréscimos`);
  if (ef.trocarArbitro) chips.push("Troca de árbitro em campo");
  if (ef.ataqueAmbos && ef.defesaAmbos && ef.ataqueAmbos === ef.defesaAmbos) {
    const s = ef.ataqueAmbos > 0 ? `+${ef.ataqueAmbos}` : String(ef.ataqueAmbos);
    chips.push(`${s} fôlego/atributos (ambos)`);
  } else {
    if (ef.ataqueAmbos) {
      const s = ef.ataqueAmbos > 0 ? `+${ef.ataqueAmbos}` : String(ef.ataqueAmbos);
      chips.push(`${s} ATQ (ambos)`);
    }
    if (ef.defesaAmbos) {
      const s = ef.defesaAmbos > 0 ? `+${ef.defesaAmbos}` : String(ef.defesaAmbos);
      chips.push(`${s} DEF (ambos)`);
    }
  }
  if (ef.ataqueJogador) {
    const s = ef.ataqueJogador > 0 ? `+${ef.ataqueJogador}` : String(ef.ataqueJogador);
    chips.push(`${s} ATQ (seu time)`);
  }
  if (ef.defesaJogador) {
    const s = ef.defesaJogador > 0 ? `+${ef.defesaJogador}` : String(ef.defesaJogador);
    chips.push(`${s} DEF (seu time)`);
  }
  if (ef.ataqueCpu) {
    const s = ef.ataqueCpu > 0 ? `+${ef.ataqueCpu}` : String(ef.ataqueCpu);
    chips.push(`${s} ATQ (adversário)`);
  }
  if (ef.defesaCpu) {
    const s = ef.defesaCpu > 0 ? `+${ef.defesaCpu}` : String(ef.defesaCpu);
    chips.push(`${s} DEF (adversário)`);
  }
  if (!chips.length) chips.push("Pausa dramática no jogo");
  return chips;
}
