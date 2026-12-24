/**
 * Demissão de técnico, propostas de seleções em crise e 8 carreiras alternativas
 * (com progressão de XP, desbloqueio de tarefas por nível e loja de upgrades em R$).
 */

import { SELECOES } from "./national-teams.js";
import {
  linhasRankingFifaOrdenadas,
  criarRankingFifaInicialTodos,
} from "./campaign-fifa-ranking.js?v=neon2";

const CAREER_PROGRESS_KEY = "qwerty-football-alt-careers-v2";

/**
 * @typedef {{
 *   id: string,
 *   nome: string,
 *   icone: string,
 *   tipo: 'tempo' | 'pagamento' | 'escudo',
 *   custo: number,
 *   desc: string,
 * }} UpgradeCarreiraDef
 *
 * @typedef {{
 *   texto: string,
 *   icone: string,
 *   letras: number,
 *   pagamento: number,
 *   minNivel: number,
 * }} TarefaCarreiraDef
 *
 * @typedef {{
 *   id: string,
 *   icone: string,
 *   nome: string,
 *   tituloJogo: string,
 *   resumo: string,
 *   temaClasse: string,
 *   cardClasse: string,
 *   tipoGameplay: 'sequencia' | 'reflexo',
 *   tempoBaseMs: number,
 *   tempoPorLetraMs: number,
 *   msgAcerto: string,
 *   msgErro: string,
 *   msgTempo: string,
 *   niveis: readonly string[],
 *   upgrades: readonly UpgradeCarreiraDef[],
 *   tarefas: readonly TarefaCarreiraDef[],
 * }} CarreiraAltDef
 *
 * @typedef {{
 *   nivel: number,
 *   xp: number,
 *   dinheiro: number,
 *   feitos: number,
 *   melhorSequencia: number,
 *   upgrades: string[],
 *   nota?: number,
 * }} EstadoCarreiraUnica
 */

