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
 *   periodo: 'Manhã' | 'Tarde' | 'Noite',
 *   icone: string,
 *   titulo: string,
 *   descricao: string,
 *   atributo: 'ataque' | 'defesa',
 *   jogadorNome: string,
 *   jogadorPos: string,
 *   jogadorStat: number,
 *   letras: number,
 *   tempoBaseMs: number,
 *   okDelta: { comida?: number, abrigo?: number, moral?: number },
 *   falhaDelta: { comida?: number, abrigo?: number, moral?: number },
 *   msgAcerto: string,
 *   msgFalha: string,
 * }} EventoIlhaDef
 */

const POS_SIGLA = {
  goleiro: "GOL",
  zagueiro: "ZAG",
  meia: "MEI",
  atacante: "ATA",
};

/**
 * Gera uma série de eventos divididos em dias (Manhã / Tarde / Noite), com duração total
 * aleatória (3 a 5 dias, oculta do jogador). Cada evento escala um jogador real do elenco
 * cujo ATQ ou DEF impacta diretamente o tempo de reação do QTE.
 *
 * @param {{ nome: string, posicao?: string, ataque?: number, defesa?: number }[]} jogadores
 * @param {() => number} [rng]
 * @returns {EventoIlhaDef[]}
 */
export function gerarDiasIlhaDeserta(jogadores, rng = Math.random) {
  const elenco =
    Array.isArray(jogadores) && jogadores.length
      ? jogadores
      : [
          { nome: "Alisson", posicao: "goleiro", ataque: 25, defesa: 86 },
          { nome: "Marquinhos", posicao: "zagueiro", ataque: 48, defesa: 84 },
          { nome: "Bruno Guimarães", posicao: "meia", ataque: 74, defesa: 76 },
          { nome: "Vinícius Jr.", posicao: "atacante", ataque: 89, defesa: 42 },
          { nome: "Rodrygo", posicao: "atacante", ataque: 83, defesa: 46 },
          { nome: "Casemiro", posicao: "meia", ataque: 64, defesa: 82 },
        ];

  function escolherJogador(prefPos) {
    const porPos = prefPos ? elenco.filter((p) => p.posicao === prefPos) : [];
    const base = porPos.length ? porPos : elenco;
    return base[Math.floor(rng() * base.length)];
  }

  /** Pool de eventos variados por período (Manhã, Tarde, Noite) */
  const pool = [
    {
      icone: "🥥",
      titulo: "A Crise do Último Coco",
      atributo: "defesa",
      prefPos: "goleiro",
      letras: 3,
      mkDesc: (p) =>
        `${p.nome} comeu o último coco sem avisar ninguém. Acalme a briga no vestiário de palha antes que rache o elenco!`,
      okDelta: { moral: 14, comida: 4 },
      falhaDelta: { moral: -18 },
      msgAcerto: (p) => `${p.nome} pediu desculpas e a paz voltou à praia!`,
      msgFalha: (p) => `Clima pesou com ${p.nome}! Metade do elenco fez panelinha.`,
    },
    {
      icone: "🐟",
      titulo: "Pescaria na Maré Baixa",
      atributo: "ataque",
      prefPos: "atacante",
      letras: 3,
      mkDesc: (p) =>
        `Cardume passando nos recifes! ${p.nome} tenta fisgar o almoço de primeira antes da onda subir!`,
      okDelta: { comida: 20, moral: 8 },
      falhaDelta: { comida: -14, moral: -6 },
      msgAcerto: (p) => `${p.nome} é artilheiro até na pesca! Peixe na brasa.`,
      msgFalha: (p) => `${p.nome} chutou água pro alto e espantou o cardume!`,
    },
    {
      icone: "🐗",
      titulo: "Javali Selvagem na Grande Área",
      atributo: "defesa",
      prefPos: "zagueiro",
      letras: 3,
      mkDesc: (p) =>
        `Um javali enorme invadiu o acampamento! ${p.nome} parte para a marcação individual!`,
      okDelta: { comida: 16, abrigo: 8 },
      falhaDelta: { comida: -10, abrigo: -16 },
      msgAcerto: (p) => `Desarme limpo de ${p.nome} no javali! Acampamento salvo.`,
      msgFalha: (p) => `O javali driblou ${p.nome} e derrubou duas cabanas!`,
    },
    {
      icone: "⛈️",
      titulo: "Tempestade Tropical",
      atributo: "defesa",
      prefPos: "zagueiro",
      letras: 4,
      mkDesc: (p) =>
        `Ventania brutal! ${p.nome} lidera o reforço do abrigo usando as redes improvisadas dos gols!`,
      okDelta: { abrigo: 20, moral: 6 },
      falhaDelta: { abrigo: -22, moral: -10 },
      msgAcerto: (p) => `Muralha! ${p.nome} manteve o abrigo de pé a noite toda.`,
      msgFalha: (p) => `O teto voou! ${p.nome} e o elenco dormiram encharcados.`,
    },
    {
      icone: "🦀",
      titulo: "Caranguejos Roubaram as Chuteiras",
      atributo: "ataque",
      prefPos: "meia",
      letras: 3,
      mkDesc: (p) =>
        `Caranguejos gigantes estão arrastando as chuteiras para o mar! ${p.nome} corre para recuperar o material!`,
      okDelta: { moral: 10, comida: 12 },
      falhaDelta: { moral: -14, comida: -6 },
      msgAcerto: (p) => `${p.nome} recuperou tudo — e ainda rolou sopa de caranguejo!`,
      msgFalha: (p) => `Os caranguejos levaram as chuteiras de ${p.nome} pro oceano!`,
    },
    {
      icone: "🌴",
      titulo: "Subida no Coqueiro Gigante",
      atributo: "ataque",
      prefPos: "atacante",
      letras: 4,
      mkDesc: (p) =>
        `Os últimos cocos estão a 12 metros de altura. ${p.nome} sobe usando o impulso de cabeceio!`,
      okDelta: { comida: 22, moral: 6 },
      falhaDelta: { comida: -12, moral: -10 },
      msgAcerto: (p) => `Chuva de cocos! ${p.nome} abasteceu o elenco inteiro.`,
      msgFalha: (p) => `${p.nome} escorregou no tronco e voltou de mãos vazias!`,
    },
    {
      icone: "🔥",
      titulo: "Fogueira Ameaçando Apagar",
      atributo: "defesa",
      prefPos: "meia",
      letras: 3,
      mkDesc: (p) =>
        `A brisa noturna quase apaga o fogo do acampamento. ${p.nome} precisa proteger a chama!`,
      okDelta: { abrigo: 12, moral: 12 },
      falhaDelta: { abrigo: -14, moral: -12 },
      msgAcerto: (p) => `${p.nome} salvou a fogueira — noite quentinha e cantoria!`,
      msgFalha: (p) => `A fogueira apagou e o elenco tremeu de frio no escuro.`,
    },
    {
      icone: "🐒",
      titulo: "Macacos Invadiram o Estoque",
      atributo: "defesa",
      prefPos: "goleiro",
      letras: 4,
      mkDesc: (p) =>
        `Um bando de macacos descobriu as bananas guardadas! ${p.nome} fecha o gol do estoque!`,
      okDelta: { comida: 12, moral: 10 },
      falhaDelta: { comida: -20, moral: -8 },
      msgAcerto: (p) => `Defesaça de ${p.nome}! Nenhuma banana perdida.`,
      msgFalha: (p) => `Os macacos fizeram a festa e levaram metade da comida!`,
    },
    {
      icone: "⚽",
      titulo: "Pelada Improvisada na Areia",
      atributo: "ataque",
      prefPos: "meia",
      letras: 3,
      mkDesc: (p) =>
        `Para levantar o astral, ${p.nome} organiza um rachão com bola de cipó na areia fofa!`,
      okDelta: { moral: 20 },
      falhaDelta: { moral: -10, comida: -6 },
      msgAcerto: (p) => `${p.nome} deu caneta até no massagista! Moral lá em cima.`,
      msgFalha: (p) => `O rachão virou discussão feia sobre impedimento na areia.`,
    },
    {
      icone: "🚢",
      titulo: "Navio no Horizonte!",
      atributo: "ataque",
      prefPos: "atacante",
      letras: 4,
      mkDesc: (p) =>
        `Um cargueiro apareceu longe no mar! ${p.nome} dispara para acender a fogueira de sinalização!`,
      okDelta: { moral: 18, abrigo: 6 },
      falhaDelta: { moral: -16 },
      msgAcerto: (p) => `Sinal visto! ${p.nome} fez fumaça suficiente para chamar atenção.`,
      msgFalha: (p) => `O navio passou direto tocando a buzina enquanto ${p.nome} acenava.`,
    },
    {
      icone: "🐍",
      titulo: "Visita Inesperada na Cabana",
      atributo: "defesa",
      prefPos: "zagueiro",
      letras: 4,
      mkDesc: (p) =>
        `Uma cobra apareceu dentro do saco de bolas! ${p.nome} precisa afastá-la com calma!`,
      okDelta: { abrigo: 14, moral: 12 },
      falhaDelta: { moral: -18, abrigo: -10 },
      msgAcerto: (p) => `Sangue frio de ${p.nome}! Bichinho devolvido para a mata.`,
      msgFalha: (p) => `Pânico geral! Todo mundo subiu nas árvores.`,
    },
    {
      icone: "💧",
      titulo: "Busca por Água Doce",
      atributo: "ataque",
      prefPos: "meia",
      letras: 4,
      mkDesc: (p) =>
        `Os cantis secaram! ${p.nome} abre trilha na mata para achar uma nascente de água limpa!`,
      okDelta: { comida: 18, moral: 10 },
      falhaDelta: { comida: -16, moral: -10 },
      msgAcerto: (p) => `${p.nome} encontrou uma cachoeira escondida! Hidratação total.`,
      msgFalha: (p) => `${p.nome} deu volta em círculos e voltou pra mesma praia.`,
    },
  ];

  for (let i = pool.length - 1; i > 0; i--) {
    const k = Math.floor(rng() * (i + 1));
    [pool[i], pool[k]] = [pool[k], pool[i]];
  }

  // Número aleatório oculto de dias: 3 a 4 dias completos (3 eventos/dia = 9 a 12 eventos) + resgate no último evento
  const totalDias = 3 + Math.floor(rng() * 2); // 3 ou 4 dias (9 ou 12 eventos!)
  const periodos = /** @type {const} */ (["Manhã", "Tarde", "Noite"]);
  const totalSlots = totalDias * 3;
  /** @type {EventoIlhaDef[]} */
  const out = [];

  for (let s = 0; s < totalSlots; s++) {
    const dia = Math.floor(s / 3) + 1;
    const periodo = periodos[s % 3];
    const ehUltimo = s === totalSlots - 1;

    if (ehUltimo) {
      const cap = escolherJogador("atacante");
      const stat = Number(cap.ataque ?? 65);
      // Tempo base escalado pelo atributo do jogador (stat 35 -> ~2650ms, stat 90 -> ~3600ms)
      const tempoBaseMs = Math.round(2300 + (stat / 100) * 1450);
      out.push({
        dia,
        periodo,
        icone: "🛶",
        titulo: "Operação Jangada de Resgate",
        descricao: `Chance de ouro! ${cap.nome} coordena o lançamento da jangada improvisada com os cadarços das chuteiras rumo ao barco de resgate!`,
        atributo: "ataque",
        jogadorNome: cap.nome,
        jogadorPos: POS_SIGLA[cap.posicao] ?? "JOG",
        jogadorStat: stat,
        letras: 5,
        tempoBaseMs,
        okDelta: { abrigo: 15, moral: 20 },
        falhaDelta: { abrigo: -15, moral: -15 },
        msgAcerto: `Jangada firme! ${cap.nome} levou a seleção direto para o resgate!`,
        msgFalha: `A jangada desmontou na arrebentação — sorte que o barco já estava do lado!`,
      });
      continue;
    }

    const tpl = pool[s % pool.length];
    const jog = escolherJogador(tpl.prefPos);
    const stat = Number(
      tpl.atributo === "ataque" ? (jog.ataque ?? 60) : (jog.defesa ?? 60),
    );
    // Jogador com atributo alto dá muito mais tempo de reação (como nos duelos de partida!)
    const tempoBaseMs = Math.round(1650 + tpl.letras * 260 + (stat / 100) * 1050);

    out.push({
      dia,
      periodo,
      icone: tpl.icone,
      titulo: tpl.titulo,
      descricao: tpl.mkDesc(jog),
      atributo: /** @type {'ataque' | 'defesa'} */ (tpl.atributo),
      jogadorNome: jog.nome,
      jogadorPos: POS_SIGLA[jog.posicao] ?? "JOG",
      jogadorStat: stat,
      letras: tpl.letras,
      tempoBaseMs,
      okDelta: tpl.okDelta,
      falhaDelta: tpl.falhaDelta,
      msgAcerto: tpl.msgAcerto(jog),
      msgFalha: tpl.msgFalha(jog),
    });
  }

  return out;
}