/** @type {readonly CarreiraAltDef[]} */
export const CARREIRAS_ALT = [
  {
    id: "chef",
    icone: "👨‍🍳",
    nome: "Chef de Cozinha",
    tituloJogo: "QWERTY Kitchen",
    resumo: "Monte pratos sob pressão digitando as sequências antes que o pedido queime.",
    temaClasse: "carreira-theme-chef",
    cardClasse: "carreira-alt-card--chef",
    tipoGameplay: "sequencia",
    tempoBaseMs: 2200,
    tempoPorLetraMs: 520,
    msgAcerto: "Prato servido!",
    msgErro: "Errou o ingrediente! Pedido perdido.",
    msgTempo: "O prato queimou! Cliente cancelou.",
    niveis: [
      "Ajudante de Cozinha",
      "Chapeiro",
      "Cozinheiro",
      "Subchef",
      "Chef Executivo",
      "Estrela Michelin",
    ],
    upgrades: [
      { id: "tempo", nome: "Faca Profissional", icone: "🔪", tipo: "tempo", custo: 180, desc: "+20% tempo nos pedidos" },
      { id: "pagamento", nome: "Cardápio Gourmet", icone: "🍷", tipo: "pagamento", custo: 260, desc: "+30% ganho por prato" },
      { id: "escudo", nome: "Sous-chef Ágil", icone: "🛡️", tipo: "escudo", custo: 340, desc: "Salva 1 erro por turno" },
    ],
    tarefas: [
      { texto: "Pão na chapa", icone: "🥖", letras: 3, pagamento: 30, minNivel: 0 },
      { texto: "Coxinha de catupiry", icone: "🥟", letras: 3, pagamento: 35, minNivel: 0 },
      { texto: "Hambúrguer artesanal", icone: "🍔", letras: 3, pagamento: 48, minNivel: 0 },
      { texto: "PF de picanha", icone: "🥩", letras: 4, pagamento: 58, minNivel: 0 },
      { texto: "Lasanha bolonhesa", icone: "🍝", letras: 4, pagamento: 65, minNivel: 1 },
      { texto: "Moqueca baiana", icone: "🍲", letras: 4, pagamento: 74, minNivel: 1 },
      { texto: "Risoto de funghi", icone: "🍄", letras: 5, pagamento: 88, minNivel: 2 },
      { texto: "Feijoada completa", icone: "🍛", letras: 5, pagamento: 95, minNivel: 2 },
      { texto: "Menu degustação 7 tempos", icone: "⭐", letras: 6, pagamento: 145, minNivel: 3 },
    ],
  },
  {
    id: "uber",
    icone: "🚗",
    nome: "Motorista de App",
    tituloJogo: "QWERTY Driver",
    resumo: "Reaja rápido aos imprevistos do trânsito e mantenha sua nota 5 estrelas.",
    temaClasse: "carreira-theme-uber",
    cardClasse: "carreira-alt-card--uber",
    tipoGameplay: "reflexo",
    tempoBaseMs: 1450,
    tempoPorLetraMs: 0,
    msgAcerto: "Manobra limpa!",
    msgErro: "Tecla errada! Levou buzinaço.",
    msgTempo: "Atrasou na reação! Passageiro deu 3 estrelas.",
    niveis: [
      "Motorista Novato",
      "Motorista 5 Estrelas",
      "Motorista Comfort",
      "Motorista Black",
      "Rei da Madrugada",
      "Lenda do Asfalto",
    ],
    upgrades: [
      { id: "tempo", nome: "GPS Radar Pro", icone: "📡", tipo: "tempo", custo: 160, desc: "+20% tempo de reação" },
      { id: "pagamento", nome: "Sedã Black", icone: "🚘", tipo: "pagamento", custo: 250, desc: "+30% tarifa por corrida" },
      { id: "escudo", nome: "Água & Balinha", icone: "🍬", tipo: "escudo", custo: 320, desc: "Salva 1 erro por turno" },
    ],
    tarefas: [
      { texto: "Sinal fechando — freie rápido!", icone: "🚦", letras: 1, pagamento: 24, minNivel: 0 },
      { texto: "Motoboy cortou pela direita!", icone: "🏍️", letras: 1, pagamento: 28, minNivel: 0 },
      { texto: "Buraco gigante na pista!", icone: "🕳️", letras: 1, pagamento: 26, minNivel: 0 },
      { texto: "Passageiro pediu ar no talo!", icone: "❄️", letras: 1, pagamento: 22, minNivel: 0 },
      { texto: "Radar de 60 km/h logo à frente!", icone: "📸", letras: 1, pagamento: 32, minNivel: 1 },
      { texto: "Atalho livre na marginal!", icone: "🛣️", letras: 1, pagamento: 38, minNivel: 1 },
      { texto: "Chuva forte — limpe o para-brisa!", icone: "🌧️", letras: 1, pagamento: 36, minNivel: 2 },
      { texto: "Corrida dinâmica no aeroporto!", icone: "✈️", letras: 2, pagamento: 72, minNivel: 2 },
      { texto: "Escolta VIP pós-show no estádio!", icone: "🌟", letras: 2, pagamento: 96, minNivel: 3 },
    ],
  },
  {
    id: "comentarista",
    icone: "📺",
    nome: "Comentarista de TV",
    tituloJogo: "Mesa Redonda QWERTY",
    resumo: "Solte polêmicas ao vivo antes que o apresentador corte seu microfone.",
    temaClasse: "carreira-theme-comentarista",
    cardClasse: "carreira-alt-card--comentarista",
    tipoGameplay: "sequencia",
    tempoBaseMs: 2050,
    tempoPorLetraMs: 480,
    msgAcerto: "Viralizou nas redes!",
    msgErro: "Gaguejou ao vivo! Virou meme.",
    msgTempo: "Cortaram seu microfone para o comercial!",
    niveis: [
      "Estagiário de Pauta",
      "Repórter de Campo",
      "Comentarista Convidado",
      "Titular da Bancada",
      "Rei da Polêmica",
      "Ícone da Mesa Redonda",
    ],
    upgrades: [
      { id: "tempo", nome: "Ponto Eletrônico", icone: "🎧", tipo: "tempo", custo: 170, desc: "+20% tempo no ar" },
      { id: "pagamento", nome: "Cachê de Horário Nobre", icone: "💰", tipo: "pagamento", custo: 270, desc: "+30% cachê por fala" },
      { id: "escudo", nome: "Corte para o Replay", icone: "🛡️", tipo: "escudo", custo: 330, desc: "Salva 1 gafe por turno" },
    ],
    tarefas: [
      { texto: "“Na minha época isso não era falta!”", icone: "🎙️", letras: 3, pagamento: 38, minNivel: 0 },
      { texto: "“Faltou raça no meio-campo!”", icone: "🔥", letras: 3, pagamento: 42, minNivel: 0 },
      { texto: "“Cadê o VAR nessa jogada?!”", icone: "🖥️", letras: 3, pagamento: 45, minNivel: 0 },
      { texto: "“O técnico perdeu o vestiário!”", icone: "🗣️", letras: 4, pagamento: 60, minNivel: 1 },
      { texto: "“Se fosse na Europa, era vermelho!”", icone: "🟥", letras: 4, pagamento: 66, minNivel: 1 },
      { texto: "“Bola pune, amigo!”", icone: "⚽", letras: 4, pagamento: 72, minNivel: 2 },
      { texto: "Discussão acalorada com o ex-craque!", icone: "💥", letras: 5, pagamento: 105, minNivel: 2 },
      { texto: "Monólogo épico pós-final da Copa!", icone: "🏆", letras: 6, pagamento: 150, minNivel: 3 },
    ],
  },
  {
    id: "dev",
    icone: "💻",
    nome: "Dev de Startup",
    tituloJogo: "Deploy Sexta 17:55",
    resumo: "Corrija bugs em produção, fuja de reuniões e salve o banco de dados.",
    temaClasse: "carreira-theme-dev",
    cardClasse: "carreira-alt-card--dev",
    tipoGameplay: "sequencia",
    tempoBaseMs: 2100,
    tempoPorLetraMs: 470,
    msgAcerto: "Build verde! Produção salva.",
    msgErro: "Syntax error! Quebrou o deploy.",
    msgTempo: "Timeout! O cliente ligou para o CEO.",
    niveis: [
      "Estagiário",
      "Dev Júnior",
      "Dev Pleno",
      "Dev Sênior",
      "Staff Engineer",
      "CTO de Unicórnio",
    ],
    upgrades: [
      { id: "tempo", nome: "Café Duplo Expresso", icone: "☕", tipo: "tempo", custo: 180, desc: "+20% tempo nos tickets" },
      { id: "pagamento", nome: "Stock Options", icone: "📈", tipo: "pagamento", custo: 280, desc: "+30% bônus por deploy" },
      { id: "escudo", nome: "Rollback Automático", icone: "🛡️", tipo: "escudo", custo: 350, desc: "Salva 1 bug por turno" },
    ],
    tarefas: [
      { texto: "Centralizar div no CSS", icone: "🎨", letras: 3, pagamento: 36, minNivel: 0 },
      { texto: "Fechar aba da reunião inútil", icone: "📅", letras: 3, pagamento: 40, minNivel: 0 },
      { texto: "Corrigir undefined is not a function", icone: "🐛", letras: 4, pagamento: 56, minNivel: 0 },
      { texto: "Reverter commit na main sexta 17:55", icone: "🚨", letras: 4, pagamento: 68, minNivel: 1 },
      { texto: "Alguém deu DROP TABLE sem WHERE!", icone: "💀", letras: 5, pagamento: 92, minNivel: 1 },
      { texto: "Migrar servidor com 100k usuários online", icone: "☁️", letras: 5, pagamento: 108, minNivel: 2 },
      { texto: "Explicar pro PM que IA não faz milagre", icone: "🤖", letras: 5, pagamento: 115, minNivel: 2 },
      { texto: "Salvar a Black Friday em 3 segundos!", icone: "⚡", letras: 6, pagamento: 165, minNivel: 3 },
    ],
  },
  {
    id: "dj",
    icone: "🎧",
    nome: "DJ / Pagodeiro",
    tituloJogo: "QWERTY Club",
    resumo: "Acerte a virada do som no tempo certo e não deixe a pista esfriar.",
    temaClasse: "carreira-theme-dj",
    cardClasse: "carreira-alt-card--dj",
    tipoGameplay: "reflexo",
    tempoBaseMs: 1380,
    tempoPorLetraMs: 360,
    msgAcerto: "A pista foi à loucura!",
    msgErro: "O som travou! Todo mundo olhou.",
    msgTempo: "Perdeu o tempo do drop!",
    niveis: [
      "DJ de Churrasco",
      "Animação de Formatura",
      "Residente de Balada",
      "DJ de Camarote",
      "Headliner de Festival",
      "Lenda do Trio Elétrico",
    ],
    upgrades: [
      { id: "tempo", nome: "Controladora Pro", icone: "🎛️", tipo: "tempo", custo: 165, desc: "+20% janela no drop" },
      { id: "pagamento", nome: "Cachê Open Bar", icone: "🥂", tipo: "pagamento", custo: 255, desc: "+30% cachê por faixa" },
      { id: "escudo", nome: "Botão de Buzina", icone: "📯", tipo: "escudo", custo: 315, desc: "Disfarça 1 erro por turno" },
    ],
    tarefas: [
      { texto: "Solta o tamborzão!", icone: "🥁", letras: 1, pagamento: 26, minNivel: 0 },
      { texto: "Entra o cavaquinho do pagode!", icone: "🪕", letras: 1, pagamento: 30, minNivel: 0 },
      { texto: "Abaixa o som pra galera cantar!", icone: "🎤", letras: 1, pagamento: 32, minNivel: 0 },
      { texto: "Drop eletrônico no refrão!", icone: "⚡", letras: 2, pagamento: 48, minNivel: 1 },
      { texto: "Transição limpa sem perder o BPM!", icone: "💿", letras: 2, pagamento: 58, minNivel: 1 },
      { texto: "Buzinaço + fumaça no palco!", icone: "💨", letras: 2, pagamento: 68, minNivel: 2 },
      { texto: "Encerramento épico no Trio Elétrico!", icone: "🎉", letras: 3, pagamento: 112, minNivel: 3 },
    ],
  },
  {
    id: "barbeiro",
    icone: "💈",
    nome: "Barbeiro dos Boleiros",
    tituloJogo: "Navalha QWERTY",
    resumo: "Capriche no degradê e no nevou dos craques antes da final.",
    temaClasse: "carreira-theme-barbeiro",
    cardClasse: "carreira-alt-card--barbeiro",
    tipoGameplay: "sequencia",
    tempoBaseMs: 2150,
    tempoPorLetraMs: 500,
    msgAcerto: "Corte na régua!",
    msgErro: "Tortaço! O craque vai jogar de boné.",
    msgTempo: "Demorou demais! O ônibus da seleção partiu.",
    niveis: [
      "Aprendiz de Tesoura",
      "Barbeiro do Bairro",
      "Mestre do Degradê",
      "Barbeiro dos Boleiros",
      "Estilista da Seleção",
      "Tesoura de Ouro",
    ],
    upgrades: [
      { id: "tempo", nome: "Máquina Sem Fio", icone: "✂️", tipo: "tempo", custo: 170, desc: "+20% tempo no corte" },
      { id: "pagamento", nome: "Cadeira VIP", icone: "💺", tipo: "pagamento", custo: 260, desc: "+30% gorjeta dos craques" },
      { id: "escudo", nome: "Gel Modelador", icone: "🛡️", tipo: "escudo", custo: 325, desc: "Conserta 1 erro por turno" },
    ],
    tarefas: [
      { texto: "Fazer o pezinho na régua", icone: "📏", letras: 3, pagamento: 34, minNivel: 0 },
      { texto: "Degradê navalhado clássico", icone: "💈", letras: 3, pagamento: 44, minNivel: 0 },
      { texto: "Risco na sobrancelha do ponta", icone: "⚡", letras: 3, pagamento: 46, minNivel: 0 },
      { texto: "Nevou platinado pré-clássico!", icone: "❄️", letras: 4, pagamento: 68, minNivel: 1 },
      { texto: "Moicano estilo Copa de 2002", icone: "🏆", letras: 4, pagamento: 76, minNivel: 2 },
      { texto: "Barba desenhada do capitão", icone: "🧔", letras: 5, pagamento: 94, minNivel: 2 },
      { texto: "Visual secreto do camisa 10 pra final!", icone: "👑", letras: 6, pagamento: 148, minNivel: 3 },
    ],
  },
  {
    id: "seguranca",
    icone: "🚨",
    nome: "Segurança de Estádio",
    tituloJogo: "Operação Gramado",
    resumo: "Intercepte invasores, cachorros caramelos e drones antes que entrem no campo!",
    temaClasse: "carreira-theme-seguranca",
    cardClasse: "carreira-alt-card--seguranca",
    tipoGameplay: "reflexo",
    tempoBaseMs: 1400,
    tempoPorLetraMs: 360,
    msgAcerto: "Invasor contido com sucesso!",
    msgErro: "Escorregou no gramado molhado!",
    msgTempo: "Ele passou direto pro círculo central!",
    niveis: [
      "Vigia do Portão",
      "Segurança de Túnel",
      "Guarda da Linha de Fundo",
      "Líder de Escolta",
      "Coordenador de Arena",
      "Chefe da Segurança FIFA",
    ],
    upgrades: [
      { id: "tempo", nome: "Rádio Comunicador", icone: "📻", tipo: "tempo", custo: 165, desc: "+20% tempo de reação" },
      { id: "pagamento", nome: "Adicional Noturno", icone: "💵", tipo: "pagamento", custo: 250, desc: "+30% bônus por turno" },
      { id: "escudo", nome: "Chuteira com Trava", icone: "👟", tipo: "escudo", custo: 310, desc: "Evita 1 escorregão por turno" },
    ],
    tarefas: [
      { texto: "Torcedor pulando a placa de publicidade!", icone: "🚧", letras: 1, pagamento: 28, minNivel: 0 },
      { texto: "Vira-lata caramelo correndo pro gol!", icone: "🐕", letras: 1, pagamento: 32, minNivel: 0 },
      { texto: "Sinalizador escondido na mochila!", icone: "🧨", letras: 1, pagamento: 34, minNivel: 0 },
      { texto: "Fã tentando selfie com o camisa 10!", icone: "🤳", letras: 2, pagamento: 52, minNivel: 1 },
      { texto: "Drone suspeito descendo na área!", icone: "🛸", letras: 2, pagamento: 64, minNivel: 1 },
      { texto: "Invasor peladão em velocidade máxima!", icone: "🏃", letras: 2, pagamento: 78, minNivel: 2 },
      { texto: "Mascote invadiu a coletiva de imprensa!", icone: "🦁", letras: 3, pagamento: 118, minNivel: 3 },
    ],
  },
  {
    id: "medico",
    icone: "🩺",
    nome: "Plantonista de Hospital",
    tituloJogo: "Plantão QWERTY",
    resumo: "Alta precisão e nervos de aço: sequências longas com pagamentos gigantes.",
    temaClasse: "carreira-theme-medico",
    cardClasse: "carreira-alt-card--medico",
    tipoGameplay: "sequencia",
    tempoBaseMs: 2250,
    tempoPorLetraMs: 500,
    msgAcerto: "Paciente estabilizado!",
    msgErro: "Opa! Enfermeira precisou assumir.",
    msgTempo: "Demorou! O paciente foi pra outro plantão.",
    niveis: [
      "Interno",
      "Residente",
      "Plantonista",
      "Especialista",
      "Cirurgião-Chefe",
      "Prêmio Nobel",
    ],
    upgrades: [
      { id: "tempo", nome: "Estetoscópio Digital", icone: "🩺", tipo: "tempo", custo: 200, desc: "+20% tempo por procedimento" },
      { id: "pagamento", nome: "Consultório Particular", icone: "🏥", tipo: "pagamento", custo: 310, desc: "+30% honorários" },
      { id: "escudo", nome: "Equipe de Apoio", icone: "🛡️", tipo: "escudo", custo: 380, desc: "Salva 1 deslize por turno" },
    ],
    tarefas: [
      { texto: "Receitar dipirona e repouso", icone: "💊", letras: 3, pagamento: 45, minNivel: 0 },
      { texto: "Aplicar gelo em torção de tornozelo", icone: "🧊", letras: 4, pagamento: 62, minNivel: 0 },
      { texto: "Sutura rápida no supercílio", icone: "🩹", letras: 4, pagamento: 78, minNivel: 1 },
      { texto: "Ler eletrocardiograma no plantão", icone: "❤️", letras: 5, pagamento: 102, minNivel: 1 },
      { texto: "Reconstruir ligamento de atacante!", icone: "🦵", letras: 5, pagamento: 128, minNivel: 2 },
      { texto: "Cirurgia de precisão absoluta!", icone: "🔬", letras: 6, pagamento: 185, minNivel: 3 },
    ],
  },
];

/** @param {string} id */
export function carreiraPorId(id) {
  return CARREIRAS_ALT.find((c) => c.id === id) ?? CARREIRAS_ALT[0];
}

/** @returns {EstadoCarreiraUnica} */
function estadoCarreiraVazio(id) {
  return {
    nivel: 0,
    xp: 0,
    dinheiro: 0,
    feitos: 0,
    melhorSequencia: 0,
    upgrades: [],
    ...(id === "uber" ? { nota: 4.8 } : {}),
  };
}

/** @returns {Record<string, EstadoCarreiraUnica>} */
export function carregarProgressoCarreirasAlt() {
  /** @type {Record<string, EstadoCarreiraUnica>} */
  const padrao = {};
  for (const c of CARREIRAS_ALT) padrao[c.id] = estadoCarreiraVazio(c.id);
  try {
    if (typeof localStorage === "undefined") return padrao;
    const raw = localStorage.getItem(CAREER_PROGRESS_KEY);
    if (!raw) return padrao;
    const d = JSON.parse(raw);
    for (const c of CARREIRAS_ALT) {
      if (d?.[c.id] && typeof d[c.id] === "object") {
        padrao[c.id] = {
          ...padrao[c.id],
          ...d[c.id],
          upgrades: Array.isArray(d[c.id].upgrades) ? d[c.id].upgrades : [],
        };
      }
    }
    return padrao;
  } catch {
    return padrao;
  }
}

/** @param {Record<string, EstadoCarreiraUnica>} prog */
export function salvarProgressoCarreirasAlt(prog) {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(CAREER_PROGRESS_KEY, JSON.stringify(prog));
  } catch {
    /* ignore */
  }
}

/** XP total necessário para atingir o próximo nível (0..5). */
export function xpNecessarioParaNivel(nivel) {
  if (nivel <= 0) return 0;
  return nivel * 120 + (nivel - 1) * 40;
}

/** Calcula nível (0..5) a partir do XP total acumulado. */
export function nivelPorXp(xp) {
  let n = 0;
  for (let i = 1; i <= 5; i++) {
    if (xp >= xpNecessarioParaNivel(i)) n = i;
  }
  return n;
}

/** @param {CarreiraAltDef} carreira @param {number} nivel */
export function tituloNivelCarreira(carreira, nivel) {
  return carreira.niveis[Math.max(0, Math.min(carreira.niveis.length - 1, nivel))];
}

/** @param {CarreiraAltDef} carreira @param {number} nivel */
export function tarefasDesbloqueadasCarreira(carreira, nivel) {
  const disp = carreira.tarefas.filter((t) => t.minNivel <= nivel);
  return disp.length ? disp : carreira.tarefas;
}

/** @param {EstadoCarreiraUnica} st */
export function multiplicadoresUpgradesCarreira(st) {
  const ups = new Set(st?.upgrades ?? []);
  return {
    multTempo: ups.has("tempo") ? 1.2 : 1,
    multPagamento: ups.has("pagamento") ? 1.3 : 1,
    temEscudo: ups.has("escudo"),
  };
}

/**
 * Tenta comprar um upgrade para a carreira usando o saldo em R$ dela.
 * @param {Record<string, EstadoCarreiraUnica>} prog
 * @param {string} carreiraId
 * @param {string} upgradeId
 */
export function comprarUpgradeCarreira(prog, carreiraId, upgradeId) {
  const def = carreiraPorId(carreiraId);
  const st = prog[carreiraId];
  const up = def.upgrades.find((u) => u.id === upgradeId);
  if (!st || !up) return { ok: false, motivo: "Upgrade inválido." };
  if (st.upgrades.includes(upgradeId)) return { ok: false, motivo: "Já adquirido." };
  if (st.dinheiro < up.custo) return { ok: false, motivo: `Faltam R$ ${up.custo - st.dinheiro}.` };
  st.dinheiro -= up.custo;
  st.upgrades.push(upgradeId);
  salvarProgressoCarreirasAlt(prog);
  return { ok: true };
}

/**
 * Atualiza a confiança da diretoria (0–100) após uma partida da campanha.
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
 * Gera 3 vagas abertas apenas de seleções em má fase.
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
