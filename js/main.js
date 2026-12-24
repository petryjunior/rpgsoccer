import { POSITIONS, POSITION_LABEL, POSITION_SORT_ORDER, ZONE_LABEL, ZONES } from "./constants.js";
import {
  setTemaNarrativa,
  textoCartaoAmarelo,
  textoChuteParaForaAposDuelo,
  textoContextoPrimario,
  textoDueloGoleiro,
  textoExpulsao,
  textoFaltaMarcada,
  textoLesaoPorFalta,
  textoPronosticoLesaoCopa,
  textoPenaltiMarcadoPorFalta,
  textoResultadoPrimario,
  textoTransicaoGoleiro,
} from "./narrative.js?v=neon12";
import {
  chanceErrarFinalizacaoAposVencerGoleiro,
  escolherDuelistas,
  metricasDuelo,
  proximaZonaEPosse,
  proximoIntervaloMinutos,
  sortearAcrescimosProrrogacao,
  sortearAcrescimosTempo,
  sortearAtacanteTitular,
  sortearGoleiro,
  sortearZona,
  tipoFinalizacaoGoleiro,
} from "./match.js";
import { parametrosLetra } from "./qte.js";
import {
  SELECOES,
  elencoDaSelecao,
  elencoSelecaoCom12Reservas,
  jogadoresNacionaisParaPoolCampanha,
  selecaoPorId,
  urlBandeira,
} from "./national-teams.js";
import { ordenarEventosCalendarioCampanhaNoAno } from "./campaign-calendar-order.js";
import { gerarPoolCampanha } from "./campaign-pool.js";
import {
  adversariosNasRodadas,
  agregarClassificacao,
  aplicarResultadoNaLista,
  criarRng,
  embaralhar,
  forcaMediaSelecao,
  montarFinal,
  construirEliminatoriaCopa48,
  COPA_TOTAL_EQUIPES,
  jogadorQualificaParaMataMata48,
  montarOitavasDezesseisAvos,
  montarQuartasFifa,
  montarSemiFifa,
  ordenarGrupoFifa,
  partidasDoGrupo,
  ROTULO_FINAL_FIFA,
  ROTULOS_OITAVAS_FIFA,
  ROTULOS_QUARTAS_FIFA,
  ROTULOS_R32_FIFA_2026,
  ROTULOS_SEMI_FIFA,
  simularPlacar,
  simularPlacarCopaMundial,
  COPA_BONUS_MANDANTE_GRUPO,
  simularRodadaGruposExcetoJogoHumano,
  simularRodadaGruposCopaTodasAsPartidas,
  sortearGrupos,
  sortear48IdsCopa,
  completarIdsCopaAte48,
  montarEstadoCopaCom48Ids,
  simularResultadoEliminatorioCopaCpu,
} from "./world-cup.js?v=neon2";
import {
  carregarEstadoDoSave,
  gravarNovoSaveCopa,
  listarSavesCopaOrdenados,
  obterSaveCopaPorId,
  removerSaveCopa,
  serializarCopaEstadoParaJson,
  substituirSaveCopa,
} from "./copa-storage.js";
import { ordenarPorPosicao } from "./squadSort.js";
import { validarElenco, escalaçãoInicialDeConvocados23 } from "./squad.js?v=2";
import {
  getDificuldadeSessao,
  setDificuldadeSessao,
  multiplicadorTempoQtePorDificuldade,
  getTecladoVirtualModo,
  setTecladoVirtualModo,
  deveMostrarTecladoVirtualQte,
  isDispositivoTouch,
} from "./game-settings.js?v=neon3";
import {
  carregarCampanhaAtiva,
  salvarCampanhaAtiva,
  limparCampanhaAtiva,
  haCampanhaSalva,
  criarEstadoCampanhaNovo,
  validarConvocacao23,
  sugerirConvocacaoAutomatica23,
  aplicarConvocacaoNoEstado,
  montarTimeJogadorCampanhaParaPartida,
  proximoEventoPendente,
  criarCalendarioTemporada,
  arquivarEventosCalendarioCampanha,
  garantirEventoCopaMundialNoCalendarioAtual,
  jogouTudoAntesDoSlotCopaMundialNoCalendario,
  remendarConflitosCalendarioCampanhaAoCarregar,
  ANO_BASE_CAMPANHA,
  textoMesAno,
  textoMesAnoCurto,
  aplicarEfeitoPosPartidaCampanha,
  aplicarProgressaoFimDeJanela,
  aplicarOscilacaoPreCompeticao,
  aplicarOscilacaoMensalCampanha,
  incrementarIdadeElencoCampanha,
  processarAposentadoriaERegeneracaoCampanha,
  snapshotReferenciasTemporadaCampanha,
  aplicarResultadoPartidaTorneioCampanha,
  placarDisplayJogadorVsAdversario,
  textoRegrasClassificacaoTorneioCampanha,
  paragrafosHistoricoMataMataCampanha,
  repararFaseGruposTorneioCampanha,
  dadosTorneioContinental,
  confederacaoId,
  anoComEliminatoriasCopa,
  agregarPontosEliminatoriasDoAno,
  agregarSimulacaoOutrasConfederacoesWcq,
  finalizarClassificadosCopaMundial,
  copaAlvoEliminatoriasDoAno,
  anoEhCopaMundialCampanha,
  ANO_COPA_MUNDO_CAMPANHA,
  VAGAS_COPA_POR_CONFEDERACAO,
  textoRegrasEliminatoriasCopaCampanha,
  tituloEliminatoriasCopaMundial,
  registrarCampeaoCopaMundialCampanha,
  registrarCampeoesContinentaisAnoCampanha,
  listarCampeoesCampanhaOrdenados,
} from "./campaign.js?v=neon2";
import {
  aplicarRankingFifaAposEventoCalendarioCampanha,
  aplicarRankingFifaAposCopaCampanhaNoEstado,
  garantirCampanhaFifaRankingNoEstado,
  linhasRankingFifaOrdenadas,
} from "./campaign-fifa-ranking.js?v=neon2";
import {
  ARBITROS,
  arbitroPorId,
  sortearArbitroParaPartida,
  probFaltaCpuComArbitro,
  avaliarCartaoFaltaArbitro,
  arbitroMarcaPenaltiNaArea,
  ajustarAcrescimosComArbitro,
  simularAmostraArbitro,
} from "./referees.js?v=neon2";
import {
  EVENTOS_ALEATORIOS,
  CATEGORIA_EVENTO_LABEL,
  RARIDADE_EVENTO_LABEL,
  PROB_EVENTO_ALEATORIO_POR_LANCE,
  eventoAleatorioPorId,
  sortearEventoAleatorio,
  registrarEventoAleatorioVisto,
  descreverEfeitosEventoAleatorio,
} from "./random-events.js?v=neon2";
import {
  CARREIRAS_ALT,
  carreiraPorId,
  carregarProgressoCarreirasAlt,
  salvarProgressoCarreirasAlt,
  xpNecessarioParaNivel,
  nivelPorXp,
  tituloNivelCarreira,
  tarefasDesbloqueadasCarreira,
  multiplicadoresUpgradesCarreira,
  comprarUpgradeCarreira,
  atualizarConfiancaDiretoria,
  gerarVagasSelecoesEmCrise,
  sortearLetraCarreira,
} from "./careers.js?v=neon2";
import {
  montarSelecaoDaTerra,
  gerarLancesCopaViaLactea,
  gerarDiasIlhaDeserta,
  sortearLetraTwist,
} from "./plot-twists.js?v=neon9";
import {
  criarEstadoCopaViaLactea,
  simularCpuFaseCopaGalaxia,
  avancarFaseCopaGalaxia,
  jogoAtualTerraCopaGalaxia,
} from "./galactic-cup.js?v=neon10";

const els = {
  jogoRoot: document.getElementById("jogo-root"),
  telaInicio: document.getElementById("tela-inicio"),
  telaConfiguracoes: document.getElementById("tela-configuracoes"),
  telaCarregarCopa: document.getElementById("tela-carregar-copa"),
  carregarCopaLista: document.getElementById("carregar-copa-lista"),
  carregarCopaVazio: document.getElementById("carregar-copa-vazio"),
  btnCarregarCopaVoltar: document.getElementById("btn-carregar-copa-voltar"),
  telaAmistoso: document.getElementById("tela-amistoso"),
  btnMenuAmistoso: document.getElementById("btn-menu-amistoso"),
  amistosoCardsJogador: document.getElementById("amistoso-cards-jogador"),
  amistosoCardsCpu: document.getElementById("amistoso-cards-cpu"),
  btnConfirmarAmistoso: document.getElementById("btn-confirmar-amistoso"),
  btnVoltarMenu: document.getElementById("btn-voltar-menu"),
  telaCopa: document.getElementById("tela-copa"),
  copaPassoSelecao: document.getElementById("copa-passo-selecao"),
  copaPassoConvocacao: document.getElementById("copa-passo-convocacao"),
  copaPassoGrupos: document.getElementById("copa-passo-grupos"),
  copaCardsJogador: document.getElementById("copa-cards-jogador"),
  btnCopaIrConvocacao: document.getElementById("btn-copa-ir-convocacao"),
  btnCopaSortearGrupos: document.getElementById("btn-copa-sortear-grupos"),
  copaConvocacaoLista: document.getElementById("copa-convocacao-lista"),
  copaConvocacaoContador: document.getElementById("copa-convocacao-contador"),
  btnCopaConvocacaoAuto: document.getElementById("btn-copa-convocacao-auto"),
  btnCopaVoltarSelecaoConvoc: document.getElementById("btn-copa-voltar-selecao-convoc"),
  copaGruposIntro: document.getElementById("copa-grupos-intro"),
  copaGruposGrid: document.getElementById("copa-grupos-grid"),
  copaClassificacaoWrap: document.getElementById("copa-classificacao-wrap"),
  copaClassificacaoTodosWrap: document.getElementById("copa-classificacao-todos-wrap"),
  copaTabelasTodosGrupos: document.getElementById("copa-tabelas-todos-grupos"),
  copaTabelaGrupo: document.getElementById("copa-tabela-grupo"),
  copaHubMsg: document.getElementById("copa-hub-msg"),
  copaCelebracao: document.getElementById("copa-celebracao"),
  copaCelebracaoBandeira: document.getElementById("copa-celebracao-bandeira"),
  copaCelebracaoNome: document.getElementById("copa-celebracao-nome"),
  copaCelebracaoTexto: document.getElementById("copa-celebracao-texto"),
  copaEliminacao: document.getElementById("copa-eliminacao"),
  copaEliminacaoBandeira: document.getElementById("copa-eliminacao-bandeira"),
  copaEliminacaoNome: document.getElementById("copa-eliminacao-nome"),
  copaEliminacaoSub: document.getElementById("copa-eliminacao-sub"),
  copaEliminacaoTexto: document.getElementById("copa-eliminacao-texto"),
  copaResultadosRodadaWrap: document.getElementById("copa-resultados-rodada-wrap"),
  copaResultadosRodadaTitulo: document.getElementById("copa-resultados-rodada-titulo"),
  copaResultadosRodadaLista: document.getElementById("copa-resultados-rodada-lista"),
  copaChaveWrap: document.getElementById("copa-chave-wrap"),
  copaChave: document.getElementById("copa-chave"),
  copaSalvarNome: document.getElementById("copa-salvar-nome"),
  copaSalvarSobrescrever: document.getElementById("copa-salvar-sobrescrever"),
  btnCopaSalvar: document.getElementById("btn-copa-salvar"),
  copaSalvarFeedback: document.getElementById("copa-salvar-feedback"),
  copaHubSavesLista: document.getElementById("copa-hub-saves-lista"),
  btnCopaProximoJogo: document.getElementById("btn-copa-proximo-jogo"),
  btnCopaSimularProximoJogo: document.getElementById("btn-copa-simular-proximo-jogo"),
  btnCopaVerTabela: document.getElementById("btn-copa-ver-tabela"),
  btnCopaVerArtilheiros: document.getElementById("btn-copa-ver-artilheiros"),
  btnCopaVoltarInicioHub: document.getElementById("btn-copa-voltar-inicio-hub"),
  copaArtilheirosWrap: document.getElementById("copa-artilheiros-wrap"),
  copaArtilheirosLista: document.getElementById("copa-artilheiros-lista"),
  copaPenaltisOverlay: document.getElementById("copa-penaltis-overlay"),
  copaPenaltisTitulo: document.getElementById("copa-penaltis-titulo"),
  copaPenaltisTexto: document.getElementById("copa-penaltis-texto"),
  copaPenaltisEscolha: document.getElementById("copa-penaltis-escolha"),
  copaPenaltisLista: document.getElementById("copa-penaltis-lista"),
  copaPenaltisOrdem: document.getElementById("copa-penaltis-ordem"),
  copaPenaltisConfirmar: document.getElementById("copa-penaltis-confirmar"),
  copaPenaltisPlacar: document.getElementById("copa-penaltis-placar"),
  copaPenaltisHud: document.getElementById("copa-penaltis-hud"),
  copaPenaltisHudPlacar: document.getElementById("copa-penaltis-hud-placar"),
  copaPenaltisHudAcao: document.getElementById("copa-penaltis-hud-acao"),
  copaPenaltisHudQte: document.getElementById("copa-penaltis-hud-qte"),
  copaPenaltisHudQtePlacar: document.getElementById("copa-penaltis-hud-qte-placar"),
  copaPenaltisHudQteAcao: document.getElementById("copa-penaltis-hud-qte-acao"),
  amistosoErro: document.getElementById("amistoso-erro"),
  bandeiraJogadorPainel: document.getElementById("bandeira-jogador-painel"),
  nomeSelecaoJogadorPainel: document.getElementById("nome-selecao-jogador-painel"),
  bandeiraCpuPainel: document.getElementById("bandeira-cpu-painel"),
  nomeSelecaoCpuPainel: document.getElementById("nome-selecao-cpu-painel"),
  timeJogadorTit: document.getElementById("time-jogador-tit"),
  timeJogadorRes: document.getElementById("time-jogador-res"),
  timeCpuTit: document.getElementById("time-cpu-tit"),
  timeCpuRes: document.getElementById("time-cpu-res"),
  relogio: document.getElementById("relogio"),
  etapaTempo: document.getElementById("etapa-tempo"),
  placar: document.getElementById("placar"),
  subsInfo: document.getElementById("subs-info"),
  zonaBola: document.getElementById("zona-bola"),
  campoMarcadores: document.querySelectorAll(".campo-zona .marcador"),
  log: document.getElementById("log"),
  btnCentroRodada: document.getElementById("btn-centro-rodada"),
  btnVoltarMenuJogo: document.getElementById("btn-voltar-menu-jogo"),
  dueloOverlay: document.getElementById("duelo-overlay"),
  modalDuelo: document.getElementById("modal-duelo"),
  faseIntroDuelo: document.getElementById("fase-intro-duelo"),
  faseAcaoInicioDuelo: document.getElementById("fase-acao-inicio-duelo"),
  btnIniciarDueloCampo: document.getElementById("btn-iniciar-duelo-campo"),
  faseTransicao: document.getElementById("fase-transicao"),
  faseQte: document.getElementById("fase-qte"),
  faseResultado: document.getElementById("fase-resultado"),
  dueloTitulo: document.getElementById("duelo-titulo"),
  dueloTexto: document.getElementById("duelo-texto"),
  dueloDetalhe: document.getElementById("duelo-detalhe"),
  transicaoResumoCampo: document.getElementById("transicao-resumo-campo"),
  transicaoTexto: document.getElementById("transicao-texto"),
  transicaoPar: document.getElementById("transicao-par"),
  btnEncararGoleiro: document.getElementById("btn-encarar-goleiro"),
  resultadoTexto: document.getElementById("resultado-texto"),
  qteReacao: document.getElementById("qte-reacao"),
  qteReacaoLabel: document.getElementById("qte-reacao-label"),
  qteReacaoSub: document.getElementById("qte-reacao-sub"),
  qteBarra: document.getElementById("qte-barra"),
  qteTecladoVirtual: document.getElementById("qte-teclado-virtual"),
  btnQteToggleTeclado: document.getElementById("btn-qte-toggle-teclado"),
  qteDica: document.getElementById("qte-dica"),
  btnFecharLance: document.getElementById("btn-fechar-lance"),
  golOverlay: document.getElementById("gol-overlay"),
  golTitulo: document.getElementById("gol-titulo"),
  golSub: document.getElementById("gol-sub"),
  btnGolOk: document.getElementById("btn-gol-ok"),
  penaltisResultadoOverlay: document.getElementById("penaltis-resultado-overlay"),
  penaltisResultadoCartao: document.getElementById("penaltis-resultado-cartao"),
  penaltisResultadoTitulo: document.getElementById("penaltis-resultado-titulo"),
  penaltisResultadoSub: document.getElementById("penaltis-resultado-sub"),
  btnPenaltisResultadoOk: document.getElementById("btn-penaltis-resultado-ok"),
  fimJogoOverlay: document.getElementById("fim-jogo-overlay"),
  fimJogoTitulo: document.getElementById("fim-jogo-titulo"),
  fimJogoPlacar: document.getElementById("fim-jogo-placar"),
  btnFimJogoOk: document.getElementById("btn-fim-jogo-ok"),
  intervaloBanner: document.getElementById("intervalo-banner"),
  dueloRpgStrip: document.getElementById("duelo-rpg-strip"),
  btnPausa: document.getElementById("btn-pausa"),
  pausePanel: document.getElementById("pause-panel"),
  pauseStats: document.getElementById("pause-stats"),
  btnContinuarPausa: document.getElementById("btn-continuar-pausa"),
  telaCampanha: document.getElementById("tela-campanha"),
  campanhaPassoInicio: document.getElementById("campanha-passo-inicio"),
  campanhaPassoSelecao: document.getElementById("campanha-passo-selecao"),
  campanhaPassoConvocacao: document.getElementById("campanha-passo-convocacao"),
  campanhaPassoHub: document.getElementById("campanha-passo-hub"),
  btnCampanhaContinuar: document.getElementById("btn-campanha-continuar"),
  btnCampanhaNova: document.getElementById("btn-campanha-nova"),
  btnCampanhaVoltarInicio: document.getElementById("btn-campanha-voltar-inicio"),
  campanhaCardsSelecao: document.getElementById("campanha-cards-selecao"),
  btnCampanhaConfirmarSelecao: document.getElementById("btn-campanha-confirmar-selecao"),
  btnCampanhaVoltarInicio2: document.getElementById("btn-campanha-voltar-inicio-2"),
  campanhaConvocacaoLista: document.getElementById("campanha-convocacao-lista"),
  campanhaConvocacaoContador: document.getElementById("campanha-convocacao-contador"),
  btnCampanhaConfirmarConvocacao: document.getElementById("btn-campanha-confirmar-convocacao"),
  btnCampanhaConvocacaoAuto: document.getElementById("btn-campanha-convocacao-auto"),
  btnCampanhaVoltarHubConvoc: document.getElementById("btn-campanha-voltar-hub-convoc"),
  campanhaHubPaneInicio: document.getElementById("campanha-hub-pane-inicio"),
  campanhaHubPaneCompeticoes: document.getElementById("campanha-hub-pane-competicoes"),
  campanhaHubPaneCalendario: document.getElementById("campanha-hub-pane-calendario"),
  campanhaHubPaneCampeoes: document.getElementById("campanha-hub-pane-campeoes"),
  campanhaHubPaneRanking: document.getElementById("campanha-hub-pane-ranking"),
  btnCampanhaVistaInicio: document.getElementById("btn-campanha-vista-inicio"),
  btnCampanhaVistaCompeticoes: document.getElementById("btn-campanha-vista-competicoes"),
  btnCampanhaVistaCalendario: document.getElementById("btn-campanha-vista-calendario"),
  btnCampanhaVistaCampeoes: document.getElementById("btn-campanha-vista-campeoes"),
  btnCampanhaVistaRanking: document.getElementById("btn-campanha-vista-ranking"),
  campanhaHubCabecalhoJogador: document.getElementById("campanha-hub-cabecalho-jogador"),
  campanhaHubProximoJogoConteudo: document.getElementById("campanha-hub-proximo-jogo-conteudo"),
  campanhaHubTabelasProximo: document.getElementById("campanha-hub-tabelas-proximo"),
  campanhaHubCalAnoSelect: document.getElementById("campanha-hub-cal-ano-select"),
  campanhaHubCampeoesAnoSelect: document.getElementById("campanha-hub-campeoes-ano-select"),
  campanhaHubCampeoesCompSelect: document.getElementById("campanha-hub-campeoes-comp-select"),
  campanhaHubCampeoesConteudo: document.getElementById("campanha-hub-campeoes-conteudo"),
  campanhaHubRankingConteudo: document.getElementById("campanha-hub-ranking-conteudo"),
  campanhaHubEventosTituloAno: document.getElementById("campanha-hub-eventos-titulo-ano"),
  campanhaHubEventos: document.getElementById("campanha-hub-eventos"),
  campanhaHubTorneio: document.getElementById("campanha-hub-torneio"),
  campanhaHubEliminatorias: document.getElementById("campanha-hub-elims"),
  btnCampanhaJogarProximo: document.getElementById("btn-campanha-jogar-proximo"),
  btnCampanhaSimularProximo: document.getElementById("btn-campanha-simular-proximo"),
  btnCampanhaRefazerConvocacao: document.getElementById("btn-campanha-refazer-convocacao"),
  btnCampanhaHubVoltarMenu: document.getElementById("btn-campanha-hub-voltar-menu"),
  btnCampanhaCopa2030: document.getElementById("btn-campanha-copa-2030"),
  campanhaSimOverlay: document.getElementById("campanha-sim-resultado-overlay"),
  campanhaSimResultadoConteudo: document.getElementById("campanha-sim-resultado-conteudo"),
  btnCampanhaSimResultadoOk: document.getElementById("btn-campanha-sim-resultado-ok"),
};

const CANSACO_DUELO = 4;
const ATTR_MIN = 1;
const ATTR_MAX = 99;
const BONUS_STREAK_DUELO = 10;
/** Chance do adversário “cometer falta” após vitória no duelo de campo (sem QTE). */
const CPU_PROB_FALTA = 0.3;
const FATOR_DEBUFF_EXPULSAO = 0.93;
/** Chance de o jogador faltado (quem sofre a falta) se lesionar. */
const PROB_LESAO_APOS_FALTA = 0.1;
/** Menos que isto em campo (titulares não expulsos) = jogo encerrado por W.O. 3×0. */
const MIN_JOGADORES_EM_CAMPO = 7;

/** @type {Map<string, { ataque: number, defesa: number }>} */
const statsBasePartida = new Map();
/** Stats ao entrar no jogo (amistoso) — restauradas a cada nova partida. */
const statsElencoLimpo = new Map();
/** Campanha: minutos em campo como titular (humano) na partida atual. */
const minutosCampanhaPartidaPorId = new Map();
/** @type {Map<string, number>} faltas no jogo por id do jogador */
const faltasPorJogador = new Map();
/** @type {Set<string>} jogadores já amarelados na partida atual */
const amarelosPartidaPorId = new Set();
/** @type {import('./referees.js').ArbitroPerfil | null} */
let arbitroPartidaAtual = null;
/** @type {import('./referees.js').ArbitroPerfil | null} */
let arbitroForcadoProximoJogo = null;
let cartoesAmarelosPartida = 0;
let cartoesVermelhosPartida = 0;
let eventoAleatorioDisparadoNaPartida = false;
/** @type {import('./random-events.js').EventoAleatorioDef | null} */
let eventoAleatorioForcadoProximoJogo = null;
/** @type {Map<string, { ataque: number, defesa: number }>} vitórias seguidas por papel (ataque/defesa) */
const streakDueloPorJogador = new Map();
/** Após expulsar titular/reserva seu, pausa ao fechar o lance para ajustar escalação. */
let aguardandoPausaPorExpulsaoHumana = false;
/** Tempo com o feedback na tela antes de seguir para o resultado (falha: tecla errada ou fim do tempo). */
const QTE_FEEDBACK_FALHA_MS = 1150;
const QTE_FEEDBACK_ACERTO_MS = 280;
/** Intervalo entre 3→2→1: um único valor sorteado por lance (mesmo tempo nos 3 passos). */
const QTE_COUNTDOWN_MS_MIN = 260;
const QTE_COUNTDOWN_MS_MAX = 1800;
/** Pausa entre cada minuto exibido no relógio (entre lances). Menor = partida “corre” mais rápido. */
const RELOGIO_MS_POR_MINUTO = 400;
/** Quantos jogadores a tabela de artilheiros do hub da Copa exibe. */
const COPA_ARTILHEIROS_HUB_MAX = 10;

function aplicarMultiplicadorMsQte(ms) {
  const m = multiplicadorTempoQtePorDificuldade();
  return Math.max(40, Math.round(Number(ms) * m));
}

/**
 * Parâmetros de letra QTE com dificuldade da sessão (±25 % vs média no tempo).
 * @param {number} ratio
 */
function parametrosLetraDificuldade(ratio) {
  const p = parametrosLetra(ratio);
  return { ...p, tempoLimiteMs: aplicarMultiplicadorMsQte(p.tempoLimiteMs) };
}

function sortearIntervaloContagemQte() {
  const a = QTE_COUNTDOWN_MS_MIN;
  const b = QTE_COUNTDOWN_MS_MAX;
  const base = a + Math.floor(Math.random() * (b - a + 1));
  return aplicarMultiplicadorMsQte(base);
}

/** ms → segundos para texto do QTE (3 casas decimais, vírgula decimal pt-BR). */
function fmtSegundosExatos(ms) {
  const n = Number(ms);
  if (!Number.isFinite(n)) return "0,000";
  const s = n / 1000;
  return s.toLocaleString("pt-BR", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
    useGrouping: false,
  });
}

/**
 * @param {object} jogador seu titular no lance
 * @param {object} adversario titular da CPU
 * @param {boolean} jogadorComBola
 */
function aplicarCansacoDueloCampo(jogador, adversario, jogadorComBola) {
  if (jogadorComBola) {
    jogador.ataque = Math.max(ATTR_MIN, jogador.ataque - CANSACO_DUELO);
    adversario.defesa = Math.max(ATTR_MIN, adversario.defesa - CANSACO_DUELO);
  } else {
    jogador.defesa = Math.max(ATTR_MIN, jogador.defesa - CANSACO_DUELO);
    adversario.ataque = Math.max(ATTR_MIN, adversario.ataque - CANSACO_DUELO);
  }
}

/** @param {object} atacante @param {object} goleiro */
function aplicarCansacoDueloGoleiro(atacante, goleiro) {
  atacante.ataque = Math.max(ATTR_MIN, atacante.ataque - CANSACO_DUELO);
  goleiro.defesa = Math.max(ATTR_MIN, goleiro.defesa - CANSACO_DUELO);
}

function snapshotElencoLimpo() {
  statsElencoLimpo.clear();
  for (const j of [
    ...timeJogador.titulares,
    ...timeJogador.reservas,
    ...timeCpu.titulares,
    ...timeCpu.reservas,
  ]) {
    statsElencoLimpo.set(j.id, { ataque: j.ataque, defesa: j.defesa });
  }
}

function resetMinutosCampanhaPartida() {
  minutosCampanhaPartidaPorId.clear();
}

/** Soma `delta` minutos a cada titular atual do humano (só campanha, partida ativa). */
function creditarMinutosCampanhaHumanoPorDeltaTitulares(delta) {
  const d = Math.floor(Number(delta));
  if (tipoModoJogo !== "campanha" || !partidaAtiva || d <= 0) return;
  for (const j of timeJogador.titulares) {
    minutosCampanhaPartidaPorId.set(j.id, (minutosCampanhaPartidaPorId.get(j.id) ?? 0) + d);
  }
}

/** Bônus raro: algum atributo acima do snapshot do apito (ex.: duelos sem desgaste líquido). */
function coletarIdsBonusAttrCampanhaHumano() {
  const out = new Set();
  if (tipoModoJogo !== "campanha") return out;
  for (const j of [...timeJogador.titulares, ...timeJogador.reservas]) {
    const s = statsElencoLimpo.get(j.id);
    if (!s) continue;
    if (j.ataque > s.ataque || j.defesa > s.defesa) out.add(j.id);
  }
  return out;
}

/** @returns {import('./campaign-calendar.js').EventoCampanha | null} */
function campanhaEventoDePartidaAtual() {
  if (tipoModoJogo !== "campanha" || !campanhaEstadoMemoria || !campanhaEventoAtualId) return null;
  return campanhaEstadoMemoria.eventos.find((e) => e.id === campanhaEventoAtualId) ?? null;
}

function campanhaDisciplinaCompeticaoAtiva() {
  const ev = campanhaEventoDePartidaAtual();
  return Boolean(ev && (ev.tipo === "torneio_continental" || ev.tipo === "eliminatorias_copa"));
}

function campanhaDisciplinaEliminatoriasCopa() {
  const ev = campanhaEventoDePartidaAtual();
  return Boolean(ev && ev.tipo === "eliminatorias_copa");
}

function campanhaLesoesPersistentesCompeticao() {
  const ev = campanhaEventoDePartidaAtual();
  return Boolean(ev && ev.tipo === "torneio_continental");
}

function garantirCamposDisciplinaCampanhaNoEstado() {
  if (!campanhaEstadoMemoria) return;
  const est = campanhaEstadoMemoria;
  if (!est.campanhaLesoesHumano || typeof est.campanhaLesoesHumano !== "object") {
    est.campanhaLesoesHumano = {};
  }
  if (!est.campanhaJogosSuspensao || typeof est.campanhaJogosSuspensao !== "object") {
    est.campanhaJogosSuspensao = {};
  }
  if (!est.campanhaAmarelosAcumulado || typeof est.campanhaAmarelosAcumulado !== "object") {
    est.campanhaAmarelosAcumulado = {};
  }
  if (!Array.isArray(est.campanhaSuspensaoRelatorioFim)) est.campanhaSuspensaoRelatorioFim = [];
}

/** Igual à Copa: snapshot no apito para consumir suspensão/lesão após a partida (jogo real ou simulação no hub). */
function gravarSnapshotDisciplinaCampanhaCompSeAtiva() {
  if (tipoModoJogo !== "campanha" || !campanhaEstadoMemoria || !campanhaDisciplinaCompeticaoAtiva()) return;
  garantirCamposDisciplinaCampanhaNoEstado();
  const est = campanhaEstadoMemoria;
  const lh = est.campanhaLesoesHumano ?? {};
  est._snapCampanhaCompInicioPartida = {
    jogosSuspensao: { ...(est.campanhaJogosSuspensao ?? {}) },
    lesoesHumano: Object.fromEntries(
      Object.keys(lh).map((k) => [k, { partidasFora: lh[k].partidasFora }]),
    ),
  };
}

function restaurarElencoParaNovaPartida() {
  for (const j of [
    ...timeJogador.titulares,
    ...timeJogador.reservas,
    ...timeCpu.titulares,
    ...timeCpu.reservas,
  ]) {
    const s = statsElencoLimpo.get(j.id);
    if (s) {
      j.ataque = s.ataque;
      j.defesa = s.defesa;
    }
    delete j.expulso;
    delete j.lesionado;
    delete j.copaLesaoPartidasFora;
  }
  faltasPorJogador.clear();
  amarelosPartidaPorId.clear();
  cartoesAmarelosPartida = 0;
  cartoesVermelhosPartida = 0;
  eventoAleatorioDisparadoNaPartida = false;
  atualizarHudArbitro();
  timeJogador._debuffExpulsaoAplicado = false;
  timeCpu._debuffExpulsaoAplicado = false;
}

/** @param {{ titulares: object[], reservas: object[] }} time */
function aplicarDebuffPrimeiraExpulsao(time) {
  if (time._debuffExpulsaoAplicado) return;
  time._debuffExpulsaoAplicado = true;
  for (const j of [...time.titulares, ...time.reservas]) {
    j.ataque = Math.max(ATTR_MIN, Math.round(j.ataque * FATOR_DEBUFF_EXPULSAO));
    j.defesa = Math.max(ATTR_MIN, Math.round(j.defesa * FATOR_DEBUFF_EXPULSAO));
  }
}

/** @param {object} j */
function timeDoElenco(j) {
  if (timeJogador.titulares.includes(j) || timeJogador.reservas.includes(j)) return timeJogador;
  return timeCpu;
}

/** Titular bloqueado por lesão/suspensão (Copa ou competições de campanha com disciplina). */
function jogadorHumanoBloqueadoTitularCopa(nome) {
  if (tipoModoJogo === "campanha" && campanhaDisciplinaCompeticaoAtiva() && campanhaEstadoMemoria && metaSelecaoJogador) {
    garantirCamposDisciplinaCampanhaNoEstado();
    const k = chaveArtilheiroCopa(metaSelecaoJogador.id, nome);
    const les = campanhaEstadoMemoria.campanhaLesoesHumano?.[k]?.partidasFora ?? 0;
    const sus = campanhaEstadoMemoria.campanhaJogosSuspensao?.[k] ?? 0;
    return les > 0 || sus > 0;
  }
  if (tipoModoJogo !== "copa" || !copaEstado || !metaSelecaoJogador) return false;
  const k = chaveArtilheiroCopa(metaSelecaoJogador.id, nome);
  const les = copaEstado.lesoesHumano?.[k]?.partidasFora ?? 0;
  const sus = copaEstado.jogosSuspensao?.[k] ?? 0;
  return les > 0 || sus > 0;
}

/**
 * @param {object} j
 * @param {"amarelo" | "vermelho"} tipo
 */
function registrarDisciplinaCopaHumanoAposCartao(j, tipo) {
  if (timeDoElenco(j) !== timeJogador) return;
  if (tipoModoJogo === "campanha" && campanhaDisciplinaCompeticaoAtiva() && campanhaEstadoMemoria && metaSelecaoJogador) {
    garantirCamposDisciplinaCampanhaNoEstado();
    const est = campanhaEstadoMemoria;
    const k = chaveArtilheiroCopa(metaSelecaoJogador.id, j.nome);
    if (tipo === "vermelho") {
      est.campanhaAmarelosAcumulado[k] = 0;
      est.campanhaJogosSuspensao[k] = 1;
      est.campanhaSuspensaoRelatorioFim.push({ nome: j.nome, motivo: "vermelho" });
      return;
    }
    const limiteAmarelos = campanhaDisciplinaEliminatoriasCopa() ? 3 : 2;
    const ac = (est.campanhaAmarelosAcumulado[k] ?? 0) + 1;
    est.campanhaAmarelosAcumulado[k] = ac;
    if (ac >= limiteAmarelos) {
      est.campanhaAmarelosAcumulado[k] = 0;
      est.campanhaJogosSuspensao[k] = 1;
      est.campanhaSuspensaoRelatorioFim.push({
        nome: j.nome,
        motivo: limiteAmarelos === 3 ? "tres amarelos" : "dois amarelos",
      });
    }
    return;
  }
  if (tipoModoJogo !== "copa" || !copaEstado || !metaSelecaoJogador) return;
  const k = chaveArtilheiroCopa(metaSelecaoJogador.id, j.nome);
  if (!copaEstado.amarelosAcumulado) copaEstado.amarelosAcumulado = {};
  if (!copaEstado.jogosSuspensao) copaEstado.jogosSuspensao = {};
  if (!copaEstado.suspensaoRelatorioFim) copaEstado.suspensaoRelatorioFim = [];
  if (tipo === "vermelho") {
    copaEstado.amarelosAcumulado[k] = 0;
    copaEstado.jogosSuspensao[k] = 1;
    copaEstado.suspensaoRelatorioFim.push({ nome: j.nome, motivo: "vermelho" });
    return;
  }
  const ac = (copaEstado.amarelosAcumulado[k] ?? 0) + 1;
  copaEstado.amarelosAcumulado[k] = ac;
  if (ac >= 2) {
    copaEstado.amarelosAcumulado[k] = 0;
    copaEstado.jogosSuspensao[k] = 1;
    copaEstado.suspensaoRelatorioFim.push({ nome: j.nome, motivo: "dois amarelos" });
  }
}

function aplicarRestricoesCopaNoElencoHumano() {
  const campComp =
    tipoModoJogo === "campanha" &&
    campanhaDisciplinaCompeticaoAtiva() &&
    campanhaEstadoMemoria &&
    metaSelecaoJogador;
  if (tipoModoJogo !== "copa" && !campComp) return;
  if (tipoModoJogo === "copa" && (!copaEstado || !metaSelecaoJogador)) return;
  if (campComp) garantirCamposDisciplinaCampanhaNoEstado();
  const tagComp = campComp ? "Competição" : "Copa";
  let mudou = true;
  let guarda = 0;
  while (mudou && guarda < 80) {
    guarda++;
    mudou = false;
    for (let i = 0; i < timeJogador.titulares.length; i++) {
      const t = timeJogador.titulares[i];
      if (!jogadorHumanoBloqueadoTitularCopa(t.nome)) continue;
      for (let r = 0; r < timeJogador.reservas.length; r++) {
        const res = timeJogador.reservas[r];
        if (jogadorHumanoBloqueadoTitularCopa(res.nome)) continue;
        [timeJogador.titulares[i], timeJogador.reservas[r]] = [
          timeJogador.reservas[r],
          timeJogador.titulares[i],
        ];
        const v = validarElenco(timeJogador.titulares, timeJogador.reservas, {
          ...opcoesValidarElencoHumano(),
          durantePartida: elencoPermiteRelaxarReservasPorPosicao(),
        });
        if (!v.ok) {
          [timeJogador.titulares[i], timeJogador.reservas[r]] = [
            timeJogador.reservas[r],
            timeJogador.titulares[i],
          ];
          continue;
        }
        appendLog(
          `<strong>${tagComp}.</strong> ${escapeHtml(res.nome)} assume a titular no lugar de ${escapeHtml(t.nome)} (lesão ou suspensão).`,
        );
        mudou = true;
        break;
      }
    }
  }
}

function sortearPartidasForaLesaoCopa(rng) {
  const t = rng();
  if (t < 0.42) return 0;
  if (t < 0.78) return 1;
  return 2;
}

function consumirLesaoESuspensaoCopaAposPartida() {
  if (!copaEstado?._snapCopaInicioPartida) return;
  const snap = copaEstado._snapCopaInicioPartida;
  if (!copaEstado.jogosSuspensao) copaEstado.jogosSuspensao = {};
  if (!copaEstado.lesoesHumano) copaEstado.lesoesHumano = {};
  for (const k of Object.keys(snap.jogosSuspensao ?? {})) {
    if ((copaEstado.jogosSuspensao[k] ?? 0) > 0) {
      copaEstado.jogosSuspensao[k]--;
      if (copaEstado.jogosSuspensao[k] <= 0) delete copaEstado.jogosSuspensao[k];
    }
  }
  for (const k of Object.keys(snap.lesoesHumano ?? {})) {
    const cur = copaEstado.lesoesHumano[k];
    if (cur && cur.partidasFora > 0) {
      cur.partidasFora--;
      if (cur.partidasFora <= 0) delete copaEstado.lesoesHumano[k];
    }
  }
  delete copaEstado._snapCopaInicioPartida;
}

function processarLesoesFinaisCopaHumano() {
  if (!copaEstado || !metaSelecaoJogador || tipoModoJogo !== "copa") return;
  if (!copaEstado.lesoesHumano) copaEstado.lesoesHumano = {};
  const sid = metaSelecaoJogador.id;
  const vistos = new Set();
  for (const j of [...timeJogador.titulares, ...timeJogador.reservas]) {
    if (!j.lesionado) continue;
    const k = chaveArtilheiroCopa(sid, j.nome);
    if (vistos.has(k)) continue;
    vistos.add(k);
    const n =
      j.copaLesaoPartidasFora !== undefined
        ? j.copaLesaoPartidasFora
        : sortearPartidasForaLesaoCopa(copaEstado.rng);
    delete j.copaLesaoPartidasFora;
    if (n > 0) {
      copaEstado.lesoesHumano[k] = { partidasFora: n };
    }
    const nm = escapeHtml(j.nome);
    appendLog(
      `<strong>Copa — lesão.</strong> ${textoPronosticoLesaoCopa(n, nm)}`,
    );
  }
}

function logSuspensaoRelatorioFimCopa() {
  if (!copaEstado?.suspensaoRelatorioFim?.length) return;
  for (const x of copaEstado.suspensaoRelatorioFim) {
    const m =
      x.motivo === "vermelho" ? "cartão vermelho" : "segundo cartão amarelo (acumulado)";
    appendLog(
      `<strong>Copa — disciplina.</strong> ${escapeHtml(x.nome)} cumprirá suspensão no próximo jogo (${m}).`,
    );
  }
  copaEstado.suspensaoRelatorioFim = [];
}

/** Após o apito final (tempo regulamentar, prorrogação ou pênaltis). */
function aplicarEfeitosPosJogoCopaLesaoDisciplina() {
  consumirLesaoESuspensaoCopaAposPartida();
  processarLesoesFinaisCopaHumano();
  logSuspensaoRelatorioFimCopa();
}

function consumirLesaoESuspensaoCampanhaCompAposPartida() {
  if (!campanhaEstadoMemoria?._snapCampanhaCompInicioPartida) return;
  garantirCamposDisciplinaCampanhaNoEstado();
  const est = campanhaEstadoMemoria;
  const snap = est._snapCampanhaCompInicioPartida;
  for (const k of Object.keys(snap.jogosSuspensao ?? {})) {
    if ((est.campanhaJogosSuspensao[k] ?? 0) > 0) {
      est.campanhaJogosSuspensao[k]--;
      if (est.campanhaJogosSuspensao[k] <= 0) delete est.campanhaJogosSuspensao[k];
    }
  }
  for (const k of Object.keys(snap.lesoesHumano ?? {})) {
    const cur = est.campanhaLesoesHumano[k];
    if (cur && cur.partidasFora > 0) {
      cur.partidasFora--;
      if (cur.partidasFora <= 0) delete est.campanhaLesoesHumano[k];
    }
  }
  delete est._snapCampanhaCompInicioPartida;
}

function processarLesoesFinaisCampanhaCompHumano() {
  if (!campanhaEstadoMemoria || !metaSelecaoJogador || !campanhaLesoesPersistentesCompeticao()) return;
  garantirCamposDisciplinaCampanhaNoEstado();
  const est = campanhaEstadoMemoria;
  const sid = metaSelecaoJogador.id;
  const vistos = new Set();
  for (const j of [...timeJogador.titulares, ...timeJogador.reservas]) {
    if (!j.lesionado) continue;
    const k = chaveArtilheiroCopa(sid, j.nome);
    if (vistos.has(k)) continue;
    vistos.add(k);
    let hk = 0;
    for (let i = 0; i < k.length; i++) hk = (hk * 31 + k.charCodeAt(i)) >>> 0;
    const n =
      j.copaLesaoPartidasFora !== undefined
        ? j.copaLesaoPartidasFora
        : sortearPartidasForaLesaoCopa(criarRng((est.seedCampanha ^ hk) >>> 0));
    delete j.copaLesaoPartidasFora;
    if (n > 0) {
      est.campanhaLesoesHumano[k] = { partidasFora: n };
    }
    const nm = escapeHtml(j.nome);
    appendLog(`<strong>Competição — lesão.</strong> ${textoPronosticoLesaoCopa(n, nm)}`);
  }
}

function logSuspensaoRelatorioFimCampanha() {
  if (!campanhaEstadoMemoria?.campanhaSuspensaoRelatorioFim?.length) return;
  for (const x of campanhaEstadoMemoria.campanhaSuspensaoRelatorioFim) {
    const m =
      x.motivo === "vermelho"
        ? "cartão vermelho"
        : x.motivo === "tres amarelos"
          ? "terceiro cartão amarelo (acumulado)"
          : "segundo cartão amarelo (acumulado)";
    appendLog(
      `<strong>Competição — disciplina.</strong> ${escapeHtml(x.nome)} cumprirá suspensão no próximo jogo (${m}).`,
    );
  }
  campanhaEstadoMemoria.campanhaSuspensaoRelatorioFim = [];
}

function aplicarEfeitosPosJogoCampanhaCompeticaoLesaoDisciplina() {
  if (!campanhaEstadoMemoria || !campanhaDisciplinaCompeticaoAtiva()) return;
  consumirLesaoESuspensaoCampanhaCompAposPartida();
  if (campanhaLesoesPersistentesCompeticao()) {
    processarLesoesFinaisCampanhaCompHumano();
  }
  logSuspensaoRelatorioFimCampanha();
}

/**
 * Registra falta, cartões e expulsão; devolve linhas HTML para o resultado.
 * @param {object} j
 */
function aplicarFaltaNoJogador(j) {
  const n = (faltasPorJogador.get(j.id) ?? 0) + 1;
  faltasPorJogador.set(j.id, n);
  const fmt = spanNomeJogador;
  const lines = [textoFaltaMarcada(j, fmt)];
  const jaAmarelo = amarelosPartidaPorId.has(j.id);
  const dec = avaliarCartaoFaltaArbitro(arbitroPartidaAtual, n, jaAmarelo);
  const nomeArb = arbitroPartidaAtual ? arbitroPartidaAtual.nome : "O árbitro";

  if (dec.cartao === "amarelo" && !j.expulso) {
    amarelosPartidaPorId.add(j.id);
    cartoesAmarelosPartida++;
    lines.push(textoCartaoAmarelo(j, fmt));
    registrarDisciplinaCopaHumanoAposCartao(j, "amarelo");
  } else if (dec.cartao === "segundo_amarelo" && !j.expulso) {
    cartoesAmarelosPartida++;
    cartoesVermelhosPartida++;
    j.expulso = true;
    lines.push(
      `<strong>${nomeArb}</strong> aplica o segundo amarelo — ${textoExpulsao(j, fmt)}`,
    );
    registrarDisciplinaCopaHumanoAposCartao(j, "vermelho");
    aplicarDebuffPrimeiraExpulsao(timeDoElenco(j));
    if (timeDoElenco(j) === timeJogador) aguardandoPausaPorExpulsaoHumana = true;
  } else if (dec.cartao === "vermelho_direto" && !j.expulso) {
    cartoesVermelhosPartida++;
    j.expulso = true;
    lines.push(
      `<strong>Cartão vermelho direto!</strong> ${nomeArb} não perdoa a entrada de ${fmt(j)} — está expulso!`,
    );
    registrarDisciplinaCopaHumanoAposCartao(j, "vermelho");
    aplicarDebuffPrimeiraExpulsao(timeDoElenco(j));
    if (timeDoElenco(j) === timeJogador) aguardandoPausaPorExpulsaoHumana = true;
  } else if (dec.advertenciaVerbal && !j.expulso) {
    lines.push(`${nomeArb} dá uma bronca em ${fmt(j)}, mas segura o cartão.`);
  }
  atualizarHudArbitro();
  return lines;
}

/**
 * Quem sofre a falta pode se lesionar (não confundir com o infrator).
 * @param {object | null | undefined} vitima
 * @returns {string[]}
 */
function tentarLesaoJogadorFaltado(vitima) {
  if (!vitima || vitima.lesionado || vitima.expulso) return [];
  if (Math.random() >= PROB_LESAO_APOS_FALTA) return [];
  vitima.lesionado = true;
  if (tipoModoJogo === "copa" && copaEstado) {
    vitima.copaLesaoPartidasFora = sortearPartidasForaLesaoCopa(copaEstado.rng);
  } else if (tipoModoJogo === "campanha" && campanhaLesoesPersistentesCompeticao() && campanhaEstadoMemoria) {
    let h = 0;
    const id = String(vitima.id ?? "");
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    vitima.copaLesaoPartidasFora = sortearPartidasForaLesaoCopa(
      criarRng((campanhaEstadoMemoria.seedCampanha ^ h) >>> 0),
    );
  }
  return [textoLesaoPorFalta(vitima, spanNomeJogador)];
}

function temTitularLesionadoHumano() {
  return timeJogador.titulares.some((j) => j.lesionado);
}

/** True enquanto o relógio não pode avançar até trocar o lesionado. */
let precisaResolverLesaoHumano = false;

function bloquearPorLesaoHumanoAposLance() {
  precisaResolverLesaoHumano = true;
  jogoPausado = true;
  pintarEstatisticasPausa();
  sincronizarUiPausa();
  appendLog(
    "<strong>Lesão.</strong> Substitua o titular lesionado (símbolo na escalação) por um reserva. Esta troca não conta nas 5 substituições.",
  );
  alert(
    "Um titular está lesionado. Use Pausar (se necessário), clique no titular lesionado e em um reserva para trocar. Essa substituição não consome uma das 5 trocas.",
  );
}

/** Troca automaticamente titulares lesionados do CPU por reservas válidas. */
function substituirLesionadosTitularCpu() {
  let mudou = false;
  for (let ti = 0; ti < timeCpu.titulares.length; ti++) {
    const tit = timeCpu.titulares[ti];
    if (!tit.lesionado) continue;
    let swapped = false;
    for (let k = 0; k < 120; k++) {
      const ri = Math.floor(Math.random() * timeCpu.reservas.length);
      const res = timeCpu.reservas[ri];
      if (jogadorJaSubstituidoNaoPodeVoltar(res.id)) continue;
      [timeCpu.titulares[ti], timeCpu.reservas[ri]] = [timeCpu.reservas[ri], timeCpu.titulares[ti]];
      const v = validarElenco(timeCpu.titulares, timeCpu.reservas, {
        ...opcoesValidarElencoCpu(),
        durantePartida: elencoPermiteRelaxarReservasPorPosicao(),
      });
      if (v.ok) {
        jogadoresSubstituidosForaIds.add(tit.id);
        appendLog(
          `Lesão no adversário: ${res.nome} entra no lugar de ${tit.nome}.`,
        );
        swapped = true;
        mudou = true;
        break;
      }
      [timeCpu.titulares[ti], timeCpu.reservas[ri]] = [timeCpu.reservas[ri], timeCpu.titulares[ti]];
    }
    if (!swapped) {
      appendLog(
        `O adversário não conseguiu substituir o lesionado ${tit.nome} mantendo o elenco válido.`,
      );
    }
  }
  if (mudou) {
    renderEscalacoes(null);
    atualizarSubsHud();
  }
}

/** Titulares que ainda estão em campo (não expulsos). Lesionados contam enquanto não são substituídos. */
function contarTitularesEmCampo(/** @type {{ titulares: object[] }} */ time) {
  return time.titulares.filter((/** @type {{ expulso?: boolean }} */ j) => !j.expulso).length;
}

/**
 * Regra FIFA: mínimo 7 em campo; com 6 ou menos o jogo acaba em W.O. 3×0 para o adversário.
 * @returns {boolean} true se encerrou a partida (W.O. ou empate anômalo).
 */
function tentarEncerrarPartidaPorMinimoJogadoresEmCampo() {
  const nHum = contarTitularesEmCampo(timeJogador);
  const nCpu = contarTitularesEmCampo(timeCpu);
  if (nHum >= MIN_JOGADORES_EM_CAMPO && nCpu >= MIN_JOGADORES_EM_CAMPO) return false;

  if (nHum < MIN_JOGADORES_EM_CAMPO && nCpu < MIN_JOGADORES_EM_CAMPO) {
    appendLog(
      "<strong>Jogo encerrado.</strong> Os dois times ficaram com menos de 7 jogadores em campo. Resultado: 0 × 0.",
    );
    golsJogador = 0;
    golsCpu = 0;
    atualizarPlacar();
    encerrarPartida();
    return true;
  }
  if (nHum < MIN_JOGADORES_EM_CAMPO) {
    appendLog(
      "<strong>Jogo encerrado (W.O.).</strong> Seu time ficou com menos de 7 jogadores em campo. Vitória do adversário por 3 × 0.",
    );
    golsJogador = 0;
    golsCpu = 3;
    atualizarPlacar();
    encerrarPartida();
    return true;
  }
  appendLog(
    "<strong>Jogo encerrado (W.O.).</strong> O adversário ficou com menos de 7 jogadores em campo. Vitória sua por 3 × 0.",
  );
  golsJogador = 3;
  golsCpu = 0;
  atualizarPlacar();
  encerrarPartida();
  return true;
}

function snapshotStatsInicioPartida() {
  statsBasePartida.clear();
  streakDueloPorJogador.clear();
  for (const j of [
    ...timeJogador.titulares,
    ...timeJogador.reservas,
    ...timeCpu.titulares,
    ...timeCpu.reservas,
  ]) {
    statsBasePartida.set(j.id, { ataque: j.ataque, defesa: j.defesa });
  }
}

/**
 * @param {object} jogador
 * @param {"ataque" | "defesa"} papel stat usada na vitória
 */
function aplicarVitoriaStreak(jogador, papel) {
  let s = streakDueloPorJogador.get(jogador.id);
  if (!s) s = { ataque: 0, defesa: 0 };
  if (papel === "ataque") {
    s.defesa = 0;
    s.ataque += 1;
    if (s.ataque >= 2) {
      jogador.ataque = Math.min(ATTR_MAX, jogador.ataque + BONUS_STREAK_DUELO);
      s.ataque = 0;
    }
  } else {
    s.ataque = 0;
    s.defesa += 1;
    if (s.defesa >= 2) {
      jogador.defesa = Math.min(ATTR_MAX, jogador.defesa + BONUS_STREAK_DUELO);
      s.defesa = 0;
    }
  }
  streakDueloPorJogador.set(jogador.id, s);
}

/** @param {object} jogador */
function aplicarDerrotaStreak(jogador) {
  streakDueloPorJogador.delete(jogador.id);
}

/**
 * @param {object} eu
 * @param {object} ele
 * @param {boolean} euVenceu
 * @param {boolean} jogadorComBola perspectiva de `eu`: com bola usa ataque no duelo (campo ou chute ao gol).
 */
function registrarResultadoDuelo(eu, ele, euVenceu, jogadorComBola) {
  if (euVenceu) {
    aplicarDerrotaStreak(ele);
    aplicarVitoriaStreak(eu, jogadorComBola ? "ataque" : "defesa");
  } else {
    aplicarDerrotaStreak(eu);
    aplicarVitoriaStreak(ele, jogadorComBola ? "defesa" : "ataque");
  }
}

/**
 * @param {object} j
 * @param {"ataque" | "defesa"} attr
 */
function htmlStatVersusPartida(j, attr) {
  const v = j[attr];
  if (!partidaAtiva) return String(v);
  const b = statsBasePartida.get(j.id);
  if (!b) return String(v);
  const base = b[attr];
  const d = v - base;
  if (d === 0) return String(v);
  const cls = d < 0 ? "stat-delta-neg" : "stat-delta-pos";
  const par = d > 0 ? `+${d}` : String(d);
  return `${v}<span class="${cls}">(${par})</span>`;
}

/**
 * @param {import('./campaign-pool.js').JogadorCampanha} j
 * @param {"ataque" | "defesa"} attr
 */
function htmlStatCampanhaConvocacao(j, attr) {
  const v = j[attr];
  const refKey = attr === "ataque" ? "refAtaqueTemporada" : "refDefesaTemporada";
  const campKey = attr === "ataque" ? "refAtaqueCampanha" : "refDefesaCampanha";
  const baseAno = j[refKey] != null ? j[refKey] : v;
  const baseCamp = j[campKey] != null ? j[campKey] : baseAno;
  const dAno = v - baseAno;
  const dCamp = v - baseCamp;
  if (dAno === 0 && dCamp === 0) return String(v);
  const fmt = (d) => (d > 0 ? `+${d}` : String(d));
  /** @param {number} d */
  const cls = (d) => (d < 0 ? "stat-delta-neg" : "stat-delta-pos");
  const parts = [];
  if (dAno !== 0) {
    parts.push(
      `<span class="${cls(dAno)}" title="Desde o início do ano (temporada)">${fmt(dAno)} ano</span>`,
    );
  }
  if (dCamp !== 0 && dCamp !== dAno) {
    parts.push(
      `<span class="${cls(dCamp)}" title="Desde o início da campanha">${fmt(dCamp)}</span>`,
    );
  }
  if (parts.length === 0) return String(v);
  return `${v} <span class="campanha-convocacao-deltas">${parts.join(" · ")}</span>`;
}

/**
 * Jogador na lista de convocação (campanha ou Copa).
 * @typedef {{ nome: string, ataque: number, defesa: number, idade?: number }} ConvocacaoJogadorLike
 */

/** Opções do select "Ordenar por" em cada posição (campanha / Copa). */
const CONVOCACAO_ORDENACAO_OPCOES = [
  { value: "nome-asc", label: "Nome (A–Z)" },
  { value: "nome-desc", label: "Nome (Z–A)" },
  { value: "ataque-desc", label: "Ataque (maior primeiro)" },
  { value: "ataque-asc", label: "Ataque (menor primeiro)" },
  { value: "defesa-desc", label: "Defesa (maior primeiro)" },
  { value: "defesa-asc", label: "Defesa (menor primeiro)" },
  { value: "idade-desc", label: "Idade (mais velho primeiro)" },
  { value: "idade-asc", label: "Idade (mais novo primeiro)" },
];

/**
 * @param {ConvocacaoJogadorLike} j
 * @returns {number | null}
 */
function idadeConvocacaoNum(j) {
  if (j != null && typeof j === "object" && "idade" in j && Number.isFinite(/** @type {{ idade?: number }} */ (j).idade)) {
    return /** @type {number} */ (/** @type {{ idade: number }} */ (j).idade);
  }
  return null;
}

/**
 * @param {ConvocacaoJogadorLike[]} grupo
 * @param {string} modo valor de CONVOCACAO_ORDENACAO_OPCOES
 * @returns {ConvocacaoJogadorLike[]}
 */
function ordenarGrupoConvocacao(grupo, modo) {
  const arr = grupo.slice();
  const nomeCmp = (a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" });
  switch (modo) {
    case "nome-desc":
      return arr.sort((a, b) => nomeCmp(b, a));
    case "ataque-desc":
      return arr.sort((a, b) => b.ataque - a.ataque || nomeCmp(a, b));
    case "ataque-asc":
      return arr.sort((a, b) => a.ataque - b.ataque || nomeCmp(a, b));
    case "defesa-desc":
      return arr.sort((a, b) => b.defesa - a.defesa || nomeCmp(a, b));
    case "defesa-asc":
      return arr.sort((a, b) => a.defesa - b.defesa || nomeCmp(a, b));
    case "idade-desc": {
      const key = (/** @type {ConvocacaoJogadorLike} */ j) => {
        const n = idadeConvocacaoNum(j);
        return n == null ? -1 : n;
      };
      return arr.sort((a, b) => key(b) - key(a) || nomeCmp(a, b));
    }
    case "idade-asc": {
      const key = (/** @type {ConvocacaoJogadorLike} */ j) => {
        const n = idadeConvocacaoNum(j);
        return n == null ? 999 : n;
      };
      return arr.sort((a, b) => key(a) - key(b) || nomeCmp(a, b));
    }
    case "nome-asc":
    default:
      return arr.sort(nomeCmp);
  }
}

/**
 * Barra "Ordenar por" + lista reordenável (mesma UI na campanha e na Copa).
 * @param {import('./constants.js').Position} pos
 * @param {ConvocacaoJogadorLike[]} grupo
 * @param {string} idPrefix ex.: "camp-conv" | "copa-conv"
 * @param {(j: ConvocacaoJogadorLike) => HTMLElement} criarLinha
 */
function montarSecaoConvocacaoComOrdenacao(pos, grupo, idPrefix, criarLinha) {
  const sec = document.createElement("section");
  sec.className = "campanha-convocacao-secao";
  const h = document.createElement("h3");
  h.className = "campanha-convocacao-secao-titulo";
  h.textContent = `${CAMPANHA_POS_SECAO_TITULO[pos]} (${grupo.length})`;
  sec.appendChild(h);

  const toolbar = document.createElement("div");
  toolbar.className = "campanha-convocacao-secao-toolbar";
  const lab = document.createElement("label");
  lab.className = "campanha-convocacao-toolbar-label";
  const selId = `${idPrefix}-ord-${pos}`;
  lab.htmlFor = selId;
  lab.textContent = "Ordenar por";
  const sel = document.createElement("select");
  sel.id = selId;
  sel.className = "campanha-convocacao-ordenacao";
  sel.setAttribute("aria-label", `Ordenar lista: ${CAMPANHA_POS_SECAO_TITULO[pos]}`);
  for (const o of CONVOCACAO_ORDENACAO_OPCOES) {
    const opt = document.createElement("option");
    opt.value = o.value;
    opt.textContent = o.label;
    sel.appendChild(opt);
  }
  toolbar.append(lab, sel);

  const inner = document.createElement("div");
  inner.className = "campanha-convocacao-secao-lista";

  const preencher = (modo) => {
    const ord = ordenarGrupoConvocacao(grupo, modo);
    inner.replaceChildren();
    for (const j of ord) inner.appendChild(criarLinha(j));
  };

  preencher(sel.value);
  sel.addEventListener("change", () => preencher(sel.value));

  sec.append(toolbar, inner);
  return sec;
}

/** @type {{ titulares: object[], reservas: object[] }} */
let timeJogador = { titulares: [], reservas: [] };
/** @type {{ titulares: object[], reservas: object[] }} */
let timeCpu = { titulares: [], reservas: [] };
/** Metadados da seleção escolhida (bandeira, nome, sigla do placar). */
/** @type {{ id: string, nome: string, sigla: string, iso: string } | null} */
let metaSelecaoJogador = null;
/** @type {{ id: string, nome: string, sigla: string, iso: string } | null} */
let metaSelecaoCpu = null;

/** @type {string | null} */
let idSelecaoJogadorEscolhida = null;
/** @type {string | null} */
let idSelecaoCpuEscolhida = null;

let amistosoCardsMontados = false;

let partidaAtiva = false;
/** Só durante disputa de pênaltis da Copa: libera awaits internos ao voltar ao menu. */
let disputaPenaltisInterrompidaPorMenu = false;
/** @type {null | (() => void)} */
let liberarEsperaQtePenaltis = null;
/** @type {null | (() => void)} */
let resolverPopupPenaltisPendente = null;
/** @type {null | (() => void)} */
let cancelarDisputaPenaltisAtual = null;
/** @type {null | ((value: unknown) => void)} */
let resolverEscolhaCobradorPenaltis = null;
/**
 * Fora de partida: primeira entrada no jogo | logo após fim (Nova partida) | ajustando elenco antes de reiniciar.
 * @type {"pre_jogo" | "pos_fim" | "nova_prep"}
 */
let fluxoForaDePartida = "pre_jogo";
let substituicoesUsadas = 0;
let substituicoesCpuUsadas = 0;
/** IDs de quem já saiu de campo por substituição nesta partida (não pode voltar). */
const jogadoresSubstituidosForaIds = new Set();

function jogadorJaSubstituidoNaoPodeVoltar(id) {
  return jogadoresSubstituidosForaIds.has(id);
}

/** Copa: após o apito final, o jogador fica na tela do jogo até clicar Continuar. */
let copaTransicaoHubPendente = /** @type {null | (() => void)} */ (null);

function agendarTransicaoCopaAposContinuar(fn) {
  copaTransicaoHubPendente = fn;
  atualizarBtnCentroRodada();
}

function executarTransicaoCopaAposContinuar() {
  if (!copaTransicaoHubPendente) return;
  const fn = copaTransicaoHubPendente;
  copaTransicaoHubPendente = null;
  fn();
  atualizarBtnCentroRodada();
}
/** Após o 1º tempo, só avança o relógio para o 2º quando o jogador confirmar */
let segundoTempoAutorizado = false;
/** Acréscimos sorteados por partida: 1º tempo até 45+ap1; 2º até 90+ap2 */
let acrescimosPrimeiroTempo = 0;
let acrescimosSegundoTempo = 0;
/** No intervalo, relógio parado mas substituições liberadas */
let aguardandoSegundoTempo = false;
/** @type {(() => void) | null} */
let resolveSegundoTempo = null;
/** @type {ReturnType<typeof setTimeout> | null} */
let bannerEsconderTimer = null;
/** @type {{ id: string, lista: "tit" | "res" } | null} */
let selecaoSub = null;

let golsJogador = 0;
let golsCpu = 0;
/**
 * Após decisão por pênaltis na Copa: gols da disputa (para o texto de fim de jogo). null se não houve pênaltis nesta partida.
 * @type {{ jogador: number, cpu: number } | null}
 */
let placarPenaltisPosDecisao = null;
/** Gols marcados na partida atual por id de jogador (escalação). */
const golsPorJogadorNaPartida = new Map();

function registrarGolMarcadoNaPartida(/** @type {{ id: string }} | null | undefined */ j) {
  if (!j?.id) return;
  golsPorJogadorNaPartida.set(j.id, (golsPorJogadorNaPartida.get(j.id) ?? 0) + 1);
}

/** @type {"amistoso" | "copa"} */
let tipoModoJogo = "amistoso";

/** @type {import('./campaign-storage.js').CampanhaEstadoPersistido | null} */
let campanhaEstadoMemoria = null;
let campanhaEventoAtualId = /** @type {string | null} */ (null);
let idSelecaoCampanhaPendente = /** @type {string | null} */ (null);
/** @type {Set<string>} */
let campanhaConvocadosPendentes = new Set();

/**
 * @typedef {{
 *   golsPorJogadorId: Map<string, number>,
 *   golsCpuPorNome: Map<string, number>,
 *   cartoesHumano: { id: string, nome: string, tipo: "amarelo" | "vermelho" }[],
 *   cartoesCpu: { nome: string, tipo: "amarelo" | "vermelho" }[],
 *   lesoesHumanoPersist: { id: string, nome: string, partidasFora: number }[],
 *   lesoesHumanoLeve: { nome: string }[],
 *   lesoesCpu: { nome: string }[],
 * }} CampanhaRelatorioSimulacao
 */

/**
 * Simulação do hub: aguarda confirmação antes de gravar o resultado.
 * @type {null | {
 *   prox: import('./campaign-calendar.js').EventoCampanha,
 *   gh: number,
 *   ga: number,
 *   relatorio: CampanhaRelatorioSimulacao,
 * }}
 */
let campanhaSimulacaoPendenteFinalizar = null;

/** Aba atual do hub (Campanha) — não é gravada no save; “Início” ao abrir o hub. */
let campanhaHubVistaAtual = /** @type {"inicio"|"competicoes"|"calendario"|"campeoes"|"ranking"} */ (
  "inicio"
);

function opcoesValidarElencoHumano() {
  return { numReservas: 12 };
}

function opcoesValidarElencoCpu() {
  return { numReservas: 12 };
}

/**
 * Regra “1 reserva de cada posição” vale só antes do apito / fora de jogo em curso.
 * Usa também pausa + minuto/placar para não depender só de `partidaAtiva` (cache ou estados raros).
 */
function elencoPermiteRelaxarReservasPorPosicao() {
  if (partidaAtiva || aguardandoSegundoTempo) return true;
  if (jogoPausado && (estadoGlobal.minuto > 0 || golsJogador > 0 || golsCpu > 0)) {
    return true;
  }
  return false;
}

/**
 * @type {null | {
 *   rng: () => number,
 *   seed: number,
 *   grupos: Record<string, string[]>,
 *   partidasPorGrupo: Record<string, import('./world-cup.js').ResultadoPartida[]>,
 *   playerTeamId: string,
 *   grupoPlayer: string,
 *   adversariosGrupo: string[],
 *   idxAdversarioGrupo: number,
 *   faseCopa: string,
 *   ordemGrupos: Record<string, string[]>,
 *   jogosEliminatorios: { fase: string, homeId: string, awayId: string, winnerId: string | null, gh?: number, ga?: number, penGh?: number, penGa?: number }[],
 *   idxJogoEliminatorio: number,
 *   campeaoId: string | null,
 *   artilheiros: Record<string, { selecaoId: string, nome: string, gols: number }>,
 *   lesoesHumano?: Record<string, { partidasFora: number }>,
 *   jogosSuspensao?: Record<string, number>,
 *   amarelosAcumulado?: Record<string, number>,
 *   suspensaoRelatorioFim?: { nome: string, motivo: "vermelho" | "dois amarelos" }[],
 *   _snapCopaInicioPartida?: { jogosSuspensao: Record<string, number>, lesoesHumano: Record<string, { partidasFora: number }> },
 *   ultimaRodadaResultados?: { numero: number, partidas: { L: string, homeId: string, awayId: string, gh: number, ga: number }[] },
 *   eliminatoria?: null | {
 *     r32: { fase: string, homeId: string, awayId: string, winnerId: string | null, gh?: number, ga?: number, penGh?: number, penGa?: number }[] | null,
 *     oitavas: { fase: string, homeId: string, awayId: string, winnerId: string | null, gh?: number, ga?: number, penGh?: number, penGa?: number }[] | null,
 *     quartas: { fase: string, homeId: string, awayId: string, winnerId: string | null, gh?: number, ga?: number, penGh?: number, penGa?: number }[] | null,
 *     semi: { fase: string, homeId: string, awayId: string, winnerId: string | null, gh?: number, ga?: number, penGh?: number, penGa?: number }[] | null,
 *     final: { fase: string, homeId: string, awayId: string, winnerId: string | null, gh?: number, ga?: number, penGh?: number, penGa?: number }[] | null,
 *   },
 *   detalheEliminacaoCopa?: null | "grupos" | "r32" | "oitavas" | "quartas" | "semi" | "final",
 * }}
 */
let copaEstado = null;

/**
 * Campanha "acompanhar": flag explícita ou save antigo (slot técnico ≠ seleção da campanha).
 * @param {object | null | undefined} est
 */
function copaModoEspectadorCampanhaAtivo(est) {
  if (!est) return false;
  if (est.copaEspectadorCampanha) return true;
  return Boolean(
    est.origemCampanha &&
      est.selecaoCampanhaOrigem &&
      est.playerTeamId &&
      est.playerTeamId !== est.selecaoCampanhaOrigem,
  );
}

/** Partida de mata-mata (permite prorrogação se empatar). */
let copaPartidaKnockout = false;
let copaProrrogaAtiva = false;
/** 1 = 1.º tempo de prorrogação, 2 = 2.º (minutos absolutos após o fim do 2.º tempo + acréscimos). */
let copaEtExtra = 0;
let acrescimosET1 = 0;
let acrescimosET2 = 0;
let copaAguardandoEt2 = false;
let copaEt2Liberado = false;
/** @type {(() => void) | null} */
let resolveInicioProrrogacao = null;
/** @type {(() => void) | null} */
let resolveInicioEt2 = null;
let aguardandoInicioProrrogacao = false;
let aguardandoInicioEt2 = false;
let copaCardsMontados = false;
/** @type {ReturnType<typeof setTimeout> | null} */
let copaSalvarFeedbackTimer = null;
/** @type {string | null} */
let idSelecaoCopaEscolhida = null;
/**
 * Copa standalone: elenco ampliado (pool gerado como na campanha + jogadores fixos da seleção)
 * para escolher os 23 convocados.
 * @type {(import('./campaign-pool.js').JogadorCampanha | { id: string, nome: string, posicao: import('./constants.js').Position, ataque: number, defesa: number })[]}
 */
let copaElencoPool = [];
/** @type {Set<string>} */
let copaConvocadosPendentesCopa = new Set();
/** Convocados confirmados imediatamente antes do sorteio dos grupos (Copa standalone). */
let copaSnapshotConvocadosPreSorteio = /** @type {null | { id: string, nome: string, posicao: import('./constants.js').Position, ataque: number, defesa: number }[]} */ (
  null
);

/** @type {ReturnType<typeof setTimeout> | null} */
let qteTimerLate = null;
let tempoAnimando = false;
/** Pausa manual: relógio entre lances para; substituições e painel de stats */
let jogoPausado = false;

/** @type {{ minuto: number, posseJogador: boolean, proximaZona: string | null }} */
let estadoGlobal = { minuto: 0, posseJogador: true, proximaZona: null };

/** @type {object | null} */
let ctx = null;

/** Cancela listeners/timers do QTE se o modal fechar no meio do teste */
let cancelarInputQte = /** @type {null | (() => void)} */ (null);

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function htmlParaTextoLog(html) {
  const d = document.createElement("div");
  d.innerHTML = html;
  return (d.textContent || "").replace(/\s+/g, " ").trim();
}

/** @param {{ idade?: number } | null | undefined} j */
function textoIdadeParentesesNome(j) {
  if (j == null || typeof j !== "object" || !Number.isFinite(j.idade)) return "";
  return ` (${Math.round(j.idade)})`;
}

/** @param {{ nome: string, idade?: number }} j */
function spanNomeJogador(j) {
  const humano =
    timeJogador.titulares.includes(j) ||
    timeJogador.reservas.includes(j);
  const cls = humano ? "nm-time-jogador" : "nm-time-cpu";
  return `<span class="${cls}">${escapeHtml(j.nome)}${textoIdadeParentesesNome(j)}</span>`;
}

/**
 * @param {object} jogador
 * @param {object} adversario
 * @param {boolean} jogadorComBola
 */
function pintarDueloRpgPrimario(jogador, adversario, jogadorComBola) {
  const el = els.dueloRpgStrip;
  el.hidden = false;
  if (jogadorComBola) {
    el.innerHTML = `
      <p class="duelo-rpg-contexto">Com a bola, o duelo compara seu <strong>ataque</strong> com a <strong>defesa</strong> do rival.</p>
      <div class="duelo-rpg-linhas">
        <div class="duelo-rpg-card seu">
          <div class="duelo-rpg-tag">Seu jogador</div>
          <div class="duelo-rpg-nome">${spanNomeJogador(jogador)} <span class="duelo-rpg-stat-sec">(${sigla(jogador.posicao)})</span></div>
          <div class="duelo-rpg-stat-destaque"><span class="lbl">Ataque (vale no lance)</span>${jogador.ataque}</div>
          <div class="duelo-rpg-stat-sec">Defesa ${jogador.defesa} (fora deste duelo)</div>
        </div>
        <div class="duelo-rpg-vs">×</div>
        <div class="duelo-rpg-card rival">
          <div class="duelo-rpg-tag">Adversário</div>
          <div class="duelo-rpg-nome">${spanNomeJogador(adversario)} <span class="duelo-rpg-stat-sec">(${sigla(adversario.posicao)})</span></div>
          <div class="duelo-rpg-stat-destaque"><span class="lbl">Defesa (vale no lance)</span>${adversario.defesa}</div>
          <div class="duelo-rpg-stat-sec">Ataque ${adversario.ataque}</div>
        </div>
      </div>`;
  } else {
    el.innerHTML = `
      <p class="duelo-rpg-contexto">Sem a bola, o duelo compara sua <strong>defesa</strong> com o <strong>ataque</strong> do rival.</p>
      <div class="duelo-rpg-linhas">
        <div class="duelo-rpg-card seu">
          <div class="duelo-rpg-tag">Seu jogador</div>
          <div class="duelo-rpg-nome">${spanNomeJogador(jogador)} <span class="duelo-rpg-stat-sec">(${sigla(jogador.posicao)})</span></div>
          <div class="duelo-rpg-stat-destaque"><span class="lbl">Defesa (vale no lance)</span>${jogador.defesa}</div>
          <div class="duelo-rpg-stat-sec">Ataque ${jogador.ataque}</div>
        </div>
        <div class="duelo-rpg-vs">×</div>
        <div class="duelo-rpg-card rival">
          <div class="duelo-rpg-tag">Adversário</div>
          <div class="duelo-rpg-nome">${spanNomeJogador(adversario)} <span class="duelo-rpg-stat-sec">(${sigla(adversario.posicao)})</span></div>
          <div class="duelo-rpg-stat-destaque"><span class="lbl">Ataque (vale no lance)</span>${adversario.ataque}</div>
          <div class="duelo-rpg-stat-sec">Defesa ${adversario.defesa}</div>
        </div>
      </div>`;
  }
}

function pintarDueloRpgGoleiro(atacante, goleiro, chuteJogador, penalti = false) {
  const el = els.dueloRpgStrip;
  el.hidden = false;
  const rotulo = penalti ? "Pênalti — " : "";
  const blocoContexto = penalti
    ? ""
    : chuteJogador
      ? `<p class="duelo-rpg-contexto"><strong>${rotulo}Cobrança:</strong> seu ataque na bola × defesa do goleiro rival.</p>`
      : `<p class="duelo-rpg-contexto"><strong>${rotulo}Defesa do gol:</strong> seu goleiro na linha × cobrança do adversário.</p>`;
  if (chuteJogador) {
    el.innerHTML = `
      ${blocoContexto}
      <div class="duelo-rpg-linhas">
        <div class="duelo-rpg-card seu">
          <div class="duelo-rpg-tag">Finalização</div>
          <div class="duelo-rpg-nome">${spanNomeJogador(atacante)}</div>
          <div class="duelo-rpg-stat-destaque"><span class="lbl">Ataque</span>${atacante.ataque}</div>
          <div class="duelo-rpg-stat-sec">Defesa ${atacante.defesa}</div>
        </div>
        <div class="duelo-rpg-vs">×</div>
        <div class="duelo-rpg-card rival">
          <div class="duelo-rpg-tag">Goleiro</div>
          <div class="duelo-rpg-nome">${spanNomeJogador(goleiro)}</div>
          <div class="duelo-rpg-stat-destaque"><span class="lbl">Defesa</span>${goleiro.defesa}</div>
          <div class="duelo-rpg-stat-sec">Ataque ${goleiro.ataque}</div>
        </div>
      </div>`;
  } else {
    el.innerHTML = `
      ${blocoContexto}
      <div class="duelo-rpg-linhas">
        <div class="duelo-rpg-card seu">
          <div class="duelo-rpg-tag">Seu goleiro</div>
          <div class="duelo-rpg-nome">${spanNomeJogador(goleiro)}</div>
          <div class="duelo-rpg-stat-destaque"><span class="lbl">Defesa</span>${goleiro.defesa}</div>
          <div class="duelo-rpg-stat-sec">Ataque ${goleiro.ataque}</div>
        </div>
        <div class="duelo-rpg-vs">×</div>
        <div class="duelo-rpg-card rival">
          <div class="duelo-rpg-tag">Atacante</div>
          <div class="duelo-rpg-nome">${spanNomeJogador(atacante)}</div>
          <div class="duelo-rpg-stat-destaque"><span class="lbl">Ataque</span>${atacante.ataque}</div>
          <div class="duelo-rpg-stat-sec">Defesa ${atacante.defesa}</div>
        </div>
      </div>`;
  }
}

/**
 * Minuto exibido no relógio. Segundo tempo: após 90′ mostra acréscimos como 90+1, …
 * Prorrogação: 1.º suplementar começa em 90′ (não no minuto interno após 90+acrésc.); 2.º em 105′.
 * @param {number} m minuto interno da simulação (contínuo; 2.º tempo recomeça em 45).
 */
function formatMinuto(m) {
  const x = Number(m);
  if (!Number.isFinite(x)) return "—";
  const mi = Math.floor(x);
  const fimReg = minutoFimSegundoTempoRegulamentar();
  const fimEt1 = minutoFimPrimeiroTempoProrrogacao();

  if (copaProrrogaAtiva && copaEtExtra === 2 && copaEt2Liberado && mi <= fimEt1) {
    return "105′";
  }
  if (copaProrrogaAtiva && copaEtExtra === 2 && mi > fimEt1) {
    return `${105 + (mi - fimEt1 - 1)}′`;
  }
  if (copaProrrogaAtiva && copaEtExtra === 1 && mi > fimReg) {
    return `${90 + (mi - fimReg - 1)}′`;
  }
  if (segundoTempoAutorizado && mi > 90 && mi <= fimReg) {
    return `90+${mi - 90}′`;
  }
  return `${mi}′`;
}

function atualizarPlacar() {
  if (!metaSelecaoJogador || !metaSelecaoCpu) {
    els.placar.textContent = "0 × 0";
    return;
  }
  const j = metaSelecaoJogador.sigla;
  const c = metaSelecaoCpu.sigla;
  els.placar.textContent = `${j} ${golsJogador} × ${golsCpu} ${c}`;
}

function atualizarHudArbitro() {
  const btn = document.getElementById("hud-arbitro-btn");
  if (!btn) return;
  if (!arbitroPartidaAtual) {
    btn.hidden = true;
    return;
  }
  btn.hidden = false;
  const flag = document.getElementById("hud-arbitro-flag");
  const nome = document.getElementById("hud-arbitro-nome");
  const estilo = document.getElementById("hud-arbitro-estilo");
  const cartoes = document.getElementById("hud-arbitro-cartoes");
  if (flag instanceof HTMLImageElement) {
    flag.src = urlBandeira(arbitroPartidaAtual.iso, 40);
    aplicarFallbackBandeira(flag, arbitroPartidaAtual.iso);
  }
  if (nome) nome.textContent = arbitroPartidaAtual.nome;
  if (estilo) estilo.textContent = arbitroPartidaAtual.estilo;
  if (cartoes) cartoes.textContent = `🟨 ${cartoesAmarelosPartida} · 🟥 ${cartoesVermelhosPartida}`;
}

function htmlPerfilArbitroCard(arb) {
  const biasStr =
    arb.acrescimosBias > 0
      ? `+${arb.acrescimosBias} min`
      : arb.acrescimosBias < 0
        ? `${arb.acrescimosBias} min`
        : "Padrão";
  const bar = (label, val, cor) => `
    <div class="arb-stat-row">
      <span class="arb-stat-label">${label}</span>
      <div class="arb-stat-track"><div class="arb-stat-fill ${cor}" style="width:${val}%"></div></div>
      <span class="arb-stat-val">${val}</span>
    </div>`;
  return `
    <div class="arb-card-topo">
      <img class="arb-card-flag" src="${urlBandeira(arb.iso, 80)}" alt="" width="40" height="28" />
      <div>
        <h3 id="arbitro-perfil-titulo" class="arb-card-nome">${arb.nome}</h3>
        <p class="arb-card-pais">${arb.pais} · <span class="arb-estilo-pill">${arb.estilo}</span></p>
      </div>
    </div>
    <p class="arb-card-desc">${arb.descricao}</p>
    <div class="arb-stats">
      ${bar("Rigor nos cartões", arb.rigorCartoes, "arb-bar--warn")}
      ${bar("Tolerância a faltas", arb.toleranciaFaltas, "arb-bar--ok")}
      ${bar("Rigor em pênaltis", arb.rigorPenalti, "arb-bar--accent")}
      <div class="arb-stat-meta">
        <span>Falta CPU por duelo: <strong>${Math.round(probFaltaCpuComArbitro(arb) * 100)}%</strong></span>
        <span>Tendência de acréscimos: <strong>${biasStr}</strong></span>
      </div>
    </div>`;
}

function abrirModalPerfilArbitro(arb) {
  const ov = document.getElementById("arbitro-perfil-overlay");
  const cont = document.getElementById("arbitro-perfil-conteudo");
  if (!ov || !cont || !arb) return;
  cont.innerHTML = htmlPerfilArbitroCard(arb);
  ov.hidden = false;
}

function aplicarCabecalhosPainelSelecoes() {
  if (!metaSelecaoJogador || !metaSelecaoCpu) return;
  arbitroPartidaAtual =
    arbitroForcadoProximoJogo ??
    sortearArbitroParaPartida(metaSelecaoJogador.iso, metaSelecaoCpu.iso);
  arbitroForcadoProximoJogo = null;
  amarelosPartidaPorId.clear();
  cartoesAmarelosPartida = 0;
  cartoesVermelhosPartida = 0;
  atualizarHudArbitro();
  const bj = els.bandeiraJogadorPainel;
  const nj = els.nomeSelecaoJogadorPainel;
  const bc = els.bandeiraCpuPainel;
  const nc = els.nomeSelecaoCpuPainel;
  if (els.jogoRoot) {
    els.jogoRoot.classList.toggle("modo-galaxia", tipoModoJogo === "galaxia");
  }
  setTemaNarrativa(tipoModoJogo === "galaxia" ? "galaxia" : "normal");
  if (bj) {
    bj.src = metaSelecaoJogador.flagUrl ?? urlBandeira(metaSelecaoJogador.iso, 80);
    bj.alt = `Bandeira de ${metaSelecaoJogador.nome}`;
  }
  if (nj) nj.textContent = metaSelecaoJogador.nome;
  if (bc) {
    bc.src = metaSelecaoCpu.flagUrl ?? urlBandeira(metaSelecaoCpu.iso, 80);
    bc.alt = `Bandeira de ${metaSelecaoCpu.nome}`;
  }
  if (nc) nc.textContent = metaSelecaoCpu.nome;
}

function labelEtapa(/** @type {number} */ minuto) {
  if (copaProrrogaAtiva) {
    const fimReg = minutoFimSegundoTempoRegulamentar();
    if (copaEtExtra === 2 && copaEt2Liberado) return "Prorrogação — 2.º tempo";
    if (copaEtExtra === 1) {
      if (minuto <= fimReg) return "2º tempo";
      return "Prorrogação — 1.º tempo";
    }
  }
  if (!segundoTempoAutorizado) return "1º tempo";
  return "2º tempo";
}

function minutoFimPrimeiroTempo() {
  return 45 + acrescimosPrimeiroTempo;
}

/** Último minuto do 2.º tempo (inclui acréscimos). A prorrogação começa no minuto seguinte. */
function minutoFimSegundoTempoRegulamentar() {
  return 90 + acrescimosSegundoTempo;
}

/** Fim do 1.º tempo de prorrogação (15 min + acréscimos da prorrogação 1). */
function minutoFimPrimeiroTempoProrrogacao() {
  return minutoFimSegundoTempoRegulamentar() + 15 + acrescimosET1;
}

/** Fim do 2.º tempo de prorrogação. */
function minutoFimSegundoTempoProrrogacao() {
  return minutoFimPrimeiroTempoProrrogacao() + 15 + acrescimosET2;
}

function minutoFimJogo() {
  if (copaProrrogaAtiva) {
    if (copaEtExtra === 1) return minutoFimPrimeiroTempoProrrogacao();
    if (copaEtExtra === 2) return minutoFimSegundoTempoProrrogacao();
  }
  return minutoFimSegundoTempoRegulamentar();
}

function sigla(pos) {
  const m = { goleiro: "GOL", zagueiro: "ZAG", meia: "MEI", atacante: "ATA" };
  return m[pos] || pos;
}

/** Tooltip do ✚: quantos jogos da Copa ainda ficará indisponível como titular (`partidasFora` do estado ou previsão ao lesionar). */
function tituloTooltipLesaoCopaPartidas(n) {
  const k = Number(n);
  if (!Number.isFinite(k) || k <= 0) {
    return "Fora de ação só nesta partida; no próximo jogo da Copa pode voltar a ser titular.";
  }
  if (k === 1) return "Fora de ação por mais 1 jogo na Copa (não pode ser titular).";
  return `Fora de ação por mais ${k} jogos na Copa (não pode ser titular).`;
}

function tituloTooltipLesaoCompCampanha(n) {
  const k = Number(n);
  if (!Number.isFinite(k) || k <= 0) {
    return "Fora de ação só nesta partida; no próximo jogo da competição pode voltar a ser titular.";
  }
  if (k === 1) return "Fora de ação por mais 1 jogo na competição (não pode ser titular).";
  return `Fora de ação por mais ${k} jogos na competição (não pode ser titular).`;
}

/**
 * Copa ou competição de campanha: lesão (partidas fora) ou suspensão — ao lado dos atributos.
 * @param {object} j
 * @param {boolean} listaDoTimeHumano
 */
function htmlIndicadoresCopaPreJogo(j, listaDoTimeHumano) {
  if (!listaDoTimeHumano || !metaSelecaoJogador) return "";
  if (tipoModoJogo === "campanha" && campanhaDisciplinaCompeticaoAtiva() && campanhaEstadoMemoria) {
    garantirCamposDisciplinaCampanhaNoEstado();
    const k = chaveArtilheiroCopa(metaSelecaoJogador.id, j.nome);
    const les = campanhaEstadoMemoria.campanhaLesoesHumano?.[k]?.partidasFora ?? 0;
    const sus = campanhaEstadoMemoria.campanhaJogosSuspensao?.[k] ?? 0;
    if (les <= 0 && sus <= 0) return "";
    const bits = [];
    if (sus > 0 && !(partidaAtiva && j.expulso)) {
      bits.push(
        `<span class="lineup-disc" title="Suspenso — não pode ser titular nesta partida" aria-label="Suspenso"><span class="lineup-cartao lineup-cartao--vermelho"></span></span>`,
      );
    }
    if (les > 0 && !(partidaAtiva && j.lesionado)) {
      const tip = tituloTooltipLesaoCompCampanha(les);
      bits.push(
        `<span class="lineup-disc lineup-lesao-wrap" title="${tip}" aria-label="${tip}"><span class="lineup-lesao">✚</span></span>`,
      );
    }
    return bits.join("");
  }
  if (tipoModoJogo !== "copa" || !copaEstado) return "";
  const k = chaveArtilheiroCopa(metaSelecaoJogador.id, j.nome);
  const les = copaEstado.lesoesHumano?.[k]?.partidasFora ?? 0;
  const sus = copaEstado.jogosSuspensao?.[k] ?? 0;
  if (les <= 0 && sus <= 0) return "";
  const bits = [];
  if (sus > 0 && !(partidaAtiva && j.expulso)) {
    bits.push(
      `<span class="lineup-disc" title="Suspenso — não pode ser titular nesta partida" aria-label="Suspenso"><span class="lineup-cartao lineup-cartao--vermelho"></span></span>`,
    );
  }
  if (les > 0 && !(partidaAtiva && j.lesionado)) {
    const tip = tituloTooltipLesaoCopaPartidas(les);
    bits.push(
      `<span class="lineup-disc lineup-lesao-wrap" title="${tip}" aria-label="${tip}"><span class="lineup-lesao">✚</span></span>`,
    );
  }
  return bits.join("");
}

/**
 * Mini-cartões na escalação (só com partida em andamento).
 * @param {object} j
 */
function htmlIndicadoresDisciplina(j) {
  if (!partidaAtiva) return "";
  const bits = [];
  if (j.lesionado) {
    const tip =
      tipoModoJogo === "copa" && copaEstado && j.copaLesaoPartidasFora !== undefined
        ? tituloTooltipLesaoCopaPartidas(j.copaLesaoPartidasFora)
        : campanhaLesoesPersistentesCompeticao() && j.copaLesaoPartidasFora !== undefined
          ? tituloTooltipLesaoCompCampanha(j.copaLesaoPartidasFora)
          : "Lesionado — deve sair.";
    bits.push(
      `<span class="lineup-disc lineup-lesao-wrap" title="${tip}" aria-label="${tip}"><span class="lineup-lesao">✚</span></span>`,
    );
  }
  if (j.expulso) {
    bits.push(
      `<span class="lineup-disc" title="Expulso" aria-label="Expulso"><span class="lineup-cartao lineup-cartao--vermelho"></span></span>`,
    );
  } else {
    const f = faltasPorJogador.get(j.id) ?? 0;
    if (f >= 2) {
      bits.push(
        `<span class="lineup-disc" title="Cartão amarelo" aria-label="Cartão amarelo"><span class="lineup-cartao lineup-cartao--amarelo"></span></span>`,
      );
    }
  }
  return bits.join("");
}

/**
 * Bolas ao lado dos atributos: uma por gol nesta partida.
 * @param {object} j
 */
function htmlBolasGolsNaPartida(j) {
  if (!partidaAtiva) return "";
  const n = golsPorJogadorNaPartida.get(j.id) ?? 0;
  if (n <= 0) return "";
  const bolas = "⚽".repeat(n);
  return `<span class="lineup-gols-wrap" title="${n} gol${n > 1 ? "s" : ""} nesta partida" aria-label="${n} gol${n > 1 ? "s" : ""} na partida">${bolas}</span>`;
}

/**
 * @param {boolean} listaDoTimeHumano — true = painel esquerdo (seu time)
 * @param {boolean} [ehListaReservas] banco: destaca quem já foi substituído e não pode voltar
 */
function renderLista(ul, jogadores, destaqueId, listaDoTimeHumano, ehListaReservas = false) {
  ul.innerHTML = "";
  const ord = ordenarPorPosicao(jogadores);
  const clsNome = listaDoTimeHumano ? "nm-time-jogador" : "nm-time-cpu";
  for (const j of ord) {
    const li = document.createElement("li");
    li.dataset.id = j.id;
    if (j.id === destaqueId) li.classList.add("em-lance");
    if (j.expulso) li.classList.add("jogador-expulso");
    if (j.lesionado) li.classList.add("jogador-lesionado");
    if (ehListaReservas && partidaAtiva && jogadorJaSubstituidoNaoPodeVoltar(j.id)) {
      li.classList.add("jogador-fora-partida");
      li.title = "Substituído — não pode voltar a entrar nesta partida.";
    }
    const stA = htmlStatVersusPartida(j, "ataque");
    const stD = htmlStatVersusPartida(j, "defesa");
    const disc = htmlIndicadoresDisciplina(j);
    const bolas = htmlBolasGolsNaPartida(j);
    const copaPre = htmlIndicadoresCopaPreJogo(j, listaDoTimeHumano);
    const statsPrefix = [disc, bolas, copaPre].filter(Boolean).join(" ");
    li.innerHTML = `<span class="sigla">${sigla(j.posicao)}</span> <span class="nome ${clsNome}">${escapeHtml(j.nome)}${textoIdadeParentesesNome(j)}</span><span class="stats">${statsPrefix ? `${statsPrefix} ` : ""}${stA}/${stD}</span>`;
    ul.appendChild(li);
  }
}

function renderEscalacoes(destaque) {
  if (!metaSelecaoJogador || !metaSelecaoCpu) return;
  renderLista(els.timeJogadorTit, timeJogador.titulares, destaque?.jogador, true, false);
  renderLista(els.timeJogadorRes, timeJogador.reservas, null, true, true);
  renderLista(els.timeCpuTit, timeCpu.titulares, destaque?.adversario, false, false);
  renderLista(els.timeCpuRes, timeCpu.reservas, null, false, true);
  atualizarSubsHud();
}

function atualizarSubsHud() {
  if (!partidaAtiva) {
    els.subsInfo.textContent = "Pré-jogo: escalação livre";
    return;
  }
  els.subsInfo.textContent = `Você ${substituicoesUsadas}/5 · CPU ${substituicoesCpuUsadas}/5`;
}

function atualizarBtnCentroRodada() {
  const el = els.btnCentroRodada;
  const vol = els.btnVoltarMenuJogo;
  if (partidaAtiva && aguardandoInicioProrrogacao && resolveInicioProrrogacao) {
    el.hidden = false;
    el.disabled = false;
    el.textContent = "Iniciar prorrogação";
    el.classList.add("pri");
    if (vol) vol.hidden = false;
    return;
  }
  if (partidaAtiva && aguardandoInicioEt2 && resolveInicioEt2) {
    el.hidden = false;
    el.disabled = false;
    el.textContent = "Começar 2.º tempo da prorrogação";
    el.classList.add("pri");
    if (vol) vol.hidden = false;
    return;
  }
  if (!partidaAtiva) {
    el.hidden = false;
    el.disabled = false;
    if (tipoModoJogo === "copa" && copaTransicaoHubPendente) {
      el.textContent = "Continuar";
    } else if (tipoModoJogo === "campanha" && fluxoForaDePartida === "pos_fim") {
      el.textContent = "Voltar à campanha";
    } else {
      el.textContent = fluxoForaDePartida === "pos_fim" ? "Nova partida" : "Iniciar partida";
    }
    el.classList.remove("sec");
    el.classList.add("pri");
    if (vol) {
      const mostrarVoltar =
        fluxoForaDePartida === "pos_fim" ||
        fluxoForaDePartida === "nova_prep" ||
        tipoModoJogo === "campanha";
      vol.hidden = !mostrarVoltar;
      vol.disabled = false;
    }
    return;
  }
  if (vol) vol.hidden = false;
  if (aguardandoSegundoTempo && resolveSegundoTempo) {
    el.hidden = false;
    el.disabled = false;
    el.textContent = "Começar 2º tempo";
    el.classList.add("pri");
    return;
  }
  el.hidden = true;
  el.disabled = true;
}

function setZonaVisual(zona) {
  els.campoMarcadores.forEach((el) => {
    el.classList.toggle("ativo", Boolean(zona) && el.dataset.zona === zona);
  });
  els.zonaBola.textContent = zona ? ZONE_LABEL[zona] : "—";
}

function appendLog(html) {
  const p = document.createElement("p");
  p.innerHTML = html;
  els.log.prepend(p);
  while (els.log.children.length > 14) {
    els.log.removeChild(els.log.lastChild);
  }
}

/**
 * @param {"campo_pre_qte" | "qte_campo" | "qte" | "transicao" | "resultado" | "reset"} fase
 */
function mostrarFaseModal(fase) {
  const intro = els.faseIntroDuelo;
  const acaoInicio = els.faseAcaoInicioDuelo;
  const qte = els.faseQte;
  const trans = els.faseTransicao;
  const res = els.faseResultado;
  if (fase === "campo_pre_qte") {
    intro.hidden = false;
    acaoInicio.hidden = false;
    qte.hidden = true;
    trans.hidden = true;
    res.hidden = true;
    return;
  }
  if (fase === "qte_campo") {
    intro.hidden = false;
    acaoInicio.hidden = true;
    qte.hidden = false;
    trans.hidden = true;
    res.hidden = true;
    return;
  }
  if (fase === "qte") {
    intro.hidden = true;
    acaoInicio.hidden = true;
    qte.hidden = false;
    trans.hidden = true;
    res.hidden = true;
    return;
  }
  if (fase === "transicao") {
    intro.hidden = true;
    acaoInicio.hidden = true;
    qte.hidden = true;
    trans.hidden = false;
    res.hidden = true;
    return;
  }
  if (fase === "resultado") {
    intro.hidden = true;
    acaoInicio.hidden = true;
    qte.hidden = true;
    trans.hidden = true;
    res.hidden = false;
    return;
  }
  intro.hidden = false;
  acaoInicio.hidden = true;
  qte.hidden = true;
  trans.hidden = true;
  res.hidden = true;
  limparTransicaoResumoCampo();
}

/** Bloco “o que aconteceu no campo” antes do texto da finalização (faltas, cartões, pênalti marcado). */
function limparTransicaoResumoCampo() {
  const el = els.transicaoResumoCampo;
  if (!el) return;
  el.innerHTML = "";
  el.hidden = true;
}

/** @param {string[]} linhasHtml parágrafos já com markup (ex.: span de nome) */
function pintarTransicaoResumoCampo(linhasHtml) {
  const el = els.transicaoResumoCampo;
  if (!el) return;
  if (!linhasHtml.length) {
    limparTransicaoResumoCampo();
    return;
  }
  el.hidden = false;
  el.innerHTML = linhasHtml.map((t) => `<p class="transicao-resumo-par">${t}</p>`).join("");
}

function pararQte() {
  if (qteTimerLate !== null) {
    clearTimeout(qteTimerLate);
    qteTimerLate = null;
  }
}

/**
 * @typedef {{ acertou: boolean, falhaPorTeclaErrada?: boolean }} QteLetraOutcome
 * `falhaPorTeclaErrada` só é true quando o jogador pressionou outra letra (não por tempo esgotado).
 */

/**
 * QTE: letra aleatória A–Z; acertar a tecla no prazo (tempo depende dos atributos).
 * @param {{ letra: string, tempoLimiteMs: number }} params
 * @param {(o: QteLetraOutcome) => void} onFim
 * @param {{ indice: number, total: number } | undefined} opts sequência (ex.: 2 de 3)
 */
/** @type {((ch: string) => void) | null} */
let qteVirtualInputHandler = null;
let qteTecladoVirtualForcadoNaSessao = null;
let qteTecladoVirtualMontado = false;

function tecladoVirtualEstaVisivelNoQte() {
  if (qteTecladoVirtualForcadoNaSessao !== null) return qteTecladoVirtualForcadoNaSessao;
  return deveMostrarTecladoVirtualQte();
}

function sincronizarVisibilidadeTecladoVirtualQte() {
  const visivel = tecladoVirtualEstaVisivelNoQte();
  if (els.qteTecladoVirtual) {
    els.qteTecladoVirtual.hidden = !visivel;
  }
  if (els.btnQteToggleTeclado) {
    els.btnQteToggleTeclado.textContent = visivel ? "Ocultar teclado" : "Teclado na tela";
    els.btnQteToggleTeclado.setAttribute("aria-pressed", visivel ? "true" : "false");
  }
}

function limparFeedbackTecladoVirtualQte() {
  if (!els.qteTecladoVirtual) return;
  els.qteTecladoVirtual
    .querySelectorAll(".qte-key--acerto, .qte-key--erro, .qte-key--alvo")
    .forEach((b) => b.classList.remove("qte-key--acerto", "qte-key--erro", "qte-key--alvo"));
}

function marcarTecladoVirtualBloqueado(bloqueado) {
  if (!els.qteTecladoVirtual) return;
  els.qteTecladoVirtual.classList.toggle("qte-teclado--bloqueado", bloqueado);
}

function montarTecladoVirtualQteSeNecessario() {
  if (qteTecladoVirtualMontado || !els.qteTecladoVirtual) return;
  qteTecladoVirtualMontado = true;
  const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  const root = els.qteTecladoVirtual;
  root.replaceChildren();
  for (const rowStr of rows) {
    const rowEl = document.createElement("div");
    rowEl.className = "qte-teclado-row";
    for (const letra of rowStr) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qte-key";
      btn.dataset.qteKey = letra.toLowerCase();
      btn.textContent = letra;
      btn.setAttribute("aria-label", `Tecla ${letra}`);
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (typeof qteVirtualInputHandler === "function") {
          qteVirtualInputHandler(letra.toLowerCase());
        }
      });
      rowEl.appendChild(btn);
    }
    root.appendChild(rowEl);
  }
  if (els.btnQteToggleTeclado) {
    els.btnQteToggleTeclado.addEventListener("click", () => {
      qteTecladoVirtualForcadoNaSessao = !tecladoVirtualEstaVisivelNoQte();
      sincronizarVisibilidadeTecladoVirtualQte();
    });
  }
}

function resetarBarraQte() {
  const b = els.qteBarra;
  if (!b) return;
  b.style.transition = "none";
  b.style.transform = "scaleX(1)";
  b.classList.remove("qte-barra--acerto", "qte-barra--falha");
}

function animarBarraQte(ms) {
  const b = els.qteBarra;
  if (!b) return;
  resetarBarraQte();
  // força reflow para reiniciar a transição suavemente
  void b.offsetWidth;
  b.style.transition = `transform ${ms}ms linear`;
  b.style.transform = "scaleX(0)";
}

function congelarBarraQte(acertou) {
  const b = els.qteBarra;
  if (!b) return;
  const st = getComputedStyle(b);
  const tr = st.transform;
  b.style.transition = "none";
  if (tr && tr !== "none") b.style.transform = tr;
  b.classList.toggle("qte-barra--acerto", acertou);
  b.classList.toggle("qte-barra--falha", !acertou);
}

function iniciarQteLetra(params, onFim, opts) {
  pararQte();
  montarTecladoVirtualQteSeNecessario();
  sincronizarVisibilidadeTecladoVirtualQte();
  limparFeedbackTecladoVirtualQte();
  marcarTecladoVirtualBloqueado(true);
  resetarBarraQte();

  const { letra } = params;
  const usandoTouch = isDispositivoTouch() && tecladoVirtualEstaVisivelNoQte();
  const tempoLimiteMs = usandoTouch
    ? Math.round(params.tempoLimiteMs * 1.2)
    : params.tempoLimiteMs;
  const alvo = letra.toLowerCase();
  const painel = els.qteReacao;
  const label = els.qteReacaoLabel;
  const sub = els.qteReacaoSub;
  let resolvido = false;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let feedbackTimer = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let countdownLate = null;

  const pularContagem =
    opts != null && opts.total > 1 && opts.indice > 1;
  const intervaloContagemMs = pularContagem ? 0 : sortearIntervaloContagemQte();
  const seg = fmtSegundosExatos(tempoLimiteMs);
  const textoInstrucao =
    opts != null && opts.total > 1
      ? `Letra ${opts.indice} de ${opts.total} — ${seg} s para acertar.`
      : usandoTouch
        ? `Toque na letra (${seg} s).`
        : `Pressione essa letra (${seg} s).`;

  painel.classList.remove("falha", "qte-feedback-acerto", "qte-countdown");
  label.textContent = "";
  sub.textContent = pularContagem ? textoInstrucao : "Prepare-se…";
  painel.setAttribute(
    "aria-label",
    pularContagem
      ? `Pressione a tecla ${letra}.`
      : "Contagem regressiva antes da letra.",
  );
  if (!usandoTouch) painel.focus();

  function detachListeners() {
    window.removeEventListener("keydown", keyHandler, true);
    qteVirtualInputHandler = null;
    marcarTecladoVirtualBloqueado(true);
  }

  function limparContagem() {
    if (countdownLate !== null) {
      clearTimeout(countdownLate);
      countdownLate = null;
    }
  }

  function limparFeedbackAgendado() {
    if (feedbackTimer !== null) {
      clearTimeout(feedbackTimer);
      feedbackTimer = null;
    }
  }

  cancelarInputQte = () => {
    if (resolvido) return;
    limparContagem();
    limparFeedbackAgendado();
    resolvido = true;
    detachListeners();
    pararQte();
    limparFeedbackTecladoVirtualQte();
    resetarBarraQte();
    painel.classList.remove("falha", "qte-feedback-acerto", "qte-countdown");
    cancelarInputQte = null;
  };

  /** @param {QteLetraOutcome} outcome */
  function finalizar(outcome) {
    if (resolvido) return;
    resolvido = true;
    limparContagem();
    limparFeedbackAgendado();
    detachListeners();
    pararQte();
    limparFeedbackTecladoVirtualQte();
    painel.classList.remove("falha", "qte-feedback-acerto", "qte-countdown");
    cancelarInputQte = null;
    onFim(outcome);
  }

  /** @param {QteLetraOutcome} outcome */
  function agendarFeedbackFinal(outcome) {
    limparFeedbackAgendado();
    const espera = outcome.acertou ? QTE_FEEDBACK_ACERTO_MS : QTE_FEEDBACK_FALHA_MS;
    feedbackTimer = setTimeout(() => {
      feedbackTimer = null;
      finalizar(outcome);
    }, espera);
  }

  function processarEntradaLetra(ch) {
    if (resolvido || feedbackTimer !== null) return;
    if (ch < "a" || ch > "z") return;
    const btnPressionado = els.qteTecladoVirtual?.querySelector(`[data-qte-key="${ch}"]`);
    const btnAlvo = els.qteTecladoVirtual?.querySelector(`[data-qte-key="${alvo}"]`);
    if (ch === alvo) {
      detachListeners();
      pararQte();
      congelarBarraQte(true);
      btnPressionado?.classList.add("qte-key--acerto");
      painel.classList.remove("falha", "qte-countdown");
      painel.classList.add("qte-feedback-acerto");
      sub.textContent = "Acerto!";
      label.textContent = letra;
      agendarFeedbackFinal({ acertou: true });
      return;
    }
    detachListeners();
    pararQte();
    congelarBarraQte(false);
    btnPressionado?.classList.add("qte-key--erro");
    btnAlvo?.classList.add("qte-key--alvo");
    label.textContent = letra;
    sub.textContent = "Errado!";
    painel.classList.add("falha");
    painel.classList.remove("qte-feedback-acerto", "qte-countdown");
    agendarFeedbackFinal({ acertou: false, falhaPorTeclaErrada: true });
  }

  function keyHandler(e) {
    if (resolvido || feedbackTimer !== null) return;
    if (e.repeat) return;
    const k = e.key;
    if (k.length !== 1) return;
    const ch = k.toLowerCase();
    if (ch < "a" || ch > "z") return;
    e.preventDefault();
    e.stopPropagation();
    processarEntradaLetra(ch);
  }

  function comecarFaseTecla() {
    if (resolvido) return;
    limparContagem();
    painel.classList.remove("qte-countdown");
    label.textContent = letra;
    painel.setAttribute("aria-label", `Pressione a tecla ${letra}.`);
    sub.textContent = textoInstrucao;
    marcarTecladoVirtualBloqueado(false);
    animarBarraQte(tempoLimiteMs);

    window.addEventListener("keydown", keyHandler, true);
    qteVirtualInputHandler = processarEntradaLetra;

    qteTimerLate = setTimeout(() => {
      if (resolvido || feedbackTimer !== null) return;
      detachListeners();
      congelarBarraQte(false);
      els.qteTecladoVirtual
        ?.querySelector(`[data-qte-key="${alvo}"]`)
        ?.classList.add("qte-key--alvo");
      sub.textContent = "Tempo esgotado!";
      painel.classList.add("falha");
      painel.classList.remove("qte-feedback-acerto", "qte-countdown");
      agendarFeedbackFinal({ acertou: false, falhaPorTeclaErrada: false });
    }, tempoLimiteMs);
  }

  function tickContagem(n) {
    if (resolvido) return;
    if (n <= 0) {
      comecarFaseTecla();
      return;
    }
    painel.classList.add("qte-countdown");
    label.textContent = String(n);
    sub.textContent = "Prepare-se…";
    painel.setAttribute("aria-label", `Contagem: ${n}.`);
    countdownLate = setTimeout(() => {
      countdownLate = null;
      tickContagem(n - 1);
    }, intervaloContagemMs);
  }

  if (pularContagem) {
    label.textContent = letra;
    comecarFaseTecla();
  } else {
    tickContagem(3);
  }
}

/**
 * Vários QTEs em sequência; só chama onFim com acertou true se todos forem acertados.
 * @param {{ letra: string, tempoLimiteMs: number }[]} paramsArr
 * @param {(o: QteLetraOutcome) => void} onFim
 */
function iniciarQteLetraSequencia(paramsArr, onFim) {
  if (paramsArr.length === 0) {
    onFim({ acertou: false, falhaPorTeclaErrada: false });
    return;
  }
  if (paramsArr.length === 1) {
    iniciarQteLetra(paramsArr[0], onFim);
    return;
  }
  const total = paramsArr.length;
  let i = 0;
  /** @param {QteLetraOutcome} outcome */
  function proximo(outcome) {
    if (!outcome.acertou) {
      onFim(outcome);
      return;
    }
    i++;
    if (i >= total) {
      onFim({ acertou: true });
      return;
    }
    iniciarQteLetra(paramsArr[i], proximo, { indice: i + 1, total });
  }
  iniciarQteLetra(paramsArr[0], proximo, { indice: 1, total });
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/** Avança o tempo de jogo só enquanto não pausado e a partida segue ativa. */
async function sleepRespeitandoPausa(ms) {
  const fim = Date.now() + ms;
  while (Date.now() < fim) {
    while (jogoPausado && partidaAtiva) {
      await sleep(40);
    }
    if (!partidaAtiva) return;
    const resta = fim - Date.now();
    if (resta <= 0) break;
    await sleep(Math.min(80, resta));
  }
}

/** @param {{ ataque: number, defesa: number }[]} titulares */
function mediasTitulares(titulares) {
  const n = titulares.length || 1;
  let a = 0;
  let d = 0;
  for (const j of titulares) {
    a += j.ataque;
    d += j.defesa;
  }
  return { atq: a / n, def: d / n, somaAtq: a, somaDef: d };
}

function pintarEstatisticasPausa() {
  const sj = mediasTitulares(timeJogador.titulares);
  const sc = mediasTitulares(timeCpu.titulares);
  const posseQuem = estadoGlobal.posseJogador ? "Você" : "Adversário";
  const minTxt = formatMinuto(estadoGlobal.minuto);
  const etapa = labelEtapa(estadoGlobal.minuto);
  els.pauseStats.innerHTML = `
    <table>
      <tbody>
        <tr><th scope="row">Minuto</th><td class="num">${minTxt}</td></tr>
        <tr><th scope="row">Etapa</th><td>${escapeHtml(etapa)}</td></tr>
        <tr><th scope="row">Placar</th><td class="num">${golsJogador} × ${golsCpu}</td></tr>
        <tr><th scope="row">Posse (próximo lance)</th><td>${escapeHtml(posseQuem)}</td></tr>
        <tr><th scope="row">Substituições</th><td class="num">${substituicoesUsadas} / 5 (você) · ${substituicoesCpuUsadas} / 5 (CPU)</td></tr>
      </tbody>
    </table>
    <p class="pause-stats-elenco"><strong>Seus titulares</strong> — média ataque ${sj.atq.toFixed(1)}, média defesa ${sj.def.toFixed(1)} (soma ${sj.somaAtq}/${sj.somaDef}).</p>
    <p class="pause-stats-elenco"><strong>Titulares do adversário</strong> — média ataque ${sc.atq.toFixed(1)}, média defesa ${sc.def.toFixed(1)} (soma ${sc.somaAtq}/${sc.somaDef}).</p>
  `;
}

function sincronizarUiPausa() {
  els.pausePanel.hidden = !jogoPausado;
  const fimJogoAberto = els.fimJogoOverlay && !els.fimJogoOverlay.hidden;
  const penaltisResAberto =
    els.penaltisResultadoOverlay && !els.penaltisResultadoOverlay.hidden;
  const podePausar =
    partidaAtiva &&
    els.dueloOverlay.hidden &&
    !jogoPausado &&
    !aguardandoSegundoTempo &&
    els.golOverlay.hidden &&
    !penaltisResAberto &&
    !fimJogoAberto;
  els.btnPausa.hidden = !podePausar;
}

/** Intervalo entre 1.º e 2.º tempo regulamentar (mensagens de prorrogação sobrescrevem e devem voltar a isto ao esconder). */
const INTERVALO_BANNER_HTML_TEMPO_REGULAR =
  "<strong>Fim do 1º tempo.</strong> Ajuste o time se quiser. O botão central passa a ser <strong>Começar 2º tempo</strong> — o relógio só volta depois do clique.";

function mostrarBannerIntervalo() {
  els.intervaloBanner.hidden = false;
  if (bannerEsconderTimer !== null) {
    clearTimeout(bannerEsconderTimer);
    bannerEsconderTimer = null;
  }
  bannerEsconderTimer = setTimeout(() => {
    bannerEsconderTimer = null;
    esconderUiIntervalo();
  }, 10000);
}

function esconderUiIntervalo() {
  els.intervaloBanner.hidden = true;
  if (els.intervaloBanner) els.intervaloBanner.innerHTML = INTERVALO_BANNER_HTML_TEMPO_REGULAR;
  if (bannerEsconderTimer !== null) {
    clearTimeout(bannerEsconderTimer);
    bannerEsconderTimer = null;
  }
  atualizarBtnCentroRodada();
}

function tentarSubstituicaoCpu() {
  if (substituicoesCpuUsadas >= 5) return;
  if (Math.random() > 0.42) return;
  const nRes = timeCpu.reservas.length;
  if (nRes < 1) return;
  for (let k = 0; k < 45; k++) {
    const ti = Math.floor(Math.random() * 11);
    const ri = Math.floor(Math.random() * nRes);
    const tit = timeCpu.titulares[ti];
    const res = timeCpu.reservas[ri];
    if (jogadorJaSubstituidoNaoPodeVoltar(res.id)) continue;
    [timeCpu.titulares[ti], timeCpu.reservas[ri]] = [timeCpu.reservas[ri], timeCpu.titulares[ti]];
    const v = validarElenco(timeCpu.titulares, timeCpu.reservas, {
      ...opcoesValidarElencoCpu(),
      durantePartida: elencoPermiteRelaxarReservasPorPosicao(),
    });
    if (v.ok) {
      jogadoresSubstituidosForaIds.add(tit.id);
      substituicoesCpuUsadas++;
      appendLog(`Substituição do adversário: ${res.nome} entra no lugar de ${tit.nome}.`);
      atualizarSubsHud();
      renderEscalacoes(null);
      return;
    }
    [timeCpu.titulares[ti], timeCpu.reservas[ri]] = [timeCpu.reservas[ri], timeCpu.titulares[ti]];
  }
}

/**
 * Pausa o relógio até o jogador clicar em “Começar 2º tempo” (fora de qualquer pop-up).
 */
function aguardarSegundoTempo() {
  aguardandoSegundoTempo = true;
  sincronizarUiPausa();
  tentarSubstituicaoCpu();
  if (els.intervaloBanner) els.intervaloBanner.innerHTML = INTERVALO_BANNER_HTML_TEMPO_REGULAR;
  mostrarBannerIntervalo();
  appendLog(
    "<strong>Intervalo.</strong> O relógio está parado — faça substituições e use o botão <strong>Começar 2º tempo</strong> no centro da tela.",
  );
  return new Promise((resolve) => {
    resolveSegundoTempo = resolve;
    atualizarBtnCentroRodada();
  });
}

/**
 * @param {number} de minuto atual (relógio parado no lance)
 * @param {number} ate próximo minuto do lance
 */
async function animarTempoJogo(de, ate) {
  tempoAnimando = true;
  let m = Math.floor(de);
  const alvoBruto = Math.floor(ate);
  const teto2 = minutoFimJogo();
  const alvo =
    segundoTempoAutorizado ? Math.min(alvoBruto, teto2) : alvoBruto;
  const fim1 = minutoFimPrimeiroTempo();
  const fimEt1 = minutoFimPrimeiroTempoProrrogacao();

  while (m < alvo) {
    if (m === fim1 && alvo > fim1 && !segundoTempoAutorizado) {
      tempoAnimando = false;
      await aguardarSegundoTempo();
      if (!partidaAtiva) {
        tempoAnimando = false;
        return;
      }
      segundoTempoAutorizado = true;
      aguardandoSegundoTempo = false;
      tempoAnimando = true;
      tentarSubstituicaoCpu();
      atualizarBtnCentroRodada();
      m = 45;
    }
    if (
      copaProrrogaAtiva &&
      copaEtExtra === 1 &&
      m === fimEt1 &&
      alvo > fimEt1 &&
      !copaEt2Liberado
    ) {
      tempoAnimando = false;
      await aguardarInicioEt2();
      if (!partidaAtiva) {
        tempoAnimando = false;
        return;
      }
      copaEtExtra = 2;
      copaEt2Liberado = true;
      aguardandoInicioEt2 = false;
      tempoAnimando = true;
      atualizarBtnCentroRodada();
      const mAntesSaltoEt = m;
      m = minutoFimPrimeiroTempoProrrogacao();
      creditarMinutosCampanhaHumanoPorDeltaTitulares(Math.max(0, m - mAntesSaltoEt));
      els.relogio.textContent = formatMinuto(m);
      els.etapaTempo.textContent = labelEtapa(m);
      continue;
    }
    m++;
    creditarMinutosCampanhaHumanoPorDeltaTitulares(1);
    els.relogio.textContent = formatMinuto(m);
    els.etapaTempo.textContent = labelEtapa(m);
    await sleepRespeitandoPausa(RELOGIO_MS_POR_MINUTO);
    if (!partidaAtiva) {
      tempoAnimando = false;
      return;
    }
  }

  tempoAnimando = false;
}

function aguardarInicioProrrogacao() {
  aguardandoInicioProrrogacao = true;
  sincronizarUiPausa();
  if (els.intervaloBanner) {
    els.intervaloBanner.hidden = false;
    els.intervaloBanner.innerHTML =
      "<strong>Empate no tempo regulamentar.</strong> Prorrogação (2 × 15 min) e, se preciso, pênaltis. Use o botão central: <strong>Iniciar prorrogação</strong>.";
  }
  appendLog(
    "<strong>Empate.</strong> Na Copa, o mata-mata segue com prorrogação e, se necessário, disputa de pênaltis.",
  );
  return new Promise((resolve) => {
    resolveInicioProrrogacao = resolve;
    atualizarBtnCentroRodada();
  });
}

function aguardarInicioEt2() {
  aguardandoInicioEt2 = true;
  sincronizarUiPausa();
  if (els.intervaloBanner) {
    els.intervaloBanner.hidden = false;
    els.intervaloBanner.innerHTML =
      "<strong>Fim da 1.ª prorrogação.</strong> Use o botão central: <strong>Começar 2.º tempo da prorrogação</strong>.";
  }
  appendLog("Intervalo antes da 2.ª prorrogação.");
  return new Promise((resolve) => {
    resolveInicioEt2 = resolve;
    atualizarBtnCentroRodada();
  });
}

function iniciarProrrogacaoAposClique() {
  copaProrrogaAtiva = true;
  copaEtExtra = 1;
  copaEt2Liberado = false;
  acrescimosET1 = sortearAcrescimosProrrogacao();
  esconderUiIntervalo();
}

function limparSelecaoSub() {
  document.querySelectorAll(".lista-jogadores li.sel-sub").forEach((li) => li.classList.remove("sel-sub"));
  selecaoSub = null;
}

function ligarCliquesSubstituicao() {
  [els.timeJogadorTit, els.timeJogadorRes].forEach((ul) => {
    if (!ul) return;
    ul.addEventListener("click", (ev) => {
      const li = ev.target.closest("li");
      if (!li) return;

      if (!jogoPausado && partidaAtiva && !els.dueloOverlay.hidden) return;

      const id = li.dataset.id;
      const lista = ul === els.timeJogadorTit ? "tit" : "res";

      if (!selecaoSub) {
        selecaoSub = { id, lista };
        li.classList.add("sel-sub");
        return;
      }

      if (selecaoSub.id === id && selecaoSub.lista === lista) {
        li.classList.remove("sel-sub");
        selecaoSub = null;
        return;
      }

      if (selecaoSub.lista === lista) {
        limparSelecaoSub();
        selecaoSub = { id, lista };
        li.classList.add("sel-sub");
        return;
      }

      const titId = selecaoSub.lista === "tit" ? selecaoSub.id : id;
      const resId = selecaoSub.lista === "res" ? selecaoSub.id : id;
      const ti = timeJogador.titulares.findIndex((j) => j.id === titId);
      const ri = timeJogador.reservas.findIndex((j) => j.id === resId);
      if (ti < 0 || ri < 0) {
        limparSelecaoSub();
        return;
      }

      const tit = timeJogador.titulares[ti];
      const res = timeJogador.reservas[ri];
      if (jogadorHumanoBloqueadoTitularCopa(res.nome)) {
        limparSelecaoSub();
        alert("Esse jogador está suspenso ou em recuperação de lesão — não pode ser titular nesta partida.");
        return;
      }
      if (partidaAtiva && jogadorJaSubstituidoNaoPodeVoltar(res.id)) {
        limparSelecaoSub();
        alert("Quem já foi substituído não pode voltar a entrar na mesma partida.");
        return;
      }
      const trocaPorLesao = partidaAtiva && tit.lesionado;
      if (partidaAtiva && substituicoesUsadas >= 5 && !trocaPorLesao) {
        limparSelecaoSub();
        alert("Limite de 5 substituições atingido.");
        return;
      }

      [timeJogador.titulares[ti], timeJogador.reservas[ri]] = [timeJogador.reservas[ri], timeJogador.titulares[ti]];

      const v = validarElenco(timeJogador.titulares, timeJogador.reservas, {
        ...opcoesValidarElencoHumano(),
        durantePartida: elencoPermiteRelaxarReservasPorPosicao(),
      });
      if (!v.ok) {
        [timeJogador.titulares[ti], timeJogador.reservas[ri]] = [timeJogador.reservas[ri], timeJogador.titulares[ti]];
        alert(v.msg);
        limparSelecaoSub();
        return;
      }

      if (partidaAtiva) {
        jogadoresSubstituidosForaIds.add(tit.id);
        if (!trocaPorLesao) substituicoesUsadas++;
        appendLog(
          trocaPorLesao
            ? `Substituição por lesão: ${res.nome} entra no lugar de ${tit.nome}.`
            : `Substituição: ${res.nome} entra no lugar de ${tit.nome}.`,
        );
      }
      atualizarSubsHud();
      if (jogoPausado) pintarEstatisticasPausa();
      limparSelecaoSub();
      renderEscalacoes(null);
      if (precisaResolverLesaoHumano && !temTitularLesionadoHumano()) {
        precisaResolverLesaoHumano = false;
        jogoPausado = false;
        sincronizarUiPausa();
        void continuarRodadaAposLance();
      }
    });
  });
}

function esconderJogoMostrarCopa() {
  if (els.jogoRoot) {
    els.jogoRoot.setAttribute("hidden", "");
    els.jogoRoot.style.display = "none";
  }
  if (els.telaCopa) {
    els.telaCopa.style.removeProperty("display");
    els.telaCopa.removeAttribute("hidden");
  }
}

/**
 * Classificação de um grupo do torneio continental (modo Campanha) — mesmas colunas que a Copa.
 * @param {import('./campaign-tournament.js').TorneioContinentalEstado | null | undefined} T
 * @param {string} L letra do grupo
 * @param {() => number} rng desempates FIFA
 * @param {string} playerTeamId seleção do jogador (destaque na linha)
 * @param {boolean} compact tabela mini (menos colunas)
 */
function htmlTabelaClassificacaoGrupoCampanha(T, L, rng, playerTeamId, compact) {
  if (!T?.grupos?.[L] || !T.partidasPorGrupo?.[L]) return "";
  const ids = T.grupos[L];
  const partidas = T.partidasPorGrupo[L].filter((x) => x.gh >= 0);
  const ordem = ordenarGrupoFifa(ids, partidas, rng);
  const agg = agregarClassificacao(ids, partidas);
  const th = compact
    ? "<th>#</th><th>Seleção</th><th>PJ</th><th>PTS</th>"
    : "<th>#</th><th>Seleção</th><th>PJ</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>Pts</th>";
  let html = `<table><thead><tr>${th}</tr></thead><tbody>`;
  ordem.forEach((id, i) => {
    const s = SELECOES.find((x) => x.id === id);
    const r = agg[id];
    const cls = id === playerTeamId ? ' class="destaque-jogador"' : "";
    const nomeCel = htmlNomeSelecaoBandeiraCampanhaHtml(id, compact);
    if (compact) {
      html += `<tr${cls}><td>${i + 1}</td><td>${nomeCel}</td><td>${r.pj}</td><td>${r.pts}</td></tr>`;
    } else {
      html += `<tr${cls}><td>${i + 1}</td><td>${nomeCel}</td><td>${r.pj}</td><td>${r.vit}</td><td>${r.emp}</td><td>${r.der}</td><td>${r.gf}</td><td>${r.gc}</td><td>${r.sg}</td><td>${r.pts}</td></tr>`;
    }
  });
  html += "</tbody></table>";
  return html;
}

/** Nome da seleção com bandeira (HTML escapado) para tabelas da campanha. */
function htmlNomeSelecaoBandeiraCampanhaHtml(selecaoId, compact) {
  const s = selecaoPorId(selecaoId);
  const nome = escapeHtml(s?.nome ?? selecaoId);
  const iso = s?.iso ?? "xx";
  const w = compact ? 20 : 28;
  const h = Math.max(12, Math.round((w * 2) / 3));
  return `<span class="nome-com-bandeira"><img class="campanha-inline-flag" src="${urlBandeira(iso, w)}" alt="" width="${w}" height="${h}" loading="lazy" />${nome}</span>`;
}

function htmlTabelaClassificacaoGrupoCopa(L, compact) {
  if (!copaEstado) return "";
  const ids = copaEstado.grupos[L];
  const partidas = copaEstado.partidasPorGrupo[L].filter((x) => x.gh >= 0);
  const ordem = ordenarGrupoFifa(ids, partidas, copaEstado.rng);
  const agg = agregarClassificacao(ids, partidas);
  const th = compact
    ? "<th>#</th><th>Seleção</th><th>PJ</th><th>PTS</th>"
    : "<th>#</th><th>Seleção</th><th>PJ</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>Pts</th>";
  let html = `<table><thead><tr>${th}</tr></thead><tbody>`;
  ordem.forEach((id, i) => {
    const s = SELECOES.find((x) => x.id === id);
    const r = agg[id];
    const cls = id === copaEstado.playerTeamId ? ' class="destaque-jogador"' : "";
    if (compact) {
      html += `<tr${cls}><td>${i + 1}</td><td>${escapeHtml(s?.nome ?? id)}</td><td>${r.pj}</td><td>${r.pts}</td></tr>`;
    } else {
      html += `<tr${cls}><td>${i + 1}</td><td>${escapeHtml(s?.nome ?? id)}</td><td>${r.pj}</td><td>${r.vit}</td><td>${r.emp}</td><td>${r.der}</td><td>${r.gf}</td><td>${r.gc}</td><td>${r.sg}</td><td>${r.pts}</td></tr>`;
    }
  });
  html += "</tbody></table>";
  return html;
}

function pintarTodasClassificacoesGruposCopa() {
  if (!copaEstado || !els.copaTabelasTodosGrupos) return;
  els.copaTabelasTodosGrupos.replaceChildren();
  const ordL = Object.keys(copaEstado.grupos).sort();
  for (const L of ordL) {
    const box = document.createElement("div");
    box.className = "copa-mini-tabela-grupo";
    if (L === copaEstado.grupoPlayer) box.classList.add("copa-mini-tabela-grupo--player");
    const h = document.createElement("h4");
    h.textContent = `Grupo ${L}`;
    const inner = document.createElement("div");
    inner.innerHTML = htmlTabelaClassificacaoGrupoCopa(L, true);
    box.append(h, inner);
    els.copaTabelasTodosGrupos.appendChild(box);
  }
}

function pintarTabelaGrupoCopa() {
  if (!copaEstado || !els.copaTabelaGrupo) return;
  els.copaTabelaGrupo.innerHTML = htmlTabelaClassificacaoGrupoCopa(copaEstado.grupoPlayer, false);
  pintarTodasClassificacoesGruposCopa();
}

function chaveArtilheiroCopa(selecaoId, nome) {
  return `${selecaoId}::${nome}`;
}

function registrarGolArtilheiroCopa(selecaoId, nome) {
  if (!copaEstado || !nome || !selecaoId) return;
  if (!copaEstado.artilheiros) copaEstado.artilheiros = {};
  const k = chaveArtilheiroCopa(selecaoId, nome);
  if (!copaEstado.artilheiros[k]) {
    copaEstado.artilheiros[k] = { selecaoId, nome, gols: 0 };
  }
  copaEstado.artilheiros[k].gols++;
}

/**
 * Escolhe um jogador do pool com probabilidade proporcional ao ataque × fator aleatório.
 * @param {object[]} pool
 * @param {() => number} rng
 */
function pickWeightedByAtaque(pool, rng) {
  if (!pool || pool.length === 0) return null;
  const pesos = pool.map((p) => {
    const base = Math.max(1, p.ataque);
    return base * (0.72 + 0.56 * rng());
  });
  const sum = pesos.reduce((a, b) => a + b, 0);
  let r = rng() * sum;
  for (let i = 0; i < pool.length; i++) {
    r -= pesos[i];
    if (r <= 0) return pool[i].nome;
  }
  return pool[pool.length - 1].nome;
}

/**
 * Autor simulado (Copa): setor 60% ataque / 30% meio / 10% defesa (zagueiros);
 * titular 80% / reserva 20% quando os dois existem no setor; peso crescente com atributo ataque.
 * @param {string} selecaoId
 * @param {() => number} rng
 */
function sortearNomeAutorGolSimulado(selecaoId, rng) {
  const s = selecaoPorId(selecaoId);
  if (!s) return null;
  const titOut = s.titulares.filter((p) => p.posicao !== POSITIONS.GOLEIRO);
  const resOut = s.reservas.filter((p) => p.posicao !== POSITIONS.GOLEIRO);
  if (titOut.length === 0 && resOut.length === 0) return null;

  const u = rng();
  const setor =
    u < 0.6 ? POSITIONS.ATACANTE : u < 0.9 ? POSITIONS.MEIA : POSITIONS.ZAGUEIRO;

  let poolTit = titOut.filter((p) => p.posicao === setor);
  let poolRes = resOut.filter((p) => p.posicao === setor);

  if (poolTit.length === 0 && poolRes.length === 0) {
    poolTit = titOut;
    poolRes = resOut;
  }

  let pool;
  if (poolTit.length === 0) pool = poolRes;
  else if (poolRes.length === 0) pool = poolTit;
  else pool = rng() < 0.8 ? poolTit : poolRes;

  return pickWeightedByAtaque(pool, rng);
}

function registrarGolsPartidaSimuladaCopa(homeId, awayId, gh, ga, rng) {
  for (let i = 0; i < gh; i++) {
    const n = sortearNomeAutorGolSimulado(homeId, rng);
    if (n) registrarGolArtilheiroCopa(homeId, n);
  }
  for (let i = 0; i < ga; i++) {
    const n = sortearNomeAutorGolSimulado(awayId, rng);
    if (n) registrarGolArtilheiroCopa(awayId, n);
  }
}

function pintarArtilheirosCopa() {
  if (!copaEstado || !els.copaArtilheirosLista) return;
  if (!copaEstado.artilheiros) copaEstado.artilheiros = {};
  const linhas = Object.values(copaEstado.artilheiros).sort((a, b) =>
    b.gols !== a.gols ? b.gols - a.gols : a.nome.localeCompare(b.nome, "pt-BR"),
  );
  if (linhas.length === 0) {
    els.copaArtilheirosLista.innerHTML =
      "<p class=\"tela-menu-sub\">Ainda não há gols registrados nesta Copa.</p>";
    return;
  }
  const pid = copaEstado.playerTeamId;
  const top = linhas.slice(0, COPA_ARTILHEIROS_HUB_MAX);
  let html =
    "<table><thead><tr><th></th><th>Jogador</th><th>Seleção</th><th>Gols</th></tr></thead><tbody>";
  top.forEach((row, idx) => {
    const sel = SELECOES.find((x) => x.id === row.selecaoId);
    const cls = row.selecaoId === pid ? ' class="destaque-jogador"' : "";
    html += `<tr${cls}><td class="artilheiro-pos">${idx + 1}</td><td>${escapeHtml(row.nome)}</td><td>${escapeHtml(sel?.nome ?? row.selecaoId)}</td><td class="artilheiro-gols">${row.gols}</td></tr>`;
  });
  html += "</tbody></table>";
  els.copaArtilheirosLista.innerHTML = html;
}

/** Lista de artilheiros visível no hub (fase de grupos ou mata-mata). */
function mostrarSecaoArtilheirosCopaNoHub() {
  if (!els.copaArtilheirosWrap || !els.btnCopaVerArtilheiros) return;
  els.copaArtilheirosWrap.hidden = false;
  pintarArtilheirosCopa();
  els.btnCopaVerArtilheiros.hidden = false;
}

function esconderSecaoArtilheirosCopaNoHub() {
  if (els.copaArtilheirosWrap) els.copaArtilheirosWrap.hidden = true;
  if (els.btnCopaVerArtilheiros) els.btnCopaVerArtilheiros.hidden = true;
}

/**
 * @returns {{ L: string, homeId: string, awayId: string, gh: number, ga: number }[]}
 */
function simularRodadaGruposCopa(/** @type {1 | 2 | 3} */ numeroRodada) {
  if (!copaEstado) return [];
  /** @type {{ L: string, homeId: string, awayId: string, gh: number, ga: number }[]} */
  const registradas = [];
  simularRodadaGruposExcetoJogoHumano(
    copaEstado.grupos,
    copaEstado.partidasPorGrupo,
    copaEstado.grupoPlayer,
    copaEstado.playerTeamId,
    numeroRodada,
    forcaSelecaoId,
    copaEstado.rng,
    (L, homeId, awayId, gh, ga) => {
      registradas.push({ L, homeId, awayId, gh, ga });
      registrarGolsPartidaSimuladaCopa(homeId, awayId, gh, ga, copaEstado.rng);
    },
    simularPlacarCopaMundial,
    COPA_BONUS_MANDANTE_GRUPO,
  );
  return registradas;
}

function ordinalRodadaGruposPt(n) {
  if (n === 1) return "1.ª";
  if (n === 2) return "2.ª";
  if (n === 3) return "3.ª";
  return `${n}.ª`;
}

function siglaSelecaoIdCopa(id) {
  return SELECOES.find((x) => x.id === id)?.sigla ?? id;
}

function formatarDataSaveCopa(iso) {
  try {
    return new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
  } catch {
    return String(iso);
  }
}

function nomeFaseCopaCurta(f) {
  const m = {
    grupos: "Grupos",
    r32: "16-avos",
    oitavas: "Oitavas",
    quartas: "Quartas",
    semi: "Semis",
    final: "Final",
    eliminado: "Eliminado",
    campeao: "Campeão",
  };
  return m[/** @type {keyof typeof m} */ (f)] ?? f;
}

/** @param {Record<string, string[]>} grupos */
function preencherGradeGruposCopa(grupos) {
  if (!els.copaGruposGrid) return;
  els.copaGruposGrid.replaceChildren();
  const ordL = Object.keys(grupos).sort();
  for (const L of ordL) {
    const box = document.createElement("div");
    box.className = "copa-mini-grupo";
    const h = document.createElement("h4");
    h.textContent = `Grupo ${L}`;
    const ul = document.createElement("ul");
    for (const id of grupos[L]) {
      const s = SELECOES.find((x) => x.id === id);
      const li = document.createElement("li");
      const im = document.createElement("img");
      im.src = urlBandeira(s?.iso ?? "xx", 40);
      im.alt = "";
      li.append(im, document.createTextNode(s?.nome ?? id));
      ul.appendChild(li);
    }
    box.append(h, ul);
    els.copaGruposGrid.appendChild(box);
  }
}

function sincronizarCardSelecaoCopaComEstado() {
  if (!els.copaCardsJogador || !idSelecaoCopaEscolhida) return;
  els.copaCardsJogador.querySelectorAll(".card-selecao").forEach((b) => {
    b.classList.toggle("card-selecao--ativa", b.dataset.selecaoId === idSelecaoCopaEscolhida);
  });
}

function atualizarSelectSobrescreverCopa() {
  const sel = els.copaSalvarSobrescrever;
  if (!sel) return;
  const cur = sel.value;
  sel.replaceChildren();
  const o0 = document.createElement("option");
  o0.value = "";
  o0.textContent = "Salvar como novo";
  sel.appendChild(o0);
  for (const s of listarSavesCopaOrdenados()) {
    const o = document.createElement("option");
    o.value = s.id;
    o.textContent = `${s.name} — ${formatarDataSaveCopa(s.savedAt)}`;
    sel.appendChild(o);
  }
  if ([...sel.options].some((o) => o.value === cur)) sel.value = cur;
  else sel.value = "";
}

function pintarListaSavesCopaHub() {
  if (!els.copaHubSavesLista) return;
  atualizarSelectSobrescreverCopa();
  els.copaHubSavesLista.replaceChildren();
  for (const s of listarSavesCopaOrdenados()) {
    els.copaHubSavesLista.appendChild(criarLinhaSaveCopa(s, "hub"));
  }
}

function pintarListaCarregarCopa() {
  if (!els.carregarCopaLista || !els.carregarCopaVazio) return;
  const saves = listarSavesCopaOrdenados();
  els.carregarCopaLista.replaceChildren();
  els.carregarCopaVazio.hidden = saves.length > 0;
  for (const s of saves) {
    els.carregarCopaLista.appendChild(criarLinhaSaveCopa(s, "carregar"));
  }
}

/**
 * @param {{ id: string, name: string, savedAt: string, payload: { plain?: { playerTeamId?: string, faseCopa?: string } } }} entry
 * @param {"hub" | "carregar"} modo
 */
function criarLinhaSaveCopa(entry, modo) {
  const row = document.createElement("div");
  row.className = "copa-save-row";
  row.setAttribute("role", "listitem");
  const meta = document.createElement("div");
  meta.className = "copa-save-row-meta";
  const vn = document.createElement("span");
  vn.className = "copa-save-row-nome";
  vn.textContent = entry.name || "(sem nome)";
  const vd = document.createElement("span");
  vd.className = "copa-save-row-data";
  const sel = SELECOES.find((x) => x.id === entry.payload?.plain?.playerTeamId);
  const fase = entry.payload?.plain?.faseCopa ?? "?";
  vd.textContent = `${formatarDataSaveCopa(entry.savedAt)} · ${sel?.nome ?? "?"} · ${nomeFaseCopaCurta(fase)}`;
  meta.append(vn, vd);
  const ac = document.createElement("div");
  ac.className = "copa-save-row-acoes";
  const bL = document.createElement("button");
  bL.type = "button";
  bL.className = modo === "carregar" ? "btn pri" : "btn sec";
  bL.textContent = "Carregar";
  bL.addEventListener("click", () => aplicarCarregarSavePorId(entry.id));
  const bX = document.createElement("button");
  bX.type = "button";
  bX.className = "btn sec";
  bX.textContent = "Excluir";
  bX.addEventListener("click", () => {
    if (confirm(`Excluir o save "${entry.name}"?`)) {
      removerSaveCopa(entry.id);
      pintarListaSavesCopaHub();
      pintarListaCarregarCopa();
    }
  });
  ac.append(bL, bX);
  row.append(meta, ac);
  return row;
}

function mostrarFeedbackSalvarCopa(msg) {
  if (!els.copaSalvarFeedback) return;
  if (copaSalvarFeedbackTimer) clearTimeout(copaSalvarFeedbackTimer);
  els.copaSalvarFeedback.hidden = false;
  els.copaSalvarFeedback.textContent = msg;
  copaSalvarFeedbackTimer = setTimeout(() => {
    if (els.copaSalvarFeedback) els.copaSalvarFeedback.hidden = true;
    copaSalvarFeedbackTimer = null;
  }, 3500);
}

function salvarProgressoCopaDaUi() {
  if (!copaEstado) {
    alert("Não há campeonato em andamento.");
    return;
  }
  const nome = (els.copaSalvarNome?.value ?? "").trim();
  if (!nome) {
    alert("Digite um nome para o save.");
    els.copaSalvarNome?.focus();
    return;
  }
  let block;
  try {
    block = serializarCopaEstadoParaJson(copaEstado);
  } catch (e) {
    console.error(e);
    alert("Erro ao preparar o save.");
    return;
  }
  const sobId = els.copaSalvarSobrescrever?.value ?? "";
  if (sobId) {
    substituirSaveCopa(sobId, nome, block);
    mostrarFeedbackSalvarCopa("Progresso atualizado.");
  } else {
    gravarNovoSaveCopa(nome, block);
    mostrarFeedbackSalvarCopa("Progresso salvo.");
  }
  if (els.copaSalvarNome) els.copaSalvarNome.value = "";
  pintarListaSavesCopaHub();
  pintarListaCarregarCopa();
}

/** @param {string} id */
function aplicarCarregarSavePorId(id) {
  if (copaEstado && !confirm("Substituir o campeonato atual pelo save selecionado?")) return;
  const entry = obterSaveCopaPorId(id);
  if (!entry) {
    alert("Save não encontrado.");
    return;
  }
  try {
    copaEstado = /** @type {typeof copaEstado} */ (carregarEstadoDoSave(entry));
  } catch (e) {
    console.error(e);
    alert("Não foi possível carregar este save.");
    return;
  }
  restaurarUiCopaCarregada();
}

function abrirTelaCarregarCopa() {
  if (els.telaInicio) {
    els.telaInicio.setAttribute("hidden", "");
    els.telaInicio.style.display = "none";
  }
  if (els.telaAmistoso) {
    els.telaAmistoso.setAttribute("hidden", "");
    els.telaAmistoso.style.display = "none";
  }
  if (els.telaCopa) {
    els.telaCopa.setAttribute("hidden", "");
    els.telaCopa.style.display = "none";
  }
  if (els.jogoRoot) {
    els.jogoRoot.setAttribute("hidden", "");
    els.jogoRoot.style.display = "none";
  }
  if (els.telaCarregarCopa) {
    els.telaCarregarCopa.removeAttribute("hidden");
    els.telaCarregarCopa.style.removeProperty("display");
  }
  if (els.telaConfiguracoes) {
    els.telaConfiguracoes.setAttribute("hidden", "");
    els.telaConfiguracoes.style.display = "none";
  }
  pintarListaCarregarCopa();
  window.scrollTo(0, 0);
}

function fecharTelaCarregarCopa() {
  if (els.telaCarregarCopa) {
    els.telaCarregarCopa.setAttribute("hidden", "");
    els.telaCarregarCopa.style.display = "none";
  }
  if (els.telaInicio) {
    els.telaInicio.removeAttribute("hidden");
    els.telaInicio.style.removeProperty("display");
  }
  window.scrollTo(0, 0);
}

function restaurarUiCopaCarregada() {
  if (!copaEstado) return;
  if (els.jogoRoot) {
    els.jogoRoot.setAttribute("hidden", "");
    els.jogoRoot.style.display = "none";
  }
  if (els.telaInicio) {
    els.telaInicio.setAttribute("hidden", "");
    els.telaInicio.style.display = "none";
  }
  if (els.telaAmistoso) {
    els.telaAmistoso.setAttribute("hidden", "");
    els.telaAmistoso.style.display = "none";
  }
  if (els.telaCarregarCopa) {
    els.telaCarregarCopa.setAttribute("hidden", "");
    els.telaCarregarCopa.style.display = "none";
  }
  if (els.telaCopa) {
    els.telaCopa.removeAttribute("hidden");
    els.telaCopa.style.removeProperty("display");
  }
  tipoModoJogo = "copa";
  idSelecaoCopaEscolhida = copaEstado.playerTeamId;
  copaPartidaKnockout = false;
  resetFlagsProrrogacaoCopa();
  if (!copaCardsMontados) {
    montarCardsCopaSelecao();
    copaCardsMontados = true;
  }
  sincronizarCardSelecaoCopaComEstado();
  mostrarPassoCopa("grupos");
  preencherGradeGruposCopa(copaEstado.grupos);
  const f = copaEstado.faseCopa;
  if (f === "grupos") {
    if (els.copaGruposGrid) els.copaGruposGrid.hidden = false;
    if (els.copaGruposIntro) {
      const sn = SELECOES.find((x) => x.id === copaEstado.playerTeamId)?.nome ?? "";
      els.copaGruposIntro.textContent = `Você comanda ${sn}, no grupo ${copaEstado.grupoPlayer}. Há 12 grupos (A–L) com 4 seleções; classificam os 2 primeiros de cada grupo e os 8 melhores terceiros.`;
      els.copaGruposIntro.hidden = false;
    }
  } else {
    if (els.copaGruposGrid) els.copaGruposGrid.hidden = true;
    if (els.copaGruposIntro) els.copaGruposIntro.hidden = true;
  }
  if (f === "grupos") {
    mostrarTelaCopaHubAposJogoGrupo();
  } else if (f === "r32" || f === "oitavas" || f === "quartas" || f === "semi" || f === "final") {
    mostrarTelaCopaHubMataMata();
  } else if (f === "eliminado") {
    const temChaveMataMata = Boolean(
      copaEstado.eliminatoria?.r32?.length || copaEstado.eliminatoria?.oitavas?.length,
    );
    if (copaEstado.detalheEliminacaoCopa === "grupos" && !temChaveMataMata) {
      mostrarTelaCopaNaoClassificou();
    } else {
      mostrarTelaCopaEliminado();
    }
  } else if (f === "campeao") {
    mostrarTelaCopaCampeao();
  } else {
    mostrarTelaCopaHubAposJogoGrupo();
  }
  window.scrollTo(0, 0);
}

function ocultarChaveamentoCopa() {
  if (els.copaChaveWrap) els.copaChaveWrap.hidden = true;
  if (els.copaChave) els.copaChave.replaceChildren();
}

const FASE_CHAVE_ORDER = /** @type {const} */ (["r32", "oitavas", "quartas", "semi", "final"]);

/**
 * Enquanto o seu jogo da fase atual ainda não tem resultado, não destacamos vencedor
 * nos outros jogos já simulados (CPU×CPU), para o chaveamento não parecer “decidido ao acaso”.
 */
function enfatizarResultadosColunaChave(faseCol, jogosCol) {
  if (!copaEstado || !jogosCol?.length) return true;
  const cur = copaEstado.faseCopa;
  if (cur === "campeao" || cur === "eliminado") return true;
  const iCol = FASE_CHAVE_ORDER.indexOf(faseCol);
  const iCur = FASE_CHAVE_ORDER.indexOf(cur);
  if (iCol < 0 || iCur < 0) return true;
  if (iCol < iCur) return true;
  if (iCol > iCur) return false;
  const pid = copaEstado.playerTeamId;
  const humanoPendente = jogosCol.some(
    (j) => j && !j.winnerId && (j.homeId === pid || j.awayId === pid),
  );
  return !humanoPendente;
}

/**
 * @param {string | null | undefined} id
 * @param {string | null | undefined} winnerId
 * @param {string} playerTeamId
 * @param {boolean} enfatizarResultado
 */
function criarCelulaTimeChave(id, winnerId, playerTeamId, enfatizarResultado) {
  const wrap = document.createElement("div");
  wrap.className = "copa-chave-time";
  if (id && playerTeamId && id === playerTeamId) wrap.classList.add("copa-chave-seu-time");
  if (!id) {
    wrap.classList.add("copa-chave-tbd", "copa-chave-tbd-celula");
    wrap.textContent = "—";
    wrap.title = "A definir";
    wrap.setAttribute("aria-label", "A definir");
    return wrap;
  }
  const s = SELECOES.find((x) => x.id === id);
  const nome = s?.nome ?? id;
  wrap.classList.add("copa-chave-time--bandeira");
  wrap.title = nome;
  wrap.setAttribute("aria-label", nome);
  const img = document.createElement("img");
  img.className = "copa-chave-bandeira-img";
  img.src = urlBandeira(s?.iso ?? "xx", 80);
  img.alt = nome;
  if (enfatizarResultado && winnerId != null && winnerId !== "") {
    if (id === winnerId) wrap.classList.add("copa-chave-vencedor");
    else wrap.classList.add("copa-chave-eliminado");
  }
  wrap.appendChild(img);
  return wrap;
}

/**
 * @param {{ homeId: string, awayId: string, winnerId: string | null }} jogo
 * @param {string} [legenda]
 * @param {string} playerTeamId
 * @param {boolean} enfatizarResultado
 */
function textoPlacarCardChaveCopa(/** @type {{ gh?: number, ga?: number, penGh?: number, penGa?: number }} */ jogo) {
  if (!Number.isFinite(jogo.gh) || !Number.isFinite(jogo.ga)) return "";
  let t = `${jogo.gh} × ${jogo.ga}`;
  if (Number.isFinite(jogo.penGh) && Number.isFinite(jogo.penGa)) {
    t += ` (${jogo.penGh} × ${jogo.penGa} pen.)`;
  }
  return t;
}

function criarCardJogoChave(jogo, legenda, playerTeamId, enfatizarResultado) {
  const card = document.createElement("div");
  card.className = "copa-chave-jogo";
  if (legenda) {
    const cap = document.createElement("div");
    cap.className = "copa-chave-jogo-legenda";
    cap.textContent = legenda;
    card.appendChild(cap);
  }
  const mid = document.createElement("div");
  mid.className = "copa-chave-jogo-meio";
  const vs = document.createElement("span");
  vs.className = "copa-chave-vs";
  vs.textContent = "×";
  mid.append(
    criarCelulaTimeChave(jogo.homeId, jogo.winnerId, playerTeamId, enfatizarResultado),
    vs,
    criarCelulaTimeChave(jogo.awayId, jogo.winnerId, playerTeamId, enfatizarResultado),
  );
  card.appendChild(mid);
  const pl = textoPlacarCardChaveCopa(jogo);
  if (pl) {
    const plEl = document.createElement("div");
    plEl.className = "copa-chave-jogo-placar";
    plEl.textContent = pl;
    card.appendChild(plEl);
  }
  return card;
}

/**
 * @param {string} titulo
 * @param {HTMLElement[]} cards
 */
function criarColunaRodadaChave(titulo, cards) {
  const col = document.createElement("div");
  col.className = "copa-chave-round";
  const h = document.createElement("h4");
  h.className = "copa-chave-round-titulo";
  h.textContent = titulo;
  col.appendChild(h);
  for (const c of cards) col.appendChild(c);
  return col;
}

function pintarChaveamentoCopa() {
  if (!els.copaChave || !els.copaChaveWrap || !copaEstado?.eliminatoria) {
    ocultarChaveamentoCopa();
    return;
  }
  const pid = copaEstado.playerTeamId;
  const e = copaEstado.eliminatoria;
  const hasR32 = e.r32?.length === 16;
  const hasOit = e.oitavas?.length === 8;
  if (!hasR32 && !hasOit) {
    ocultarChaveamentoCopa();
    return;
  }
  els.copaChave.replaceChildren();

  const bracket = document.createElement("div");
  bracket.className = "copa-chave-bracket";
  bracket.setAttribute("aria-label", "Chaveamento em duas metades até a final");

  const ladoEsq = document.createElement("div");
  ladoEsq.className = "copa-chave-lado copa-chave-lado--esq";
  const ladoDir = document.createElement("div");
  ladoDir.className = "copa-chave-lado copa-chave-lado--dir";
  const centro = document.createElement("div");
  centro.className = "copa-chave-centro";

  if (hasR32) {
    const r32 = e.r32;
    const empR = enfatizarResultadosColunaChave("r32", r32);
    const mkR32 = (/** @type {number} */ idx) =>
      criarCardJogoChave(r32[idx], ROTULOS_R32_FIFA_2026[idx], pid, empR);
    ladoEsq.appendChild(
      criarColunaRodadaChave("Rodada de 32", [
        mkR32(0),
        mkR32(1),
        mkR32(2),
        mkR32(3),
        mkR32(4),
        mkR32(5),
        mkR32(6),
        mkR32(7),
      ]),
    );
  }

  if (hasOit) {
    const oit = e.oitavas;
    const empOit = enfatizarResultadosColunaChave("oitavas", oit);
    const mkOit = (/** @type {number} */ idx) =>
      criarCardJogoChave(oit[idx], ROTULOS_OITAVAS_FIFA[idx], pid, empOit);
    ladoEsq.appendChild(
      criarColunaRodadaChave("Oitavas", [mkOit(0), mkOit(1), mkOit(2), mkOit(3)]),
    );
    ladoDir.appendChild(
      criarColunaRodadaChave("Oitavas", [mkOit(4), mkOit(5), mkOit(6), mkOit(7)]),
    );
  }

  if (hasR32) {
    const r32 = e.r32;
    const empR = enfatizarResultadosColunaChave("r32", r32);
    const mkR32 = (/** @type {number} */ idx) =>
      criarCardJogoChave(r32[idx], ROTULOS_R32_FIFA_2026[idx], pid, empR);
    const colR32D = criarColunaRodadaChave("Rodada de 32", [
      mkR32(8),
      mkR32(9),
      mkR32(10),
      mkR32(11),
      mkR32(12),
      mkR32(13),
      mkR32(14),
      mkR32(15),
    ]);
    /* ladoDir usa flex-start: 1.º filho = coluna junto à final. Oitavas antes, R32 à direita (espelho do lado esquerdo). */
    ladoDir.appendChild(colR32D);
  }

  if (e.quartas?.length === 4) {
    const empQ = enfatizarResultadosColunaChave("quartas", e.quartas);
    const q = e.quartas;
    const colQuaE = criarColunaRodadaChave("Quartas", [
      criarCardJogoChave(q[0], ROTULOS_QUARTAS_FIFA[0], pid, empQ),
      criarCardJogoChave(q[1], ROTULOS_QUARTAS_FIFA[1], pid, empQ),
    ]);
    const colQuaD = criarColunaRodadaChave("Quartas", [
      criarCardJogoChave(q[2], ROTULOS_QUARTAS_FIFA[2], pid, empQ),
      criarCardJogoChave(q[3], ROTULOS_QUARTAS_FIFA[3], pid, empQ),
    ]);
    ladoEsq.appendChild(colQuaE);
    ladoDir.insertBefore(colQuaD, ladoDir.firstChild);
  }

  if (e.semi?.length === 2) {
    const empS = enfatizarResultadosColunaChave("semi", e.semi);
    const s = e.semi;
    const colSemiE = criarColunaRodadaChave("Semifinal", [
      criarCardJogoChave(s[0], ROTULOS_SEMI_FIFA[0], pid, empS),
    ]);
    const colSemiD = criarColunaRodadaChave("Semifinal", [
      criarCardJogoChave(s[1], ROTULOS_SEMI_FIFA[1], pid, empS),
    ]);
    ladoEsq.appendChild(colSemiE);
    ladoDir.insertBefore(colSemiD, ladoDir.firstChild);
  }

  const hFin = document.createElement("h4");
  hFin.className = "copa-chave-round-titulo copa-chave-centro-titulo";
  hFin.textContent = "Final";
  centro.appendChild(hFin);
  if (e.final?.length === 1) {
    const empF = enfatizarResultadosColunaChave("final", e.final);
    centro.appendChild(
      criarCardJogoChave(e.final[0], ROTULO_FINAL_FIFA, pid, empF),
    );
  } else {
    const p = document.createElement("p");
    p.className = "copa-chave-centro-placeholder";
    p.textContent = "—";
    centro.appendChild(p);
  }

  bracket.append(ladoEsq, centro, ladoDir);
  els.copaChave.appendChild(bracket);
  els.copaChaveWrap.hidden = false;
}

function pintarResultadosRodadaCopa() {
  if (!els.copaResultadosRodadaWrap || !els.copaResultadosRodadaLista || !els.copaResultadosRodadaTitulo)
    return;
  const u = copaEstado?.ultimaRodadaResultados;
  if (!u?.partidas?.length) {
    els.copaResultadosRodadaWrap.hidden = true;
    els.copaResultadosRodadaLista.replaceChildren();
    return;
  }
  els.copaResultadosRodadaWrap.hidden = false;
  els.copaResultadosRodadaTitulo.textContent = `Resultados da ${ordinalRodadaGruposPt(u.numero)} rodada (fase de grupos)`;
  const pid = copaEstado?.playerTeamId;
  const ord = [...u.partidas].sort((a, b) => {
    const aSeu = pid && (a.homeId === pid || a.awayId === pid);
    const bSeu = pid && (b.homeId === pid || b.awayId === pid);
    if (aSeu !== bSeu) return aSeu ? -1 : 1;
    return a.L.localeCompare(b.L) || a.homeId.localeCompare(b.homeId);
  });
  els.copaResultadosRodadaLista.replaceChildren();
  for (const row of ord) {
    const div = document.createElement("div");
    const seuJogo = Boolean(pid && (row.homeId === pid || row.awayId === pid));
    div.className = seuJogo
      ? "copa-res-rodada-linha copa-res-rodada-linha--seu-jogo"
      : "copa-res-rodada-linha";
    if (seuJogo) div.setAttribute("aria-label", "Seu jogo nesta rodada");
    const sh = siglaSelecaoIdCopa(row.homeId);
    const sa = siglaSelecaoIdCopa(row.awayId);
    div.textContent = `Grupo ${row.L}: ${sh} ${row.gh} × ${row.ga} ${sa}`;
    els.copaResultadosRodadaLista.appendChild(div);
  }
}

function finalizarGruposCopa() {
  if (!copaEstado) return;
  const { ordemGrupos, r32 } = construirEliminatoriaCopa48(
    copaEstado.grupos,
    copaEstado.partidasPorGrupo,
    copaEstado.rng,
    forcaSelecaoId,
  );
  copaEstado.ordemGrupos = ordemGrupos;
  copaEstado.eliminatoria = { r32, oitavas: null, quartas: null, semi: null, final: null };
  copaEstado.jogosEliminatorios = r32;
  copaEstado.faseCopa = "r32";
  simularJogosCpuSemHumanoNaRodada();
  copaEstado.idxJogoEliminatorio = copaEstado.jogosEliminatorios.findIndex(
    (j) =>
      j.homeId === copaEstado.playerTeamId ||
      j.awayId === copaEstado.playerTeamId,
  );
  copaEstado.amarelosAcumulado = {};
}

/**
 * Completa jogos de grupo em aberto, monta o mata-mata e simula até o campeão (CPU×CPU).
 * Útil na campanha: não classificado para o mata-mata, ou eliminado na fase de grupos mas ainda
 * quer ver o restante da Copa.
 */
function simularRestanteCopaDoEstadoAtualAteCampeao() {
  if (!copaEstado) return;
  for (const nr of /** @type {(1 | 2 | 3)[]} */ ([1, 2, 3])) {
    simularRodadaGruposCopaTodasAsPartidas(
      copaEstado.grupos,
      copaEstado.partidasPorGrupo,
      nr,
      forcaSelecaoId,
      copaEstado.rng,
      (L, homeId, awayId, gh, ga) => {
        registrarGolsPartidaSimuladaCopa(homeId, awayId, gh, ga, copaEstado.rng);
      },
      simularPlacarCopaMundial,
      COPA_BONUS_MANDANTE_GRUPO,
    );
  }
  finalizarGruposCopa();
  for (let guard = 0; guard < 40; guard++) {
    const lista = copaEstado.jogosEliminatorios;
    if (!lista?.length) break;
    for (const j of lista) {
      if (!j.winnerId) j.winnerId = simularJogoCpuVsCpu(j);
    }
    const fase = copaEstado.faseCopa;
    if (fase === "r32") {
      if (lista.some((j) => !j.winnerId)) continue;
      const v = lista.map((x) => x.winnerId).filter(Boolean);
      if (v.length !== 16) break;
      const oit = montarOitavasDezesseisAvos(v);
      if (copaEstado.eliminatoria) copaEstado.eliminatoria.oitavas = oit;
      copaEstado.jogosEliminatorios = oit;
      copaEstado.faseCopa = "oitavas";
      continue;
    }
    if (fase === "oitavas") {
      if (lista.some((j) => !j.winnerId)) continue;
      const v = lista.map((x) => x.winnerId).filter(Boolean);
      if (v.length !== 8) break;
      const qua = montarQuartasFifa(v);
      if (copaEstado.eliminatoria) copaEstado.eliminatoria.quartas = qua;
      copaEstado.jogosEliminatorios = qua;
      copaEstado.faseCopa = "quartas";
      continue;
    }
    if (fase === "quartas") {
      if (lista.some((j) => !j.winnerId)) continue;
      const v = lista.map((x) => x.winnerId).filter(Boolean);
      if (v.length !== 4) break;
      const semi = montarSemiFifa(v);
      if (copaEstado.eliminatoria) copaEstado.eliminatoria.semi = semi;
      copaEstado.jogosEliminatorios = semi;
      copaEstado.faseCopa = "semi";
      continue;
    }
    if (fase === "semi") {
      if (lista.some((j) => !j.winnerId)) continue;
      const v = lista.map((x) => x.winnerId).filter(Boolean);
      if (v.length !== 2) break;
      const fin = montarFinal(v[0], v[1]);
      if (copaEstado.eliminatoria) copaEstado.eliminatoria.final = fin;
      copaEstado.jogosEliminatorios = fin;
      copaEstado.faseCopa = "final";
      continue;
    }
    if (fase === "final") {
      const j0 = lista[0];
      if (!j0?.winnerId) continue;
      copaEstado.campeaoId = j0.winnerId;
      copaEstado.faseCopa = "campeao";
      break;
    }
    break;
  }
}

/**
 * Campanha: seleção não estava entre as 48 classificadas — simula a Copa inteira só para consulta.
 */
function completarCopaCampanhaModoEspectador() {
  if (!copaEstado?.copaEspectadorCampanha) return;
  simularRestanteCopaDoEstadoAtualAteCampeao();
}

function ocultarCelebracaoCopa() {
  if (els.copaCelebracao) els.copaCelebracao.hidden = true;
}

function ocultarEliminacaoCopa() {
  if (els.copaEliminacao) els.copaEliminacao.hidden = true;
}

function ocultarBannersDestaqueCopa() {
  ocultarCelebracaoCopa();
  ocultarEliminacaoCopa();
}

/**
 * Fase em que a seleção do jogador foi eliminada (para texto do banner). Saves antigos sem campo: grupos se não há mata-mata; senão texto genérico.
 * @returns {"grupos"|"r32"|"oitavas"|"quartas"|"semi"|"final"|null}
 */
function resolverDetalheEliminacaoCopa() {
  if (!copaEstado) return "grupos";
  const d = copaEstado.detalheEliminacaoCopa;
  if (
    d === "grupos" ||
    d === "r32" ||
    d === "oitavas" ||
    d === "quartas" ||
    d === "semi" ||
    d === "final"
  )
    return d;
  if (copaEstado.faseCopa !== "eliminado") return "grupos";
  if (!copaEstado.eliminatoria?.oitavas && !copaEstado.eliminatoria?.r32) return "grupos";
  return null;
}

/**
 * @param {"grupos"|"r32"|"oitavas"|"quartas"|"semi"|"final"|null} det
 */
function subtituloEliminacaoCopa(det) {
  if (det === "grupos") return "Fora na fase de grupos";
  if (det === "r32") return "Eliminado na rodada de 32";
  if (det === "oitavas") return "Eliminado nas oitavas de final";
  if (det === "quartas") return "Eliminado nas quartas de final";
  if (det === "semi") return "Eliminado na semifinal";
  if (det === "final") return "Vice-campeão";
  return "Eliminado da Copa";
}

/**
 * @param {"grupos"|"r32"|"oitavas"|"quartas"|"semi"|"final"|null} det
 */
function textoParagrafoEliminacaoCopa(det) {
  if (det === "grupos") {
    return copaEstado?.origemCampanha
      ? "Sua seleção não se classificou para o mata-mata (2 primeiros de cada grupo + 8 melhores terceiros). O restante da Copa foi simulado — confira a chave, \"Ver tabela\" e os artilheiros."
      : "Sua seleção não se classificou para o mata-mata (2 primeiros de cada grupo + 8 melhores terceiros) e está eliminada da Copa do Mundo.";
  }
  if (det === "r32") {
    return "Sua seleção foi eliminada na rodada de 32 (dezesseis-avos). Abaixo, a chave mostra o caminho até o título.";
  }
  if (det === "oitavas") {
    return "Sua seleção foi eliminada nas oitavas de final. Abaixo, a chave mostra o caminho até o título.";
  }
  if (det === "quartas") {
    return "Sua seleção foi eliminada nas quartas de final. Confira a chave e o campeão abaixo.";
  }
  if (det === "semi") {
    return "Sua seleção parou na semifinal. Veja abaixo quem saiu campeão.";
  }
  if (det === "final") {
    return "Sua seleção chegou à final, mas não levantou a taça. Abaixo, o resultado da decisão e a chave completa.";
  }
  return "Sua seleção foi eliminada da Copa do Mundo. A chave abaixo mostra os resultados até a final.";
}

function mostrarEliminacaoCopaHub() {
  ocultarCelebracaoCopa();
  if (!copaEstado || !els.copaEliminacao) return;
  const sel = SELECOES.find((x) => x.id === copaEstado.playerTeamId);
  const nome = sel?.nome ?? "Sua seleção";
  const det = resolverDetalheEliminacaoCopa();
  if (els.copaEliminacaoNome) els.copaEliminacaoNome.textContent = nome;
  if (els.copaEliminacaoBandeira && sel) {
    els.copaEliminacaoBandeira.src = urlBandeira(sel.iso, 132);
    els.copaEliminacaoBandeira.alt = `Bandeira de ${sel.nome}`;
  }
  if (els.copaEliminacaoSub) els.copaEliminacaoSub.textContent = subtituloEliminacaoCopa(det);
  if (els.copaEliminacaoTexto) els.copaEliminacaoTexto.textContent = textoParagrafoEliminacaoCopa(det);
  els.copaEliminacao.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function mostrarTelaCopaHubAposJogoGrupo() {
  ocultarBannersDestaqueCopa();
  esconderJogoMostrarCopa();
  if (els.copaPassoSelecao) els.copaPassoSelecao.hidden = true;
  if (els.copaPassoGrupos) els.copaPassoGrupos.hidden = false;
  if (els.copaGruposGrid) els.copaGruposGrid.hidden = false;
  if (els.copaGruposIntro) els.copaGruposIntro.hidden = false;
  if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = false;
  if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = false;
  pintarTabelaGrupoCopa();
  pintarResultadosRodadaCopa();
  if (els.copaHubMsg) {
    els.copaHubMsg.hidden = false;
    if (copaEstado && copaEstado.idxAdversarioGrupo >= 3) {
      els.copaHubMsg.textContent =
        "Fase de grupos concluída para você. Se estiver classificado (2 primeiros ou entre os 8 melhores terceiros), segue para a rodada de 32 (dezesseis-avos). Use \"Ir ao mata-mata\" para fechar a fase de grupos nos outros grupos e montar a chave.";
    } else {
      const rest = 3 - (copaEstado?.idxAdversarioGrupo ?? 0);
      els.copaHubMsg.textContent =
        rest > 0
          ? `Faltam ${rest} jogo(s) na fase de grupos. Cada rodada só fecha nos outros grupos depois do seu jogo; os placares da rodada aparecem acima.`
          : "";
    }
  }
  {
    const prontoOitavas = copaEstado && copaEstado.idxAdversarioGrupo >= 3;
    let txt = "Próximo jogo";
    if (prontoOitavas) txt = "Ir ao mata-mata";
    else if (copaEstado && copaEstado.idxAdversarioGrupo < 3) {
      const n = copaEstado.idxAdversarioGrupo + 1;
      txt = `${n}.º jogo do grupo`;
    }
    copaHubBotoesJogoMostrar(txt, { mostrarSimular: !prontoOitavas });
  }
  if (els.btnCopaVerTabela) els.btnCopaVerTabela.hidden = false;
  mostrarSecaoArtilheirosCopaNoHub();
  if (els.btnCopaVoltarInicioHub) {
    els.btnCopaVoltarInicioHub.hidden = false;
    els.btnCopaVoltarInicioHub.textContent = copaEstado?.origemCampanha
      ? "Voltar à campanha"
      : "Voltar ao menu";
  }
  ocultarChaveamentoCopa();
  pintarListaSavesCopaHub();
}

function mostrarTelaCopaHubMataMata() {
  ocultarBannersDestaqueCopa();
  esconderJogoMostrarCopa();
  if (copaEstado) copaEstado.ultimaRodadaResultados = undefined;
  pintarResultadosRodadaCopa();
  if (els.copaPassoGrupos) els.copaPassoGrupos.hidden = false;
  if (els.copaGruposGrid) els.copaGruposGrid.hidden = true;
  if (els.copaGruposIntro) els.copaGruposIntro.hidden = true;
  if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = true;
  if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = true;
  if (els.copaHubMsg) {
    els.copaHubMsg.hidden = true;
    els.copaHubMsg.textContent = "";
  }
  copaHubBotoesJogoMostrar("Entrar em campo");
  if (els.btnCopaVerTabela) els.btnCopaVerTabela.hidden = true;
  mostrarSecaoArtilheirosCopaNoHub();
  if (els.btnCopaVoltarInicioHub) {
    els.btnCopaVoltarInicioHub.hidden = false;
    els.btnCopaVoltarInicioHub.textContent = copaEstado?.origemCampanha
      ? "Voltar à campanha"
      : "Voltar ao menu";
  }
  pintarChaveamentoCopa();
  pintarListaSavesCopaHub();
}

function mostrarTelaCopaEliminado() {
  esconderJogoMostrarCopa();
  if (copaEstado) copaEstado.ultimaRodadaResultados = undefined;
  pintarResultadosRodadaCopa();
  if (els.copaPassoSelecao) els.copaPassoSelecao.hidden = true;
  if (els.copaPassoGrupos) els.copaPassoGrupos.hidden = false;
  if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = true;
  if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = true;
  if (els.copaGruposGrid) els.copaGruposGrid.hidden = true;
  if (els.copaGruposIntro) els.copaGruposIntro.hidden = true;
  mostrarSecaoArtilheirosCopaNoHub();
  const temChaveMataMata = Boolean(
    copaEstado?.eliminatoria?.r32?.length || copaEstado?.eliminatoria?.oitavas?.length,
  );
  if (els.copaHubMsg) {
    els.copaHubMsg.hidden = false;
    const nomeCamp =
      copaEstado?.campeaoId != null
        ? SELECOES.find((x) => x.id === copaEstado.campeaoId)?.nome ?? "—"
        : "—";
    if (temChaveMataMata && copaEstado?.detalheEliminacaoCopa === "grupos") {
      els.copaHubMsg.textContent =
        `Sua seleção foi eliminada na fase de grupos. Campeão mundial: ${nomeCamp}. A chave abaixo mostra o mata-mata completo; use \"Ver tabela\" para as classificações dos 12 grupos.`;
    } else {
      els.copaHubMsg.textContent =
        `Sua seleção foi eliminada. Campeão mundial: ${nomeCamp}. A chave abaixo mostra os resultados até a final. Volte ao menu para uma nova Copa ou um amistoso.`;
    }
  }
  copaHubBotoesJogoOcultar();
  if (els.btnCopaVerTabela) els.btnCopaVerTabela.hidden = !temChaveMataMata;
  if (els.btnCopaVoltarInicioHub) {
    els.btnCopaVoltarInicioHub.hidden = false;
    els.btnCopaVoltarInicioHub.textContent = copaEstado?.origemCampanha
      ? "Voltar à campanha"
      : "Voltar ao menu";
  }
  mostrarEliminacaoCopaHub();
  pintarChaveamentoCopa();
  pintarListaSavesCopaHub();
}

function mostrarTelaCopaCampeao() {
  ocultarEliminacaoCopa();
  esconderJogoMostrarCopa();
  if (copaEstado) copaEstado.ultimaRodadaResultados = undefined;
  pintarResultadosRodadaCopa();
  if (els.copaPassoSelecao) els.copaPassoSelecao.hidden = true;
  if (els.copaPassoGrupos) els.copaPassoGrupos.hidden = false;
  if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = true;
  if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = true;
  if (els.copaGruposGrid) els.copaGruposGrid.hidden = true;
  if (els.copaGruposIntro) els.copaGruposIntro.hidden = true;
  mostrarSecaoArtilheirosCopaNoHub();
  const sel = SELECOES.find((x) => x.id === copaEstado?.campeaoId);
  const nome = sel?.nome ?? "Campeão";
  if (els.copaCelebracaoNome) els.copaCelebracaoNome.textContent = nome;
  if (els.copaCelebracaoBandeira && sel) {
    els.copaCelebracaoBandeira.src = urlBandeira(sel.iso, 160);
    els.copaCelebracaoBandeira.alt = `Bandeira de ${sel.nome}`;
  }
  const espectadorCamp = copaModoEspectadorCampanhaAtivo(copaEstado);
  if (els.copaCelebracaoTexto) {
    els.copaCelebracaoTexto.textContent = espectadorCamp
      ? "Modo acompanhamento: a sua seleção na campanha não disputou esta Copa entre as 48 vagas. O resultado acima é só o campeão simulado — não é a sua conquista como técnico."
      : "Você comandou esta seleção até o topo. A taça é sua — parabéns pela campanha.";
  }
  if (els.copaCelebracao) els.copaCelebracao.hidden = false;
  if (els.copaHubMsg) {
    els.copaHubMsg.hidden = false;
    els.copaHubMsg.textContent = espectadorCamp
      ? "Modo acompanhamento: chave completa e artilheiros. Use \"Ver tabela\" para as classificações dos 12 grupos."
      : "Abaixo: chave completa, artilheiros da campanha e opção de salvar este título no dispositivo.";
  }
  copaHubBotoesJogoOcultar();
  if (els.btnCopaVerTabela) els.btnCopaVerTabela.hidden = !espectadorCamp;
  if (els.btnCopaVoltarInicioHub) {
    els.btnCopaVoltarInicioHub.hidden = false;
    els.btnCopaVoltarInicioHub.textContent = copaEstado?.origemCampanha
      ? "Voltar à campanha"
      : "Voltar ao menu";
  }
  pintarChaveamentoCopa();
  pintarListaSavesCopaHub();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function mostrarTelaCopaNaoClassificou() {
  esconderJogoMostrarCopa();
  if (copaEstado) copaEstado.ultimaRodadaResultados = undefined;
  pintarResultadosRodadaCopa();
  if (els.copaPassoSelecao) els.copaPassoSelecao.hidden = true;
  if (els.copaPassoGrupos) els.copaPassoGrupos.hidden = false;
  if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = false;
  if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = false;
  pintarTabelaGrupoCopa();
  if (els.copaHubMsg) {
    els.copaHubMsg.hidden = false;
    els.copaHubMsg.textContent =
      "Sua seleção não se classificou para o mata-mata (2 primeiros + 8 melhores terceiros). Volte ao menu para tentar outra Copa.";
  }
  copaHubBotoesJogoOcultar();
  if (els.btnCopaVerTabela) els.btnCopaVerTabela.hidden = false;
  mostrarSecaoArtilheirosCopaNoHub();
  if (els.btnCopaVoltarInicioHub) {
    els.btnCopaVoltarInicioHub.hidden = false;
    els.btnCopaVoltarInicioHub.textContent = copaEstado?.origemCampanha
      ? "Voltar à campanha"
      : "Voltar ao menu";
  }
  mostrarEliminacaoCopaHub();
  ocultarChaveamentoCopa();
  pintarListaSavesCopaHub();
}

function tentarAvancarDosGruposCopa() {
  if (!copaEstado || copaEstado.faseCopa !== "grupos") return;
  const qualifica = jogadorQualificaParaMataMata48(
    copaEstado.grupos,
    copaEstado.partidasPorGrupo,
    copaEstado.playerTeamId,
    copaEstado.grupoPlayer,
    copaEstado.rng,
    forcaSelecaoId,
  );
  if (!qualifica) {
    copaEstado.detalheEliminacaoCopa = "grupos";
    simularRestanteCopaDoEstadoAtualAteCampeao();
    copaEstado.faseCopa = "eliminado";
    mostrarTelaCopaEliminado();
    return;
  }
  finalizarGruposCopa();
  mostrarTelaCopaHubMataMata();
}


function handleCopaProximoJogo() {
  if (!copaEstado) return;
  if (copaEstado.faseCopa === "grupos") {
    if (copaEstado.idxAdversarioGrupo < 3) {
      const adv = copaEstado.adversariosGrupo[copaEstado.idxAdversarioGrupo];
      if (adv) entrarNoJogoCopaVersus(adv);
      return;
    }
    tentarAvancarDosGruposCopa();
    return;
  }
  if (
    copaEstado.faseCopa === "r32" ||
    copaEstado.faseCopa === "oitavas" ||
    copaEstado.faseCopa === "quartas" ||
    copaEstado.faseCopa === "semi" ||
    copaEstado.faseCopa === "final"
  ) {
    const jogo = copaEstado.jogosEliminatorios[copaEstado.idxJogoEliminatorio];
    if (!jogo || jogo.winnerId) return;
    const cpuId =
      jogo.homeId === copaEstado.playerTeamId ? jogo.awayId : jogo.homeId;
    entrarNoJogoCopaVersus(cpuId);
  }
}

/**
 * Elenco do humano na Copa: campanha usa os 23 da campanha; standalone usa convocados gravados no estado; fallback = elenco padrão da seleção.
 * @returns {{ titulares: object[], reservas: object[] }}
 */
function montarTimeJogadorCopaHumano() {
  if (!copaEstado) throw new Error("Sem estado da Copa.");
  if (copaEstado.origemCampanha) {
    const est = campanhaEstadoMemoria ?? carregarCampanhaAtiva();
    if (est && est.selecaoId === copaEstado.playerTeamId) {
      return montarTimeJogadorCampanhaParaPartida(est);
    }
  }
  const list = copaEstado.convocadosHumanoLista;
  if (Array.isArray(list) && list.length === 23) {
    const clones = list.map((j) => ({ ...j }));
    return escalaçãoInicialDeConvocados23(clones);
  }
  return elencoSelecaoCom12Reservas(copaEstado.playerTeamId);
}

/**
 * Adversário na Copa: pool ampliado (como no humano) + 23 convocados automáticos + 11 titulares e 12 reservas.
 * @param {string} selecaoId
 * @returns {{ titulares: object[], reservas: object[] }}
 */
function montarTimeAdversarioCopaElencoAmpliado(selecaoId) {
  const ampliado = gerarPoolCampanha(selecaoId);
  const nacionais = jogadoresNacionaisParaPoolCampanha(selecaoId);
  const pool = [...ampliado, ...nacionais];
  let conv = sugerirConvocacaoAutomatica23(pool);
  let mapSource = pool;
  if (!conv.ok) {
    conv = sugerirConvocacaoAutomatica23(ampliado);
    mapSource = ampliado;
  }
  if (!conv.ok) {
    throw new Error(`Copa: não foi possível montar convocados do adversário (${selecaoId}).`);
  }
  const porId = new Map(mapSource.map((j) => [j.id, j]));
  const vinteETres = [];
  for (const id of conv.ids) {
    const j = porId.get(id);
    if (!j) {
      throw new Error(`Copa: convocado inválido no adversário (${selecaoId}).`);
    }
    vinteETres.push({ ...j });
  }
  return escalaçãoInicialDeConvocados23(vinteETres);
}

function prepararElencoCopaParaSimulacao(cpuId) {
  if (!copaEstado) return;
  tipoModoJogo = "copa";
  timeJogador = montarTimeJogadorCopaHumano();
  timeCpu = montarTimeAdversarioCopaElencoAmpliado(cpuId);
  metaSelecaoJogador =
    SELECOES.find((x) => x.id === copaEstado.playerTeamId) ?? null;
  metaSelecaoCpu = SELECOES.find((x) => x.id === cpuId) ?? null;
  aplicarRestricoesCopaNoElencoHumano();
}

function simularProximoJogoCopaNoHub() {
  if (!copaEstado) return;
  placarPenaltisPosDecisao = null;
  if (copaEstado.faseCopa === "grupos" && copaEstado.idxAdversarioGrupo >= 3) {
    return;
  }
  /** @type {string | null} */
  let cpuId = null;
  if (copaEstado.faseCopa === "grupos") {
    cpuId = copaEstado.adversariosGrupo[copaEstado.idxAdversarioGrupo] ?? null;
  } else if (
    copaEstado.faseCopa === "r32" ||
    copaEstado.faseCopa === "oitavas" ||
    copaEstado.faseCopa === "quartas" ||
    copaEstado.faseCopa === "semi" ||
    copaEstado.faseCopa === "final"
  ) {
    const jogo = copaEstado.jogosEliminatorios[copaEstado.idxJogoEliminatorio];
    if (!jogo || jogo.winnerId) return;
    cpuId =
      jogo.homeId === copaEstado.playerTeamId ? jogo.awayId : jogo.homeId;
  }
  if (!cpuId) return;
  prepararElencoCopaParaSimulacao(cpuId);
  if (copaEstado.faseCopa === "grupos") {
    const fh = forcaSelecaoId(copaEstado.playerTeamId);
    const fa = forcaSelecaoId(cpuId);
    const { gh, ga } = simularPlacarCopaMundial(fh, fa, copaEstado.rng, COPA_BONUS_MANDANTE_GRUPO);
    golsJogador = gh;
    golsCpu = ga;
  } else {
    const jogo = copaEstado.jogosEliminatorios[copaEstado.idxJogoEliminatorio];
    if (!jogo) return;
    const fHomeCampo = forcaSelecaoId(jogo.homeId);
    const fAwayCampo = forcaSelecaoId(jogo.awayId);
    const r = simularResultadoEliminatorioCopaCpu(fHomeCampo, fAwayCampo, copaEstado.rng);
    const pid = copaEstado.playerTeamId;
    const humHome = jogo.homeId === pid;
    golsJogador = humHome ? r.gh : r.ga;
    golsCpu = humHome ? r.ga : r.gh;
    if (r.penGh != null && r.penGa != null) {
      placarPenaltisPosDecisao = humHome
        ? { jogador: r.penGh, cpu: r.penGa }
        : { jogador: r.penGa, cpu: r.penGh };
    }
  }
  processarFimDeJogoCopa({ irDiretoAoHub: true, simulacaoNoHub: true });
  atualizarBtnCentroRodada();
}

function voltarHubCampanhaDesdeCopa2030() {
  const terminal =
    copaEstado &&
    (copaEstado.faseCopa === "campeao" || copaEstado.faseCopa === "eliminado");
  if (!campanhaEstadoMemoria) campanhaEstadoMemoria = carregarCampanhaAtiva();
  if (campanhaEstadoMemoria && terminal) {
    const anoCivil =
      campanhaEstadoMemoria.anoCalendario ??
      ANO_BASE_CAMPANHA + (campanhaEstadoMemoria.temporada ?? 1) - 1;
    const evCopaSlot = campanhaEstadoMemoria.eventos?.find(
      (e) => e.tipo === "copa_mundial" && e.campanhaAno === anoCivil,
    );
    if (evCopaSlot) evCopaSlot.concluido = true;
    campanhaEstadoMemoria.copa2030Concluida = true;
    if (copaEstado?.campeaoId) {
      registrarCampeaoCopaMundialCampanha(
        campanhaEstadoMemoria,
        anoCivil,
        copaEstado.campeaoId,
      );
      if (copaEstado.campeaoId === campanhaEstadoMemoria.selecaoId) {
        campanhaEstadoMemoria.copaGalaxiaDesbloqueada = true;
      }
    }
    if (copaEstado?.origemCampanha && copaEstado) {
      aplicarRankingFifaAposCopaCampanhaNoEstado(campanhaEstadoMemoria, copaEstado);
    }
    const evs = campanhaEstadoMemoria.eventos;
    if (Array.isArray(evs) && evs.length) {
      const ord = [...evs];
      ordenarEventosCalendarioCampanhaNoAno(ord);
      const pend = ord.find((e) => !e.concluido);
      if (pend?.campanhaMes != null) campanhaEstadoMemoria.mesAtual = pend.campanhaMes;
    }
    salvarCampanhaAtiva(campanhaEstadoMemoria);
  }
  copaTransicaoHubPendente = null;
  copaEstado = null;
  tipoModoJogo = "campanha";
  idSelecaoCopaEscolhida = null;
  copaPartidaKnockout = false;
  resetFlagsProrrogacaoCopa();
  if (els.telaCopa) {
    els.telaCopa.setAttribute("hidden", "");
    els.telaCopa.style.display = "none";
  }
  if (els.jogoRoot) {
    els.jogoRoot.setAttribute("hidden", "");
    els.jogoRoot.style.display = "none";
  }
  if (els.telaInicio) {
    els.telaInicio.setAttribute("hidden", "");
    els.telaInicio.style.display = "none";
  }
  if (els.telaCampanha) {
    els.telaCampanha.removeAttribute("hidden");
    els.telaCampanha.style.removeProperty("display");
  }
  if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = true;
  esconderHudDisputaPenaltis();
  resetCopaUi();
  mostrarPassoCampanha("hub");
  pintarCampanhaHub();
}

function voltarMenuPrincipalDaCopa() {
  if (copaEstado?.origemCampanha) {
    voltarHubCampanhaDesdeCopa2030();
    return;
  }
  copaTransicaoHubPendente = null;
  copaEstado = null;
  tipoModoJogo = "amistoso";
  idSelecaoCopaEscolhida = null;
  copaPartidaKnockout = false;
  resetFlagsProrrogacaoCopa();
  if (els.telaCopa) {
    els.telaCopa.setAttribute("hidden", "");
    els.telaCopa.style.display = "none";
  }
  if (els.jogoRoot) {
    els.jogoRoot.setAttribute("hidden", "");
    els.jogoRoot.style.display = "none";
  }
  if (els.telaInicio) {
    els.telaInicio.removeAttribute("hidden");
    els.telaInicio.style.removeProperty("display");
  }
  if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = true;
  esconderHudDisputaPenaltis();
  resetCopaUi();
}

function mostrarPassoCopa(/** @type {"selecao"|"convocacao"|"grupos"} */ passo) {
  if (els.copaPassoSelecao) els.copaPassoSelecao.hidden = passo !== "selecao";
  if (els.copaPassoConvocacao) els.copaPassoConvocacao.hidden = passo !== "convocacao";
  if (els.copaPassoGrupos) els.copaPassoGrupos.hidden = passo !== "grupos";
}

function resetCopaUi() {
  idSelecaoCopaEscolhida = null;
  copaElencoPool = [];
  copaConvocadosPendentesCopa = new Set();
  copaSnapshotConvocadosPreSorteio = null;
  els.copaCardsJogador?.querySelectorAll(".card-selecao").forEach((b) => {
    b.classList.remove("card-selecao--ativa");
  });
  if (els.btnCopaIrConvocacao) {
    els.btnCopaIrConvocacao.disabled = true;
    els.btnCopaIrConvocacao.setAttribute("disabled", "");
  }
  if (els.btnCopaSortearGrupos) {
    els.btnCopaSortearGrupos.disabled = true;
    els.btnCopaSortearGrupos.setAttribute("disabled", "");
  }
  mostrarPassoCopa("selecao");
  if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = true;
  if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = true;
  if (els.copaHubMsg) {
    els.copaHubMsg.hidden = true;
    els.copaHubMsg.textContent = "";
  }
  ocultarBannersDestaqueCopa();
  copaHubBotoesJogoOcultar();
  if (els.btnCopaVerTabela) els.btnCopaVerTabela.hidden = true;
  if (els.btnCopaVerArtilheiros) els.btnCopaVerArtilheiros.hidden = true;
  esconderSecaoArtilheirosCopaNoHub();
  if (els.btnCopaVoltarInicioHub) {
    els.btnCopaVoltarInicioHub.hidden = true;
    els.btnCopaVoltarInicioHub.textContent = "Voltar ao menu";
  }
  if (els.copaResultadosRodadaWrap) {
    els.copaResultadosRodadaWrap.hidden = true;
    els.copaResultadosRodadaLista?.replaceChildren();
  }
  ocultarChaveamentoCopa();
  if (els.copaSalvarFeedback) els.copaSalvarFeedback.hidden = true;
  if (els.copaSalvarNome) els.copaSalvarNome.value = "";
  if (els.copaHubSavesLista) els.copaHubSavesLista.replaceChildren();
  if (els.copaSalvarSobrescrever) {
    els.copaSalvarSobrescrever.replaceChildren();
    const o0 = document.createElement("option");
    o0.value = "";
    o0.textContent = "Salvar como novo";
    els.copaSalvarSobrescrever.appendChild(o0);
  }
}

function svgFallbackBandeira(codigo) {
  const txt = String(codigo || "???").toUpperCase().slice(0, 3);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 32"><rect width="48" height="32" rx="4" fill="#1b2c3b"/><rect x="1" y="1" width="46" height="30" rx="3" fill="none" stroke="#27b376" stroke-opacity="0.55" stroke-width="1.5"/><text x="24" y="21" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#e8f3ee">${txt}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** @param {HTMLImageElement} img @param {string} codigo */
function aplicarFallbackBandeira(img, codigo) {
  img.addEventListener(
    "error",
    () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      img.src = svgFallbackBandeira(codigo);
    },
    { once: true },
  );
}

/** @param {string} s */
function normalizarBuscaTexto(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Insere barra de busca + filtro por confederação acima de uma grade `.selecoes-cards`.
 * @param {HTMLElement | null} wrap
 */
function anexarFiltroSelecoes(wrap) {
  if (!wrap || !wrap.parentElement) return;
  const barId = `${wrap.id}-filtro-bar`;
  const existing = document.getElementById(barId);
  if (existing) {
    const inp = existing.querySelector("input");
    if (inp instanceof HTMLInputElement) inp.value = "";
    existing.querySelectorAll(".selecoes-confed-pill").forEach((p, idx) => {
      p.classList.toggle("selecoes-confed-pill--ativa", idx === 0);
    });
    return;
  }

  const bar = document.createElement("div");
  bar.id = barId;
  bar.className = "selecoes-filtro-bar";

  const inp = document.createElement("input");
  inp.type = "search";
  inp.className = "selecoes-busca-input";
  inp.placeholder = "Buscar seleção…";
  inp.setAttribute("aria-label", "Buscar seleção por nome ou sigla");
  inp.autocomplete = "off";

  const pills = document.createElement("div");
  pills.className = "selecoes-confed-pills";
  pills.setAttribute("role", "group");
  pills.setAttribute("aria-label", "Filtrar por confederação");

  let confedAtiva = "TODAS";
  const confeds = ["TODAS", "CONMEBOL", "UEFA", "CONCACAF", "CAF", "AFC", "OFC"];

  function aplicarFiltro() {
    const q = normalizarBuscaTexto(inp.value);
    wrap.querySelectorAll(".card-selecao").forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      const conf = el.dataset.confed || "";
      const busca = el.dataset.busca || "";
      const okConf = confedAtiva === "TODAS" || conf === confedAtiva;
      const okTexto = !q || busca.includes(q);
      el.hidden = !(okConf && okTexto);
    });
  }

  for (const ck of confeds) {
    const p = document.createElement("button");
    p.type = "button";
    p.className = "selecoes-confed-pill" + (ck === "TODAS" ? " selecoes-confed-pill--ativa" : "");
    p.textContent = ck === "TODAS" ? "Todas" : ck;
    p.addEventListener("click", () => {
      confedAtiva = ck;
      pills.querySelectorAll(".selecoes-confed-pill").forEach((b) => {
        b.classList.toggle("selecoes-confed-pill--ativa", b === p);
      });
      aplicarFiltro();
    });
    pills.appendChild(p);
  }

  inp.addEventListener("input", aplicarFiltro);
  bar.append(inp, pills);
  wrap.parentElement.insertBefore(bar, wrap);
}

function montarCardsCopaSelecao() {
  if (!els.copaCardsJogador) return;
  els.copaCardsJogador.replaceChildren();
  for (const s of SELECOES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card-selecao";
    btn.dataset.selecaoId = s.id;
    btn.dataset.confed = dadosTorneioContinental(s.id).key;
    btn.dataset.busca = normalizarBuscaTexto(`${s.nome} ${s.id} ${s.iso}`);
    const img = document.createElement("img");
    img.src = urlBandeira(s.iso, 160);
    img.alt = `Bandeira de ${s.nome}`;
    img.width = 88;
    img.height = 66;
    img.loading = "lazy";
    aplicarFallbackBandeira(img, s.id);
    const span = document.createElement("span");
    span.className = "card-selecao-nome";
    span.textContent = s.nome;
    btn.append(img, span);
    btn.addEventListener("click", () => {
      idSelecaoCopaEscolhida = s.id;
      els.copaCardsJogador?.querySelectorAll(".card-selecao").forEach((b) => {
        b.classList.toggle("card-selecao--ativa", b.dataset.selecaoId === s.id);
      });
      if (els.btnCopaIrConvocacao) {
        els.btnCopaIrConvocacao.disabled = false;
        els.btnCopaIrConvocacao.removeAttribute("disabled");
      }
    });
    els.copaCardsJogador.appendChild(btn);
  }
  anexarFiltroSelecoes(els.copaCardsJogador);
}

function confirmarConvocacaoCopaEIniciarSorteio() {
  if (!idSelecaoCopaEscolhida) return;
  const map = new Map(copaElencoPool.map((x) => [x.id, x]));
  const ids = [...copaConvocadosPendentesCopa];
  const v = validarConvocacao23(ids, map);
  if (!v.ok) {
    alert(v.msg);
    return;
  }
  const snap = ids.map((id) => {
    const j = map.get(id);
    return j ? { ...j } : null;
  }).filter(Boolean);
  if (snap.length !== 23) {
    alert("Convocação inválida.");
    return;
  }
  copaSnapshotConvocadosPreSorteio = /** @type {typeof copaSnapshotConvocadosPreSorteio} */ (snap);
  iniciarCopaComSorteio();
}

function iniciarCopaComSorteio() {
  if (!idSelecaoCopaEscolhida) return;
  if (!copaSnapshotConvocadosPreSorteio || copaSnapshotConvocadosPreSorteio.length !== 23) {
    alert("Confirme a convocação de 23 jogadores antes de sortear os grupos.");
    return;
  }
  const convList = copaSnapshotConvocadosPreSorteio.map((j) => ({ ...j }));
  copaSnapshotConvocadosPreSorteio = null;
  const seed = Date.now() % 2147483647;
  const rng = criarRng(seed);
  const ids48 = sortear48IdsCopa(SELECOES, idSelecaoCopaEscolhida, rng, {
    vagasPorConfederacao: VAGAS_COPA_POR_CONFEDERACAO,
    confederacaoDeId: confederacaoId,
  });
  copaEstado = montarEstadoCopaCom48Ids(ids48, idSelecaoCopaEscolhida, seed, { rng });
  copaEstado.convocadosHumanoLista = convList;
  const grupoPlayer = copaEstado.grupoPlayer;
  mostrarPassoCopa("grupos");
  if (els.copaGruposIntro) {
    const sn = SELECOES.find((x) => x.id === idSelecaoCopaEscolhida)?.nome ?? "";
    els.copaGruposIntro.textContent = `Você comanda ${sn}, no grupo ${grupoPlayer}. Há 12 grupos (A–L) com 4 seleções; classificam os 2 primeiros de cada grupo e os 8 melhores terceiros.`;
  }
  if (els.copaGruposGrid) {
    preencherGradeGruposCopa(copaEstado.grupos);
    els.copaGruposGrid.hidden = false;
  }
  if (els.copaGruposIntro) els.copaGruposIntro.hidden = false;
  if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = false;
  if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = false;
  ocultarBannersDestaqueCopa();
  pintarTabelaGrupoCopa();
  pintarResultadosRodadaCopa();
  if (els.copaHubMsg) {
    els.copaHubMsg.hidden = false;
    els.copaHubMsg.textContent =
      "Nenhuma partida da 1.ª rodada foi jogada ainda nos outros grupos. Dispute o seu 1.º jogo; em seguida os demais jogos da rodada serão simulados e listados em “Resultados da rodada”.";
  }
  copaHubBotoesJogoMostrar("1.º jogo do grupo");
  if (els.btnCopaVerTabela) els.btnCopaVerTabela.hidden = false;
  mostrarSecaoArtilheirosCopaNoHub();
  if (els.btnCopaVoltarInicioHub) els.btnCopaVoltarInicioHub.hidden = false;
  ocultarChaveamentoCopa();
  pintarListaSavesCopaHub();
  if (els.btnCopaVoltarInicioHub) els.btnCopaVoltarInicioHub.textContent = "Voltar ao menu";
}

function iniciarCopa2030DaCampanha() {
  if (!campanhaEstadoMemoria) campanhaEstadoMemoria = carregarCampanhaAtiva();
  if (!campanhaEstadoMemoria) return;
  const idsCamp = campanhaEstadoMemoria.classificadosCopa2030;
  if (!Array.isArray(idsCamp) || (idsCamp.length !== 48 && idsCamp.length !== 32)) return;
  const anoCopa =
    campanhaEstadoMemoria.copaClassificadosAno ?? ANO_COPA_MUNDO_CAMPANHA;
  const seed = (campanhaEstadoMemoria.seedCampanha ^ 0xf1f42630 ^ anoCopa * 0x51ed) >>> 0;
  const ids48 =
    idsCamp.length === 48
      ? idsCamp
      : completarIdsCopaAte48([...idsCamp], SELECOES, criarRng((seed ^ 0x48324832) >>> 0));
  copaEstado = montarEstadoCopaCom48Ids(ids48, campanhaEstadoMemoria.selecaoId, seed, {
    campanhaSelecaoId: campanhaEstadoMemoria.selecaoId,
  });
  copaEstado.origemCampanha = true;
  idSelecaoCopaEscolhida = campanhaEstadoMemoria.selecaoId;
  tipoModoJogo = "copa";
  if (els.telaCampanha) {
    els.telaCampanha.setAttribute("hidden", "");
    els.telaCampanha.style.display = "none";
  }
  if (els.telaInicio) {
    els.telaInicio.setAttribute("hidden", "");
    els.telaInicio.style.display = "none";
  }
  if (els.telaCopa) {
    els.telaCopa.removeAttribute("hidden");
    els.telaCopa.style.removeProperty("display");
  }
  mostrarPassoCopa("grupos");
  if (copaEstado.copaEspectadorCampanha) {
    completarCopaCampanhaModoEspectador();
    if (els.copaGruposGrid) {
      preencherGradeGruposCopa(copaEstado.grupos);
      els.copaGruposGrid.hidden = false;
    }
    if (els.copaGruposIntro) {
      const sn =
        SELECOES.find((x) => x.id === campanhaEstadoMemoria.selecaoId)?.nome ?? "";
      els.copaGruposIntro.textContent = `Copa ${anoCopa} (campanha): ${sn} não se classificou. A competição foi simulada na íntegra — confira tabelas, chave e artilheiros.`;
      els.copaGruposIntro.hidden = false;
    }
    if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = true;
    if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = true;
    ocultarBannersDestaqueCopa();
    pintarTabelaGrupoCopa();
    pintarResultadosRodadaCopa();
    mostrarTelaCopaCampeao();
    return;
  }
  if (els.copaGruposIntro) {
    const sn =
      SELECOES.find((x) => x.id === campanhaEstadoMemoria.selecaoId)?.nome ?? "";
    els.copaGruposIntro.textContent = `Copa ${anoCopa} (campanha): você comanda ${sn}, no grupo ${copaEstado.grupoPlayer}.`;
  }
  if (els.copaGruposGrid) {
    preencherGradeGruposCopa(copaEstado.grupos);
    els.copaGruposGrid.hidden = false;
  }
  if (els.copaGruposIntro) els.copaGruposIntro.hidden = false;
  if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = false;
  if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = false;
  ocultarBannersDestaqueCopa();
  pintarTabelaGrupoCopa();
  pintarResultadosRodadaCopa();
  if (els.copaHubMsg) {
    els.copaHubMsg.hidden = false;
    els.copaHubMsg.textContent =
      "Classificados definidos pelas eliminatórias da campanha. Dispute o 1.º jogo; os outros jogos da rodada serão simulados em seguida.";
  }
  copaHubBotoesJogoMostrar("1.º jogo do grupo");
  if (els.btnCopaVerTabela) els.btnCopaVerTabela.hidden = false;
  mostrarSecaoArtilheirosCopaNoHub();
  if (els.btnCopaVoltarInicioHub) {
    els.btnCopaVoltarInicioHub.hidden = false;
    els.btnCopaVoltarInicioHub.textContent = "Voltar à campanha";
  }
  ocultarChaveamentoCopa();
  pintarListaSavesCopaHub();
}

function entrarNoJogoCopaVersus(cpuId) {
  if (!copaEstado) return;
  try {
    tipoModoJogo = "copa";
    timeJogador = montarTimeJogadorCopaHumano();
    timeCpu = montarTimeAdversarioCopaElencoAmpliado(cpuId);
    metaSelecaoJogador =
      SELECOES.find((x) => x.id === copaEstado.playerTeamId) ?? null;
    metaSelecaoCpu = SELECOES.find((x) => x.id === cpuId) ?? null;
    copaPartidaKnockout = copaEstado.faseCopa !== "grupos";
    aplicarRestricoesCopaNoElencoHumano();
    snapshotElencoLimpo();
    aplicarCabecalhosPainelSelecoes();
    if (els.telaCopa) {
      els.telaCopa.setAttribute("hidden", "");
      els.telaCopa.style.display = "none";
    }
    if (els.jogoRoot) {
      els.jogoRoot.removeAttribute("hidden");
      els.jogoRoot.style.removeProperty("display");
    }
    golsJogador = 0;
    golsCpu = 0;
    placarPenaltisPosDecisao = null;
    golsPorJogadorNaPartida.clear();
    partidaAtiva = false;
    jogoPausado = false;
    fluxoForaDePartida = "pre_jogo";
    resetFlagsProrrogacaoCopa();
    precisaResolverLesaoHumano = false;
    aguardandoPausaPorExpulsaoHumana = false;
    substituicoesUsadas = 0;
    substituicoesCpuUsadas = 0;
    segundoTempoAutorizado = false;
    aguardandoSegundoTempo = false;
    resolveSegundoTempo = null;
    esconderUiIntervalo();
    estadoGlobal = { minuto: 0, posseJogador: true, proximaZona: null };
    renderEscalacoes(null);
    atualizarPlacar();
    atualizarSubsHud();
    if (els.relogio) els.relogio.textContent = "0′";
    if (els.etapaTempo) els.etapaTempo.textContent = "—";
    if (els.log) els.log.innerHTML = "";
    setZonaVisual(null);
    atualizarBtnCentroRodada();
    sincronizarUiPausa();
  } catch (err) {
    console.error(err);
    alert("Erro ao iniciar partida da Copa.");
  }
}

function esconderHudDisputaPenaltis() {
  if (els.copaPenaltisHud) els.copaPenaltisHud.hidden = true;
  if (els.copaPenaltisHudQte) els.copaPenaltisHudQte.hidden = true;
}

/**
 * @returns {Promise<boolean>} true se o jogador humano vence a disputa
 */
function executarDisputaPenaltis() {
  return new Promise((resolve, reject) => {
    if (!els.copaPenaltisOverlay || !copaEstado) {
      placarPenaltisPosDecisao = null;
      esconderHudDisputaPenaltis();
      reject(new Error("UI pênaltis"));
      return;
    }
    const goleiroCpu = sortearGoleiro(timeCpu.titulares);
    const goleiroHum = sortearGoleiro(timeJogador.titulares);
    if (!goleiroCpu || !goleiroHum) {
      placarPenaltisPosDecisao = null;
      esconderHudDisputaPenaltis();
      reject(new Error("Goleiros"));
      return;
    }

    const candidatosHum = timeJogador.titulares.filter(
      (j) => j.posicao !== POSITIONS.GOLEIRO && !j.expulso,
    );
    const candidatosCpu = timeCpu.titulares.filter(
      (j) => j.posicao !== POSITIONS.GOLEIRO && !j.expulso,
    );

    /** @type {string[]} */
    let ordemHum = [];
    const ordemCpuArr = embaralhar([...candidatosCpu], copaEstado.rng).slice(
      0,
      Math.min(5, candidatosCpu.length),
    );
    if (ordemCpuArr.length < 5 || candidatosHum.length < 5) {
      placarPenaltisPosDecisao = null;
      esconderHudDisputaPenaltis();
      reject(new Error("Elenco insuficiente para pênaltis"));
      return;
    }

    disputaPenaltisInterrompidaPorMenu = false;
    const abortarDisputaPorMenu = () => {
      disputaPenaltisInterrompidaPorMenu = true;
      if (resolverPopupPenaltisPendente) {
        const r = resolverPopupPenaltisPendente;
        resolverPopupPenaltisPendente = null;
        r();
      }
      if (liberarEsperaQtePenaltis) {
        const lib = liberarEsperaQtePenaltis;
        liberarEsperaQtePenaltis = null;
        lib();
      }
      if (resolverEscolhaCobradorPenaltis) {
        const r = resolverEscolhaCobradorPenaltis;
        resolverEscolhaCobradorPenaltis = null;
        r(null);
      }
      cancelarDisputaPenaltisAtual = null;
      if (els.copaPenaltisConfirmar) els.copaPenaltisConfirmar.onclick = null;
      esconderHudDisputaPenaltis();
      if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = true;
      if (els.penaltisResultadoOverlay) els.penaltisResultadoOverlay.hidden = true;
      pararQte();
      if (cancelarInputQte) cancelarInputQte();
      if (els.dueloOverlay) {
        els.dueloOverlay.hidden = true;
        mostrarFaseModal("reset");
      }
      reject(new Error("ABANDONO_MENU"));
    };
    cancelarDisputaPenaltisAtual = abortarDisputaPorMenu;

    placarPenaltisPosDecisao = null;
    els.copaPenaltisOverlay.hidden = false;
    els.copaPenaltisTitulo.textContent = "Disputa de pênaltis";
    els.copaPenaltisTexto.textContent =
      "Escolha os 5 cobradores na ordem (só jogadores em campo). Na cobrança: uma letra para marcar. Na defesa: três letras seguidas para defender.";
    els.copaPenaltisEscolha.hidden = false;
    els.copaPenaltisPlacar.hidden = true;
    els.copaPenaltisLista.replaceChildren();
    els.copaPenaltisOrdem.textContent = "";
    els.copaPenaltisConfirmar.disabled = true;

    for (const j of candidatosHum) {
      const li = document.createElement("li");
      const bt = document.createElement("button");
      bt.type = "button";
      bt.textContent = `${j.nome} (${sigla(j.posicao)})`;
      bt.addEventListener("click", () => {
        if (ordemHum.length >= 5) return;
        if (ordemHum.includes(j.id)) return;
        ordemHum.push(j.id);
        bt.disabled = true;
        bt.classList.add("ja-escolhido");
        els.copaPenaltisOrdem.textContent = `Ordem: ${ordemHum.length}/5`;
        if (ordemHum.length === 5) {
          els.copaPenaltisConfirmar.disabled = false;
          els.copaPenaltisConfirmar.removeAttribute("disabled");
        }
      });
      li.appendChild(bt);
      els.copaPenaltisLista.appendChild(li);
    }

    const jogadorPorId = (id) =>
      [...timeJogador.titulares, ...timeJogador.reservas].find((x) => x.id === id);

    function escolherUmJogador(restantes) {
      return new Promise((resSel) => {
        resolverEscolhaCobradorPenaltis = (v) => {
          resolverEscolhaCobradorPenaltis = null;
          resSel(v);
        };
        esconderHudDisputaPenaltis();
        if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = false;
        els.copaPenaltisLista.replaceChildren();
        if (!restantes.length) {
          resolverEscolhaCobradorPenaltis = null;
          if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = true;
          resSel(null);
          return;
        }
        for (const j of restantes) {
          const li = document.createElement("li");
          const bt = document.createElement("button");
          bt.type = "button";
          bt.textContent = `${j.nome} (${sigla(j.posicao)})`;
          bt.addEventListener("click", () => {
            els.copaPenaltisEscolha.hidden = true;
            if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = true;
            if (resolverEscolhaCobradorPenaltis) {
              const r = resolverEscolhaCobradorPenaltis;
              resolverEscolhaCobradorPenaltis = null;
              r(j);
            }
          });
          li.appendChild(bt);
          els.copaPenaltisLista.appendChild(li);
        }
      });
    }

    els.copaPenaltisConfirmar.onclick = async () => {
      els.copaPenaltisConfirmar.onclick = null;
      els.copaPenaltisEscolha.hidden = true;
      if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = true;
      let h = 0;
      let c = 0;
      let rondaMorteSubita = 0;
      const usadosHum = new Set(ordemHum);
      const usadosCpu = new Set(ordemCpuArr.map((x) => x.id));

      const nomePenHum = () =>
        (metaSelecaoJogador && String(metaSelecaoJogador.nome || "").trim()) ||
        "Sua seleção";
      const nomePenCpu = () =>
        (metaSelecaoCpu && String(metaSelecaoCpu.nome || "").trim()) || "Adversário";

      const textoPlacarParcialPen = () =>
        `Pênaltis parciais: ${nomePenHum()} ${h} × ${c} ${nomePenCpu()}`;
      const textoPlacarModalPen = () =>
        `Pênaltis: ${nomePenHum()} ${h} × ${c} ${nomePenCpu()}`;

      const hudPenaltisModoQte = (emQte) => {
        if (els.copaPenaltisHud) els.copaPenaltisHud.hidden = emQte;
        if (els.copaPenaltisHudQte) els.copaPenaltisHudQte.hidden = !emQte;
      };

      const pintarHudPlacarPen = () => {
        const t = textoPlacarParcialPen();
        if (els.copaPenaltisHudPlacar) els.copaPenaltisHudPlacar.textContent = t;
        if (els.copaPenaltisHudQtePlacar) els.copaPenaltisHudQtePlacar.textContent = t;
        if (els.copaPenaltisHud) els.copaPenaltisHud.hidden = false;
      };

      const pintarHudAcaoPen = (txt) => {
        if (els.copaPenaltisHudAcao) els.copaPenaltisHudAcao.textContent = txt;
        if (els.copaPenaltisHudQteAcao) els.copaPenaltisHudQteAcao.textContent = txt;
      };

      const qteChuteHumano = (atacante, textoAcao) =>
        new Promise((res) => {
          liberarEsperaQtePenaltis = () => {
            liberarEsperaQtePenaltis = null;
            pararQte();
            if (cancelarInputQte) cancelarInputQte();
            els.dueloOverlay.hidden = true;
            mostrarFaseModal("reset");
            hudPenaltisModoQte(false);
            res(false);
          };
          pintarHudPlacarPen();
          pintarHudAcaoPen(textoAcao);
          const { ratio } = metricasDuelo(atacante, goleiroCpu, true);
          const p = parametrosLetraDificuldade(ratio);
          els.dueloOverlay.hidden = false;
          mostrarFaseModal("qte");
          hudPenaltisModoQte(true);
          iniciarQteLetra(p, (o) => {
            liberarEsperaQtePenaltis = null;
            els.dueloOverlay.hidden = true;
            mostrarFaseModal("reset");
            hudPenaltisModoQte(false);
            res(o.acertou);
          });
        });

      const qteDefesaHumano = (atacanteCpu, textoAcao) =>
        new Promise((res) => {
          liberarEsperaQtePenaltis = () => {
            liberarEsperaQtePenaltis = null;
            pararQte();
            if (cancelarInputQte) cancelarInputQte();
            els.dueloOverlay.hidden = true;
            mostrarFaseModal("reset");
            hudPenaltisModoQte(false);
            res(false);
          };
          pintarHudPlacarPen();
          pintarHudAcaoPen(textoAcao);
          const { ratio } = metricasDuelo(goleiroHum, atacanteCpu, false);
          const seq = Array.from({ length: 3 }, () => parametrosLetraDificuldade(ratio));
          els.dueloOverlay.hidden = false;
          mostrarFaseModal("qte");
          hudPenaltisModoQte(true);
          iniciarQteLetraSequencia(seq, (o) => {
            liberarEsperaQtePenaltis = null;
            els.dueloOverlay.hidden = true;
            mostrarFaseModal("reset");
            hudPenaltisModoQte(false);
            res(o.acertou);
          });
        });

      const atualizarPlacarPen = () => {
        els.copaPenaltisPlacar.hidden = false;
        els.copaPenaltisPlacar.textContent = textoPlacarModalPen();
        pintarHudPlacarPen();
      };

      const subLinhaPlacarPen = () =>
        `Parcial: ${nomePenHum()} ${h} × ${c} ${nomePenCpu()}.`;

      const popupResultadoPenalti = (titulo, sub, tom) =>
        new Promise((resolve) => {
          if (!els.penaltisResultadoOverlay || !els.btnPenaltisResultadoOk) {
            resolve();
            return;
          }
          if (els.penaltisResultadoTitulo) els.penaltisResultadoTitulo.textContent = titulo;
          if (els.penaltisResultadoSub) els.penaltisResultadoSub.textContent = sub;
          const cartaoEl = els.penaltisResultadoCartao;
          if (cartaoEl) {
            cartaoEl.classList.remove("penaltis-res-tom-gol", "penaltis-res-tom-nao");
            cartaoEl.classList.add(tom === "gol" ? "penaltis-res-tom-gol" : "penaltis-res-tom-nao");
          }
          els.penaltisResultadoOverlay.hidden = false;
          sincronizarUiPausa();
          const fechar = () => {
            els.btnPenaltisResultadoOk.removeEventListener("click", fechar);
            els.penaltisResultadoOverlay.hidden = true;
            sincronizarUiPausa();
            resolverPopupPenaltisPendente = null;
            resolve();
          };
          resolverPopupPenaltisPendente = fechar;
          els.btnPenaltisResultadoOk.addEventListener("click", fechar);
        });

      const registrarFimDisputaPenaltis = () => {
        cancelarDisputaPenaltisAtual = null;
        disputaPenaltisInterrompidaPorMenu = false;
        liberarEsperaQtePenaltis = null;
        resolverPopupPenaltisPendente = null;
        resolverEscolhaCobradorPenaltis = null;
        esconderHudDisputaPenaltis();
        placarPenaltisPosDecisao = { jogador: h, cpu: c };
        resolve(h > c);
      };

      try {
        pintarHudPlacarPen();
        pintarHudAcaoPen(
          "Cada rodada: você cobra o pênalti (1 letra) e em seguida defende a cobrança do adversário (3 letras). O placar parcial atualiza após cada lance (no topo entre os lances; durante o lance, logo acima da letra).",
        );

        for (let i = 0; i < 5; i++) {
          if (disputaPenaltisInterrompidaPorMenu) return;
          const atHum = jogadorPorId(ordemHum[i]);
          const atCpu = ordemCpuArr[i];
          const r = `Rodada ${i + 1} de 5`;
          const nomeH = atHum?.nome ?? "—";
          const nomeC = atCpu?.nome ?? "—";
          const converteuHum = await qteChuteHumano(
            atHum,
            `${r} — sua cobrança. ${nomeH} bate o pênalti: acerte 1 letra (A–Z) para converter.`,
          );
          if (disputaPenaltisInterrompidaPorMenu) return;
          if (converteuHum) h++;
          atualizarPlacarPen();
          await popupResultadoPenalti(
            converteuHum ? "Gol!" : "Não foi gol",
            converteuHum
              ? `${nomeH} converteu. ${subLinhaPlacarPen()}`
              : `${nomeH} errou a cobrança. ${subLinhaPlacarPen()}`,
            converteuHum ? "gol" : "nao",
          );
          if (disputaPenaltisInterrompidaPorMenu) return;
          const defendeu = await qteDefesaHumano(
            atCpu,
            `${r} — sua defesa. O adversário cobra (${nomeC}): acerte 3 letras seguidas para evitar o gol.`,
          );
          if (disputaPenaltisInterrompidaPorMenu) return;
          if (!defendeu) c++;
          atualizarPlacarPen();
          await popupResultadoPenalti(
            defendeu ? "Defendeu!" : "Gol do adversário",
            defendeu
              ? `Você impediu o gol de ${nomeC}. ${subLinhaPlacarPen()}`
              : `${nomeC} converteu. ${subLinhaPlacarPen()}`,
            defendeu ? "gol" : "nao",
          );
          if (disputaPenaltisInterrompidaPorMenu) return;
          const faltaHum = 5 - 1 - i;
          const faltaCpu = 5 - 1 - i;
          if (h > c + faltaCpu || c > h + faltaHum) {
            registrarFimDisputaPenaltis();
            return;
          }
        }

        if (h !== c) {
          registrarFimDisputaPenaltis();
          return;
        }

        while (true) {
          if (disputaPenaltisInterrompidaPorMenu) return;
          rondaMorteSubita++;
          els.copaPenaltisTexto.textContent =
            "Empate nas 5 cobranças. Escolha o próximo cobrador; o adversário também cobra uma.";
          els.copaPenaltisEscolha.hidden = false;
          const restH = candidatosHum.filter((j) => !usadosHum.has(j.id));
          const esc = await escolherUmJogador(restH);
          if (disputaPenaltisInterrompidaPorMenu) return;
          if (!esc) {
            registrarFimDisputaPenaltis();
            return;
          }
          usadosHum.add(esc.id);
          const cpuExtra = candidatosCpu.find((x) => !usadosCpu.has(x.id));
          if (!cpuExtra) {
            registrarFimDisputaPenaltis();
            return;
          }
          usadosCpu.add(cpuExtra.id);
          const rm = `Morte súbita — ${rondaMorteSubita}.ª rodada`;
          const ne = esc.nome ?? "—";
          const nce = cpuExtra.nome ?? "—";
          const convHumMs = await qteChuteHumano(
            esc,
            `${rm} — sua cobrança. ${ne} bate o pênalti: 1 letra para converter.`,
          );
          if (disputaPenaltisInterrompidaPorMenu) return;
          if (convHumMs) h++;
          atualizarPlacarPen();
          await popupResultadoPenalti(
            convHumMs ? "Gol!" : "Não foi gol",
            convHumMs
              ? `${ne} converteu. ${subLinhaPlacarPen()}`
              : `${ne} errou a cobrança. ${subLinhaPlacarPen()}`,
            convHumMs ? "gol" : "nao",
          );
          if (disputaPenaltisInterrompidaPorMenu) return;
          const defMs = await qteDefesaHumano(
            cpuExtra,
            `${rm} — sua defesa. O adversário cobra (${nce}): 3 letras seguidas para defender.`,
          );
          if (disputaPenaltisInterrompidaPorMenu) return;
          if (!defMs) c++;
          atualizarPlacarPen();
          await popupResultadoPenalti(
            defMs ? "Defendeu!" : "Gol do adversário",
            defMs
              ? `Você impediu o gol de ${nce}. ${subLinhaPlacarPen()}`
              : `${nce} converteu. ${subLinhaPlacarPen()}`,
            defMs ? "gol" : "nao",
          );
          if (disputaPenaltisInterrompidaPorMenu) return;
          if (h !== c) {
            registrarFimDisputaPenaltis();
            return;
          }
        }
      } catch (e) {
        esconderHudDisputaPenaltis();
        if (els.penaltisResultadoOverlay) els.penaltisResultadoOverlay.hidden = true;
        sincronizarUiPausa();
        placarPenaltisPosDecisao = null;
        reject(e);
      }
    };
  });
}

function esconderTodasTelasMenu() {
  const tc = document.getElementById("tela-carreiras");
  if (tc) {
    tc.setAttribute("hidden", "");
    tc.style.display = "none";
  }
  const tw = document.getElementById("tela-plot-twist");
  if (tw) {
    tw.setAttribute("hidden", "");
    tw.style.display = "none";
  }
  const tg = document.getElementById("tela-copa-galaxia");
  if (tg) {
    tg.setAttribute("hidden", "");
    tg.style.display = "none";
  }
  if (els.telaInicio) {
    els.telaInicio.setAttribute("hidden", "");
    els.telaInicio.style.display = "none";
  }
  if (els.telaAmistoso) {
    els.telaAmistoso.setAttribute("hidden", "");
    els.telaAmistoso.style.display = "none";
  }
  if (els.telaCopa) {
    els.telaCopa.setAttribute("hidden", "");
    els.telaCopa.style.display = "none";
  }
  if (els.telaCarregarCopa) {
    els.telaCarregarCopa.setAttribute("hidden", "");
    els.telaCarregarCopa.style.display = "none";
  }
  if (els.telaCampanha) {
    els.telaCampanha.setAttribute("hidden", "");
    els.telaCampanha.style.display = "none";
  }
  if (els.telaConfiguracoes) {
    els.telaConfiguracoes.setAttribute("hidden", "");
    els.telaConfiguracoes.style.display = "none";
  }
}

function mostrarPassoCampanha(
  /** @type {"inicio"|"selecao"|"convocacao"|"hub"} */ passo,
) {
  if (els.campanhaPassoInicio) els.campanhaPassoInicio.hidden = passo !== "inicio";
  if (els.campanhaPassoSelecao) els.campanhaPassoSelecao.hidden = passo !== "selecao";
  if (els.campanhaPassoConvocacao) els.campanhaPassoConvocacao.hidden = passo !== "convocacao";
  if (els.campanhaPassoHub) els.campanhaPassoHub.hidden = passo !== "hub";
  if (passo === "hub") definirVistaHubCampanha("inicio");
}

function sincronizarPoolCampanhaComElencoPosPartida(
  /** @type {import('./campaign-storage.js').CampanhaEstadoPersistido} */ estado,
) {
  const map = new Map(estado.jogadores.map((j) => [j.id, j]));
  for (const j of [...timeJogador.titulares, ...timeJogador.reservas]) {
    const alvo = map.get(j.id);
    if (alvo) {
      alvo.ataque = j.ataque;
      alvo.defesa = j.defesa;
    }
  }
}

function finalizarCampanhaAposPartida() {
  if (!campanhaEstadoMemoria) campanhaEstadoMemoria = carregarCampanhaAtiva();
  if (!campanhaEstadoMemoria) return;
  const idsBonusAttrMaiorInicio = coletarIdsBonusAttrCampanhaHumano();
  sincronizarPoolCampanhaComElencoPosPartida(campanhaEstadoMemoria);
  if (campanhaDisciplinaCompeticaoAtiva()) {
    aplicarEfeitosPosJogoCampanhaCompeticaoLesaoDisciplina();
  }
  aplicarEfeitoPosPartidaCampanha(
    campanhaEstadoMemoria.jogadores,
    new Set(campanhaEstadoMemoria.convocadosIds),
    (campanhaEstadoMemoria.seedCampanha ^ Date.now()) >>> 0,
    {
      minutosPorJogadorId: new Map(minutosCampanhaPartidaPorId),
      idsBonusAttrMaiorInicio: idsBonusAttrMaiorInicio,
    },
  );
  resetMinutosCampanhaPartida();
  const ev = campanhaEstadoMemoria.eventos.find((e) => e.id === campanhaEventoAtualId);
  if (
    ev &&
    (ev.tipo === "torneio_continental" || ev.tipo === "eliminatorias_copa") &&
    ((ev.tipo === "torneio_continental" && campanhaEstadoMemoria.torneioContinental) ||
      (ev.tipo === "eliminatorias_copa" && campanhaEstadoMemoria.eliminatoriasCopa))
  ) {
    const rngTor = criarRng((campanhaEstadoMemoria.seedCampanha ^ 0xca7e11) >>> 0);
    aplicarResultadoPartidaTorneioCampanha(
      campanhaEstadoMemoria,
      ev,
      golsJogador,
      golsCpu,
      rngTor,
    );
  }
  if (ev) {
    ev.placarVoce = golsJogador;
    ev.placarAdv = golsCpu;
    ev.concluido = true;
    if (ev.tipo === "eliminatorias_copa" && Array.isArray(campanhaEstadoMemoria.wcqAgendaHumano)) {
      const tpl = campanhaEstadoMemoria.wcqAgendaHumano.find((x) => x.id === ev.id);
      if (tpl) {
        tpl.placarVoce = golsJogador;
        tpl.placarAdv = golsCpu;
      }
    }
    if (
      ev.adversarioId &&
      ev.tipo === "amistoso"
    ) {
      aplicarRankingFifaAposEventoCalendarioCampanha(
        campanhaEstadoMemoria,
        ev,
        campanhaEstadoMemoria.selecaoId,
        golsJogador,
        golsCpu,
      );
    }
    if (ev.adversarioId) {
      const tabRk = campanhaEstadoMemoria.campanhaFifaRanking ?? {};
      const ptsH = tabRk[campanhaEstadoMemoria.selecaoId] ?? 1400;
      const ptsA = tabRk[ev.adversarioId] ?? 1400;
      const { novaConfianca } = atualizarConfiancaDiretoria(
        campanhaEstadoMemoria.confiancaDiretoria ?? 75,
        ptsH,
        ptsA,
        golsJogador,
        golsCpu,
      );
      campanhaEstadoMemoria.confiancaDiretoria = novaConfianca;
      const concluidos = (campanhaEstadoMemoria.eventos ?? []).filter((e) => e.concluido).length;
      if (novaConfianca <= 15 && concluidos >= 3) {
        const selAtual = selecaoPorId(campanhaEstadoMemoria.selecaoId);
        campanhaEstadoMemoria.confiancaDiretoria = 75;
        salvarCampanhaAtiva(campanhaEstadoMemoria);
        setTimeout(() => {
          if (typeof window.__qwertyFootballAbrirTelaCarreiras === "function") {
            window.__qwertyFootballAbrirTelaCarreiras({
              demitidoPor: selAtual?.nome ?? campanhaEstadoMemoria.selecaoId,
            });
          }
        }, 50);
      }
    }
  }
  if (ev && ev.campanhaMes != null) {
    const mesEvt = ev.campanhaMes;
    let ult = campanhaEstadoMemoria.campanhaUltimoMesOscStats;
    if (ult == null) {
      campanhaEstadoMemoria.campanhaUltimoMesOscStats = mesEvt;
    } else if (mesEvt !== ult) {
      aplicarOscilacaoMensalCampanha(
        campanhaEstadoMemoria.jogadores,
        (campanhaEstadoMemoria.seedCampanha ^
          campanhaEstadoMemoria.temporada * 7919 ^
          mesEvt * 17) >>>
          0,
      );
      campanhaEstadoMemoria.campanhaUltimoMesOscStats = mesEvt;
    }
    campanhaEstadoMemoria.mesAtual = mesEvt;
  }
  campanhaEventoAtualId = null;
  const pend = proximoEventoPendente(campanhaEstadoMemoria.eventos);
  if (!pend) {
    const anoQueTermina =
      campanhaEstadoMemoria.anoCalendario ??
      ANO_BASE_CAMPANHA + (campanhaEstadoMemoria.temporada ?? 1) - 1;
    arquivarEventosCalendarioCampanha(campanhaEstadoMemoria, anoQueTermina);
    registrarCampeoesContinentaisAnoCampanha(
      campanhaEstadoMemoria,
      anoQueTermina,
      SELECOES.map((s) => s.id),
      (campanhaEstadoMemoria.seedCampanha ^ 0x7e9ec0da ^ anoQueTermina * 127) >>> 0,
    );
    if (anoComEliminatoriasCopa(anoQueTermina)) {
      const rngWcq = criarRng((campanhaEstadoMemoria.seedCampanha ^ 0x11e17) >>> 0);
      agregarPontosEliminatoriasDoAno(campanhaEstadoMemoria, rngWcq);
      agregarSimulacaoOutrasConfederacoesWcq(
        campanhaEstadoMemoria,
        SELECOES.map((s) => s.id),
        rngWcq,
      );
    }
    const cupAlvo = copaAlvoEliminatoriasDoAno(anoQueTermina);
    if (
      cupAlvo != null &&
      anoQueTermina === cupAlvo - 1
    ) {
      const rngF = criarRng((campanhaEstadoMemoria.seedCampanha ^ 0xc0da032 ^ cupAlvo) >>> 0);
      finalizarClassificadosCopaMundial(
        campanhaEstadoMemoria,
        SELECOES.map((s) => s.id),
        rngF,
        cupAlvo,
      );
    }
    incrementarIdadeElencoCampanha(campanhaEstadoMemoria.jogadores);
    const temporadaNova = (campanhaEstadoMemoria.temporada ?? 1) + 1;
    processarAposentadoriaERegeneracaoCampanha(
      campanhaEstadoMemoria.jogadores,
      campanhaEstadoMemoria.convocadosIds,
      campanhaEstadoMemoria.selecaoId,
      temporadaNova,
      (campanhaEstadoMemoria.seedCampanha ^
        temporadaNova * 0x41505452 ^
        anoQueTermina * 31) >>>
        0,
    );
    aplicarProgressaoFimDeJanela(
      campanhaEstadoMemoria.jogadores,
      (campanhaEstadoMemoria.seedCampanha + campanhaEstadoMemoria.temporada * 1009) >>> 0,
    );
    snapshotReferenciasTemporadaCampanha(campanhaEstadoMemoria.jogadores);
    campanhaEstadoMemoria.temporada += 1;
    campanhaEstadoMemoria.anoCalendario =
      ANO_BASE_CAMPANHA + campanhaEstadoMemoria.temporada - 1;
    const ids = SELECOES.map((s) => s.id);
    const rng = criarRng(
      (campanhaEstadoMemoria.seedCampanha ^ campanhaEstadoMemoria.temporada * 0xf00d) >>> 0,
    );
    const calNovo = criarCalendarioTemporada(
      campanhaEstadoMemoria.selecaoId,
      ids,
      campanhaEstadoMemoria.anoCalendario,
      rng,
      campanhaEstadoMemoria,
    );
    campanhaEstadoMemoria.eventos = calNovo.eventos;
    campanhaEstadoMemoria.torneioContinental = calNovo.torneioContinental;
    campanhaEstadoMemoria.eliminatoriasCopa = calNovo.eliminatoriasCopa ?? null;
    campanhaEstadoMemoria.mesAtual = calNovo.eventos[0]?.campanhaMes ?? 3;
    campanhaEstadoMemoria.campanhaUltimoMesOscStats = campanhaEstadoMemoria.mesAtual;
    const convObjs = campanhaEstadoMemoria.convocadosIds
      .map((id) => campanhaEstadoMemoria.jogadores.find((x) => x.id === id))
      .filter(Boolean);
    if (convObjs.length) {
      aplicarOscilacaoPreCompeticao(
        /** @type {import('./campaign-pool.js').JogadorCampanha[]} */ (convObjs),
        campanhaEstadoMemoria.seedCampanha >>> 0,
      );
    }
  }
  salvarCampanhaAtiva(campanhaEstadoMemoria);
}

function voltarAoHubCampanhaDesdeJogo() {
  esconderPopupFimDeJogo();
  if (els.jogoRoot) {
    els.jogoRoot.setAttribute("hidden", "");
    els.jogoRoot.style.display = "none";
  }
  if (els.telaCampanha) {
    els.telaCampanha.removeAttribute("hidden");
    els.telaCampanha.style.removeProperty("display");
  }
  mostrarPassoCampanha("hub");
  fluxoForaDePartida = "pre_jogo";
  jogoPausado = false;
  if (els.pausePanel) els.pausePanel.hidden = true;
  tipoModoJogo = "campanha";
  pintarCampanhaHub();
  sincronizarUiPausa();
  atualizarBtnCentroRodada();
}

/**
 * @param {HTMLUListElement} ul
 * @param {import('./campaign-calendar.js').EventoCampanha[]} eventos
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {import('./campaign-calendar.js').EventoCampanha | null} proxEv destaca o próximo pendente (só calendário atual)
 * @param {number} anoCivilLista ano da lista (aba Calendário)
 */
function appendCampanhaCalendarioLinhas(ul, eventos, estado, proxEv, anoCivilLista) {
  const anoCalEstado = estado.anoCalendario ?? ANO_BASE_CAMPANHA + (estado.temporada ?? 1) - 1;
  let prevTipo = /** @type {string | null} */ (null);
  for (const e of eventos) {
    const li = document.createElement("li");
    const anoEv = e.campanhaAno ?? anoCivilLista;
    const mesEv = e.campanhaMes ?? 3;
    const dataStr = textoMesAnoCurto(mesEv, anoEv);
    const comp = rotuloCompeticaoCurtoCampanha(e, anoCalEstado);

    const p = document.createElement("p");
    p.className = "campanha-hub-proximo-par";

    if (e.tipo === "copa_mundial" || !e.adversarioId) {
      p.appendChild(document.createTextNode(`${dataStr}: ${comp}`));
    } else {
      const pid = estado.selecaoId;
      const humCasa = humanoJogaEmCasaNoEventoCampanha(e, pid);
      const sHum = selecaoPorId(pid);
      const sAdv = selecaoPorId(e.adversarioId);
      p.appendChild(document.createTextNode(`${dataStr}: `));
      const wrap = document.createElement("span");
      wrap.className = "campanha-hub-proximo-confronto";
      const spCasa = document.createElement("span");
      const spVisit = document.createElement("span");
      if (humCasa) {
        preencherSpanNomeComBandeiraCampanha(spCasa, sHum, pid);
        preencherSpanNomeComBandeiraCampanha(spVisit, sAdv, e.adversarioId);
      } else {
        preencherSpanNomeComBandeiraCampanha(spCasa, sAdv, e.adversarioId);
        preencherSpanNomeComBandeiraCampanha(spVisit, sHum, pid);
      }
      wrap.append(spCasa, document.createTextNode(" × "), spVisit);
      p.appendChild(wrap);
      p.appendChild(document.createTextNode(` (${comp})`));
    }

    const placar = e.concluido ? placarDisplayJogadorVsAdversario(estado, e) : null;
    if (placar) {
      const sp = document.createElement("span");
      sp.className = "campanha-ev-placar";
      sp.textContent = ` \u2013 ${placar.voce} × ${placar.adv}`;
      p.appendChild(sp);
    }
    li.appendChild(p);
    if (e.concluido) li.classList.add("campanha-ev-feito");
    if (proxEv && e.id === proxEv.id) li.classList.add("campanha-ev-atual");
    if (e.tipo === "torneio_continental") {
      li.classList.add("campanha-ev-torneio");
      if (prevTipo === "amistoso" || prevTipo === "eliminatorias_copa") {
        li.classList.add("campanha-ev-torneio-bloco");
      }
    }
    if (e.tipo === "eliminatorias_copa") {
      li.classList.add("campanha-ev-wcq");
      if (prevTipo === "amistoso" || prevTipo === "torneio_continental") {
        li.classList.add("campanha-ev-torneio-bloco");
      }
    }
    if (e.tipo === "copa_mundial") {
      li.classList.add("campanha-ev-copa-mundial");
      if (prevTipo === "amistoso" || prevTipo === "torneio_continental" || prevTipo === "eliminatorias_copa") {
        li.classList.add("campanha-ev-torneio-bloco");
      }
    }
    prevTipo = e.tipo;
    ul.appendChild(li);
  }
}

/**
 * Mensagem verde no hub das eliminatórias: lista à Copa quando as 48 vagas existem; senão as seleções após o KO local.
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {object} We eliminatoriasCopa
 */
function textoHubEliminatoriasClassificadosCopa(estado, We) {
  const anoCopa = estado.wcqCicloCopaAlvo ?? ANO_COPA_MUNDO_CAMPANHA;
  const confKey = We.confKey ?? dadosTorneioContinental(estado.selecaoId).key;
  const listaCls = estado.classificadosCopa2030;
  const anoCls = estado.copaClassificadosAno;
  const nClsOk =
    Array.isArray(listaCls) && (listaCls.length === 48 || listaCls.length === 32);
  if (nClsOk && anoCls === anoCopa) {
    const naZona = listaCls.filter((id) => confederacaoId(id) === confKey);
    const nomes = naZona
      .map((id) => selecaoPorId(id)?.nome ?? id)
      .sort((a, b) => a.localeCompare(b, "pt-BR"));
    return `Classificados para a Copa ${anoCopa} (${confKey}): ${nomes.join(", ")}.`;
  }
  const koIds = We.wcqClassificadosKoIds;
  if (Array.isArray(koIds) && koIds.length) {
    const nomesKo = [...new Set(koIds)]
      .map((id) => selecaoPorId(id)?.nome ?? id)
      .sort((a, b) => a.localeCompare(b, "pt-BR"));
    return `Fase eliminatória da zona encerrada — na disputa das vagas à Copa ${anoCopa}: ${nomesKo.join(", ")}.`;
  }
  if (We.campeaoContinentalId) {
    const nm = selecaoPorId(We.campeaoContinentalId)?.nome ?? We.campeaoContinentalId;
    return `Fase eliminatória da zona encerrada (save anterior): ${nm}.`;
  }
  return "";
}

/**
 * Ano da edição (menor `campanhaAno` nos eventos da competição), para títulos no hub.
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {'torneio_continental' | 'eliminatorias_copa'} tipo
 * @param {string | undefined} nomeTorneio
 * @param {number} fallbackAno
 */
function anoEdicaoCompeticaoCampanhaNoHub(estado, tipo, nomeTorneio, fallbackAno) {
  if (!nomeTorneio) return fallbackAno;
  /** @type {number | null} */
  let best = null;
  const considerar = (/** @type {import('./campaign-calendar.js').EventoCampanha} */ e) => {
    if (e.tipo !== tipo || e.torneioNome !== nomeTorneio) return;
    const a = e.campanhaAno;
    if (a == null || !Number.isFinite(a)) return;
    best = best == null ? a : Math.min(best, a);
  };
  for (const e of estado.eventos ?? []) considerar(e);
  for (const bloco of estado.historicoEventosCampanha ?? []) {
    for (const e of bloco.eventos ?? []) considerar(e);
  }
  if (tipo === "eliminatorias_copa" && Array.isArray(estado.wcqAgendaHumano)) {
    for (const e of estado.wcqAgendaHumano) considerar(e);
  }
  return best ?? fallbackAno;
}

/**
 * Ano da edição no hub da campanha **ativa**: só olha o calendário corrente
 * (`estado.eventos` e, nas eliminatórias, `wcqAgendaHumano`). Assim o rótulo
 * não fica preso ao menor ano de uma edição já arquivada em
 * `historicoEventosCampanha` (ex.: título ainda “2027” com o jogo em 2028).
 * Se não houver eventos atuais desse torneio, cai no critério completo
 * (`anoEdicaoCompeticaoCampanhaNoHub`).
 *
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {import('./campaign-calendar.js').EventoCampanha["tipo"]} tipo
 * @param {string} nomeTorneio
 * @param {number} fallbackAno
 */
function anoEdicaoCompeticaoCalendarioAtualHub(estado, tipo, nomeTorneio, fallbackAno) {
  if (!nomeTorneio) return fallbackAno;
  /** @type {number | null} */
  let best = null;
  const considerar = (/** @type {import('./campaign-calendar.js').EventoCampanha} */ e) => {
    if (e.tipo !== tipo || e.torneioNome !== nomeTorneio) return;
    const a = e.campanhaAno;
    if (a == null || !Number.isFinite(a)) return;
    best = best == null ? a : Math.min(best, a);
  };
  for (const e of estado.eventos ?? []) considerar(e);
  if (tipo === "eliminatorias_copa" && Array.isArray(estado.wcqAgendaHumano)) {
    for (const e of estado.wcqAgendaHumano) considerar(e);
  }
  if (best != null) return best;
  return anoEdicaoCompeticaoCampanhaNoHub(estado, tipo, nomeTorneio, fallbackAno);
}

/**
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {number} anoAlvo
 * @returns {{ eventos: import('./campaign-calendar.js').EventoCampanha[], proxEv: import('./campaign-calendar.js').EventoCampanha | null }}
 */
function eventosCalendarioCampanhaPorAnoCivil(estado, anoAlvo) {
  const anoAtualCal =
    estado.anoCalendario ?? ANO_BASE_CAMPANHA + (estado.temporada ?? 1) - 1;
  if (anoAlvo === anoAtualCal) {
    const evs = estado.eventos ?? [];
    return { eventos: evs, proxEv: proximoEventoPendente(evs) };
  }
  const bloco = (estado.historicoEventosCampanha ?? []).find((b) => b.ano === anoAlvo);
  return { eventos: bloco?.eventos ?? [], proxEv: null };
}

/**
 * @param {HTMLElement} root
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {number} anoCalAtual
 * @param {{ todosGrupos: boolean, detalheMataMata: boolean }} op
 *   Com `todosGrupos` e `detalheMataMata` falsos (bloco “próximo jogo” na inicial), não explica o regulamento — só a tabela do grupo.
 */
function popularCampanhaTorneioContinentalNoEl(root, estado, anoCalAtual, op) {
  root.replaceChildren();
  if (!estado.torneioContinental) {
    root.hidden = true;
    return;
  }
  const T = estado.torneioContinental;
  const letras = Object.keys(T.grupos ?? {}).sort();
  const temGruposComJogos = letras.some((L) => (T.grupos[L]?.length ?? 0) >= 2);
  root.hidden = !temGruposComJogos;
  if (!temGruposComJogos) return;
  const rngTab = criarRng((estado.seedCampanha ^ estado.temporada * 31) >>> 0);
  const pid = estado.selecaoId;
  const Lplay = T.playerGrupo ?? "A";
  const anoEdicaoTor = anoEdicaoCompeticaoCalendarioAtualHub(
    estado,
    "torneio_continental",
    T.nomeTorneio,
    anoCalAtual,
  );
  const mostrarRegras = op.todosGrupos || op.detalheMataMata;
  const regrasTxt = mostrarRegras ? textoRegrasClassificacaoTorneioCampanha(T) : "";
  if (regrasTxt) {
    const pRegras = document.createElement("p");
    pRegras.className = "campanha-torneio-regras";
    pRegras.textContent = regrasTxt;
    root.appendChild(pRegras);
  }
  const wrapPrincipal = document.createElement("div");
  wrapPrincipal.className = "campanha-torneio-grupo-jogador";
  const hPrin = document.createElement("h4");
  hPrin.className = "copa-subtitulo";
  hPrin.textContent = `${T.nomeTorneio} ${anoEdicaoTor} — grupo ${Lplay}`;
  const tabPrin = document.createElement("div");
  tabPrin.className = "copa-tabela-grupo";
  tabPrin.innerHTML = htmlTabelaClassificacaoGrupoCampanha(T, Lplay, rngTab, pid, false);
  wrapPrincipal.append(hPrin, tabPrin);
  root.appendChild(wrapPrincipal);
  if (op.todosGrupos) {
    const outras = letras.filter((L) => L !== Lplay && (T.grupos[L]?.length ?? 0) >= 2);
    if (outras.length > 0) {
      const hint = document.createElement("p");
      hint.className = "campanha-torneio-outros-hint";
      hint.textContent = "Outros grupos";
      root.appendChild(hint);
      const grid = document.createElement("div");
      grid.className = "copa-tabelas-todos-grupos campanha-torneio-grid-outros";
      for (const L of outras) {
        const box = document.createElement("div");
        box.className = "copa-mini-tabela-grupo";
        const h = document.createElement("h4");
        h.textContent = `Grupo ${L}`;
        const inner = document.createElement("div");
        inner.innerHTML = htmlTabelaClassificacaoGrupoCampanha(T, L, rngTab, pid, true);
        box.append(h, inner);
        grid.appendChild(box);
      }
      root.appendChild(grid);
    }
  }
  if (op.detalheMataMata && T.fase === "fim") {
    const linhasHist = paragrafosHistoricoMataMataCampanha(T);
    if (linhasHist.length) {
      const boxHist = document.createElement("div");
      boxHist.className = "campanha-torneio-historico-ko";
      for (const linha of linhasHist) {
        const p = document.createElement("p");
        p.className = linha.startsWith("  ")
          ? "campanha-torneio-historico-ko-jogo"
          : "campanha-torneio-historico-ko-titulo";
        p.textContent = linha.trimStart();
        boxHist.appendChild(p);
      }
      root.appendChild(boxHist);
    } else if (T.campeaoContinentalId) {
      const pLeg = document.createElement("p");
      pLeg.className = "campanha-torneio-regras";
      pLeg.textContent =
        "O título foi decidido no mata-mata após a fase de grupos. Este save não guarda o detalhe dos placares (campanha iniciada antes da atualização).";
      root.appendChild(pLeg);
    }
  }
  if (T.fase === "fim" && T.campeaoContinentalId) {
    const pCamp = document.createElement("p");
    pCamp.className = "campanha-torneio-campeao";
    const prefix = `Campeão — ${T.nomeTorneio} ${anoEdicaoTor}: `;
    pCamp.append(document.createTextNode(prefix));
    const sp = document.createElement("span");
    sp.innerHTML = htmlNomeSelecaoBandeiraCampanhaHtml(T.campeaoContinentalId, false);
    pCamp.appendChild(sp);
    pCamp.append(document.createTextNode("."));
    root.appendChild(pCamp);
  }
}

/**
 * @param {HTMLElement} root
 * @param {import('./campaign-storage.js').CampanhaEstadoPersistido} estado
 * @param {number} anoCalAtual
 * @param {{ todosGrupos: boolean, detalheMataMata: boolean }} op
 *   Com `todosGrupos` e `detalheMataMata` falsos (bloco “próximo jogo” na inicial), não explica o regulamento — só a tabela do grupo.
 */
function popularCampanhaEliminatoriasNoEl(root, estado, anoCalAtual, op) {
  root.replaceChildren();
  if (!estado.eliminatoriasCopa) {
    root.hidden = true;
    return;
  }
  const We = estado.eliminatoriasCopa;
  const letrasW = Object.keys(We.grupos ?? {}).sort();
  const temW = letrasW.some((L) => (We.grupos[L]?.length ?? 0) >= 2);
  root.hidden = !temW;
  if (!temW) return;
  const rngW = criarRng((estado.seedCampanha ^ estado.temporada * 97) >>> 0);
  const pidW = estado.selecaoId;
  const Lw = We.playerGrupo ?? "A";
  const tituloWcq = tituloEliminatoriasCopaMundial(
    We.confKey,
    estado.wcqCicloCopaAlvo ?? ANO_COPA_MUNDO_CAMPANHA,
  );
  const anoEdicaoWcq = anoEdicaoCompeticaoCalendarioAtualHub(
    estado,
    "eliminatorias_copa",
    We.nomeTorneio,
    anoCalAtual,
  );
  const mostrarRegrasW = op.todosGrupos || op.detalheMataMata;
  if (mostrarRegrasW) {
    const pRegrasW = document.createElement("p");
    pRegrasW.className = "campanha-torneio-regras";
    pRegrasW.textContent = textoRegrasEliminatoriasCopaCampanha(We, estado);
    root.appendChild(pRegrasW);
  }
  const wrapW = document.createElement("div");
  wrapW.className = "campanha-torneio-grupo-jogador campanha-elims-wrap";
  const hW = document.createElement("h4");
  hW.className = "copa-subtitulo";
  hW.textContent = `${tituloWcq} ${anoEdicaoWcq} — grupo ${Lw}`;
  const tabW = document.createElement("div");
  tabW.className = "copa-tabela-grupo";
  tabW.innerHTML = htmlTabelaClassificacaoGrupoCampanha(We, Lw, rngW, pidW, false);
  wrapW.append(hW, tabW);
  root.appendChild(wrapW);
  if (op.todosGrupos) {
    const outW = letrasW.filter((L) => L !== Lw && (We.grupos[L]?.length ?? 0) >= 2);
    if (outW.length > 0) {
      const hintW = document.createElement("p");
      hintW.className = "campanha-torneio-outros-hint";
      hintW.textContent = "Outros grupos (eliminatórias)";
      root.appendChild(hintW);
      const gridW = document.createElement("div");
      gridW.className = "copa-tabelas-todos-grupos campanha-torneio-grid-outros";
      for (const L of outW) {
        const box = document.createElement("div");
        box.className = "copa-mini-tabela-grupo";
        const h = document.createElement("h4");
        h.textContent = `Grupo ${L}`;
        const inner = document.createElement("div");
        inner.innerHTML = htmlTabelaClassificacaoGrupoCampanha(We, L, rngW, pidW, true);
        box.append(h, inner);
        gridW.appendChild(box);
      }
      root.appendChild(gridW);
    }
  }
  if (op.detalheMataMata && We.fase === "fim") {
    const linhasHistW = paragrafosHistoricoMataMataCampanha(We);
    if (linhasHistW.length) {
      const boxHistW = document.createElement("div");
      boxHistW.className = "campanha-torneio-historico-ko";
      for (const linha of linhasHistW) {
        const p = document.createElement("p");
        p.className = linha.startsWith("  ")
          ? "campanha-torneio-historico-ko-jogo"
          : "campanha-torneio-historico-ko-titulo";
        p.textContent = linha.trimStart();
        boxHistW.appendChild(p);
      }
      root.appendChild(boxHistW);
    } else if (We.wcqClassificadosKoIds?.length || We.campeaoContinentalId) {
      const pLegW = document.createElement("p");
      pLegW.className = "campanha-torneio-regras";
      pLegW.textContent =
        "A fase eliminatória foi simulada após os grupos. Este save não guarda o detalhe dos placares (campanha iniciada antes da atualização).";
      root.appendChild(pLegW);
    }
  }
  if (We.fase === "fim") {
    const txtCls = textoHubEliminatoriasClassificadosCopa(estado, We);
    if (txtCls) {
      const pCampW = document.createElement("p");
      pCampW.className = "campanha-torneio-campeao";
      pCampW.textContent = txtCls;
      root.appendChild(pCampW);
    }
  }
}

function pintarCampanhaHubCalendarioPane() {
  if (!campanhaEstadoMemoria || !els.campanhaHubEventos || !els.campanhaHubEventosTituloAno) return;
  const est = campanhaEstadoMemoria;
  const anoCalAtual = est.anoCalendario ?? ANO_BASE_CAMPANHA + (est.temporada ?? 1) - 1;
  const anosHist = [...new Set((est.historicoEventosCampanha ?? []).map((b) => b.ano))].sort(
    (a, b) => b - a,
  );
  const anosDispon = [anoCalAtual, ...anosHist.filter((a) => a !== anoCalAtual)];
  const sel = els.campanhaHubCalAnoSelect;
  if (sel) {
    const prev = sel.value;
    sel.replaceChildren();
    for (const a of anosDispon) {
      const o = document.createElement("option");
      o.value = String(a);
      o.textContent = String(a);
      sel.appendChild(o);
    }
    const pick = anosDispon.includes(Number(prev)) ? Number(prev) : anoCalAtual;
    sel.value = String(pick);
  }
  const anoVer = sel?.value ? Number(sel.value) : anoCalAtual;
  const { eventos, proxEv } = eventosCalendarioCampanhaPorAnoCivil(est, anoVer);
  els.campanhaHubEventosTituloAno.textContent = `Calendário — ano ${anoVer}`;
  els.campanhaHubEventos.replaceChildren();
  if (!eventos.length) {
    const li = document.createElement("li");
    li.className = "tela-menu-sub";
    li.style.listStyle = "none";
    li.textContent = "Nenhum evento registrado para este ano.";
    els.campanhaHubEventos.appendChild(li);
    return;
  }
  appendCampanhaCalendarioLinhas(els.campanhaHubEventos, eventos, est, proxEv, anoVer);
}

/**
 * Remove o sufixo " YYYY" do nome da competição quando é o mesmo ano do registro.
 * @param {string} competicao
 * @param {number} ano
 */
function nomeCompeticaoCampeaoSemAnoRepetido(competicao, ano) {
  const s = String(competicao).trim();
  const ys = String(ano);
  if (s.endsWith(` ${ys}`)) return s.slice(0, s.length - ys.length - 1).trimEnd();
  return s;
}

function pintarCampanhaHubCampeoesPane() {
  if (!campanhaEstadoMemoria || !els.campanhaHubCampeoesConteudo) return;
  const est = campanhaEstadoMemoria;
  const todos = listarCampeoesCampanhaOrdenados(est);
  const chaveCompeticaoCampeao = (/** @type {{ competicao: string, ano: number }} */ c) =>
    nomeCompeticaoCampeaoSemAnoRepetido(c.competicao, c.ano);
  const selA = els.campanhaHubCampeoesAnoSelect;
  const selC = els.campanhaHubCampeoesCompSelect;
  const anosUniq = [...new Set(todos.map((c) => c.ano))].sort((a, b) => b - a);
  if (selA) {
    const prev = selA.value;
    selA.replaceChildren();
    const o0 = document.createElement("option");
    o0.value = "";
    o0.textContent = "Todos os anos";
    selA.appendChild(o0);
    for (const a of anosUniq) {
      const o = document.createElement("option");
      o.value = String(a);
      o.textContent = String(a);
      selA.appendChild(o);
    }
    if (prev === "" || anosUniq.includes(Number(prev))) selA.value = prev;
    else selA.value = "";
  }
  const compsUniq = [...new Set(todos.map(chaveCompeticaoCampeao))].sort((a, b) =>
    String(a).localeCompare(String(b), "pt-BR"),
  );
  if (selC) {
    const prevC = selC.value;
    selC.replaceChildren();
    const o0c = document.createElement("option");
    o0c.value = "";
    o0c.textContent = "Todas as competições";
    selC.appendChild(o0c);
    for (const nome of compsUniq) {
      const o = document.createElement("option");
      o.value = nome;
      o.textContent = nome;
      selC.appendChild(o);
    }
    let valorComp = "";
    if (prevC) {
      const registroValorAntigo = todos.find((x) => x.competicao === prevC);
      if (registroValorAntigo) valorComp = chaveCompeticaoCampeao(registroValorAntigo);
      else if (compsUniq.includes(prevC)) valorComp = prevC;
    }
    selC.value = valorComp === "" || compsUniq.includes(valorComp) ? valorComp : "";
  }
  const filtroAno = selA?.value === "" || selA?.value == null ? null : Number(selA.value);
  const filtroComp = selC?.value === "" || selC?.value == null ? null : selC.value;
  const lista = todos.filter(
    (c) =>
      (filtroAno == null || c.ano === filtroAno) &&
      (filtroComp == null || chaveCompeticaoCampeao(c) === filtroComp),
  );
  els.campanhaHubCampeoesConteudo.replaceChildren();
  const ulc = document.createElement("ul");
  ulc.className = "campanha-hub-campeoes-lista";
  for (const c of lista) {
    const li = document.createElement("li");
    const compCurto = nomeCompeticaoCampeaoSemAnoRepetido(c.competicao, c.ano);
    const pre = document.createElement("span");
    pre.className = "campanha-hub-campeoes-linha-pre";
    pre.textContent = `${c.ano}: ${compCurto} \u2013 `;
    const sp = document.createElement("span");
    sp.className = "nome-com-bandeira";
    const img = document.createElement("img");
    img.className = "campanha-inline-flag";
    const advS = selecaoPorId(c.vencedorId);
    img.src = urlBandeira(advS?.iso ?? "xx", 24);
    img.alt = "";
    img.width = 24;
    img.height = 16;
    img.loading = "lazy";
    sp.append(img, document.createTextNode(` ${advS?.nome ?? c.vencedorId}`));
    li.append(pre, sp);
    ulc.appendChild(li);
  }
  if (!lista.length) {
    const li0 = document.createElement("li");
    li0.className = "campanha-hub-campeoes-vazio";
    let vazioMsg = "Nenhum título registrado ainda.";
    if (filtroAno != null && filtroComp != null) vazioMsg = "Nenhum campeão com esses filtros.";
    else if (filtroAno != null) vazioMsg = `Nenhum título em ${filtroAno}.`;
    else if (filtroComp != null) vazioMsg = "Nenhum título nesta competição.";
    li0.textContent = vazioMsg;
    ulc.appendChild(li0);
  }
  els.campanhaHubCampeoesConteudo.appendChild(ulc);
}

/** Painel Ranking FIFA ao lado de Campeões. */
function pintarCampanhaHubRankingPane() {
  if (!campanhaEstadoMemoria || !els.campanhaHubRankingConteudo) return;
  garantirCampanhaFifaRankingNoEstado(campanhaEstadoMemoria, null);
  const est = campanhaEstadoMemoria;
  const pid = est.selecaoId;
  const metaHumano = selecaoPorId(pid);
  const linhas = linhasRankingFifaOrdenadas(est);
  const root = els.campanhaHubRankingConteudo;
  root.replaceChildren();

  const intro = document.createElement("p");
  intro.className = "tela-menu-sub campanha-hub-ranking-intro";
  intro.textContent =
    "Ranking FIFA (campanha): referência inicial inspirada em maio de 2026; depois das partidas neste save os pontos evoluem (modelo Elo simplificado), com maior impacto nos torneios oficiais e na Copa.";
  root.appendChild(intro);

  const toolbar = document.createElement("div");
  toolbar.className = "ranking-toolbar";
  const inp = document.createElement("input");
  inp.type = "search";
  inp.className = "ranking-busca-input";
  inp.placeholder = "Filtrar seleção…";
  inp.setAttribute("aria-label", "Filtrar seleções no Ranking FIFA");
  inp.autocomplete = "off";

  const btnIrMinha = document.createElement("button");
  btnIrMinha.type = "button";
  btnIrMinha.className = "btn sec btn-ranking-minha-selecao";
  btnIrMinha.textContent = `Ir para ${metaHumano?.nome ?? "minha seleção"}`;
  toolbar.append(inp, btnIrMinha);
  root.appendChild(toolbar);

  const table = document.createElement("table");
  table.className = "campanha-hub-ranking-tabela";
  const thead = document.createElement("thead");
  const hr = document.createElement("tr");
  for (const lab of ["#", "Seleção", "Pts"]) {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = lab;
    hr.appendChild(th);
  }
  thead.appendChild(hr);
  table.appendChild(thead);
  const tbody = document.createElement("tbody");
  let ordemDisplay = 0;
  /** @type {HTMLTableRowElement | null} */
  let linhaHumano = null;
  for (let i = 0; i < linhas.length; i++) {
    const row = linhas[i];
    const anterior = linhas[i - 1];
    if (i === 0 || row.pontos !== anterior.pontos) ordemDisplay = i + 1;
    const tr = document.createElement("tr");
    const meta = selecaoPorId(row.id);
    tr.dataset.busca = normalizarBuscaTexto(`${meta?.nome ?? row.id} ${row.id}`);
    if (row.id === pid) {
      tr.classList.add("campanha-hub-ranking-linha-humano");
      linhaHumano = tr;
    }
    const tdPos = document.createElement("td");
    tdPos.textContent = String(ordemDisplay);
    const tdNome = document.createElement("td");
    const sp = document.createElement("span");
    preencherSpanNomeComBandeiraCampanha(sp, meta, row.id);
    tdNome.appendChild(sp);
    const tdPts = document.createElement("td");
    tdPts.textContent = Number.isFinite(row.pontos) ? String(row.pontos) : "—";
    tr.append(tdPos, tdNome, tdPts);
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  root.appendChild(table);

  function filtrarLinhas() {
    const q = normalizarBuscaTexto(inp.value);
    tbody.querySelectorAll("tr").forEach((tr) => {
      const b = tr.dataset.busca || "";
      tr.hidden = Boolean(q) && !b.includes(q);
    });
  }

  inp.addEventListener("input", filtrarLinhas);
  btnIrMinha.addEventListener("click", () => {
    if (inp.value) {
      inp.value = "";
      filtrarLinhas();
    }
    linhaHumano?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/** @param {"inicio"|"competicoes"|"calendario"|"campeoes"|"ranking"} vista */
function definirVistaHubCampanha(vista) {
  campanhaHubVistaAtual = vista;
  const panes = {
    inicio: els.campanhaHubPaneInicio,
    competicoes: els.campanhaHubPaneCompeticoes,
    calendario: els.campanhaHubPaneCalendario,
    campeoes: els.campanhaHubPaneCampeoes,
    ranking: els.campanhaHubPaneRanking,
  };
  for (const [k, el] of Object.entries(panes)) {
    if (el) el.hidden = k !== vista;
  }
  const botoes = [
    els.btnCampanhaVistaInicio,
    els.btnCampanhaVistaCompeticoes,
    els.btnCampanhaVistaCalendario,
    els.btnCampanhaVistaCampeoes,
    els.btnCampanhaVistaRanking,
  ];
  for (const b of botoes) {
    if (!b?.dataset.campanhaHubVista) continue;
    const ativo = b.dataset.campanhaHubVista === vista;
    b.classList.toggle("campanha-hub-tab--ativo", ativo);
    b.setAttribute("aria-selected", ativo ? "true" : "false");
  }
  if (vista === "ranking") pintarCampanhaHubRankingPane();
}

/**
 * @param {import('./campaign-calendar.js').EventoCampanha} ev
 * @param {string} selecaoHumanoId
 */
function humanoJogaEmCasaNoEventoCampanha(ev, selecaoHumanoId) {
  if (ev.campanhaHumanoCasa === true) return true;
  if (ev.campanhaHumanoCasa === false) return false;
  if (ev.campanhaParHome) return ev.campanhaParHome === selecaoHumanoId;
  return true;
}

/**
 * Só o nome da competição (sem data, sem calendário de rodadas).
 * @param {import('./campaign-calendar.js').EventoCampanha} ev
 * @param {number} anoCalFallback
 */
function rotuloCompeticaoCurtoCampanha(ev, anoCalFallback) {
  if (ev.tipo === "copa_mundial") {
    return `Copa do Mundo ${ev.campanhaAno ?? anoCalFallback}`;
  }
  if (ev.tipo === "amistoso") return "Amistoso FIFA";
  if (ev.torneioNome) return ev.torneioNome;
  if (ev.tipo === "torneio_continental") return "Torneio continental";
  return "Eliminatórias";
}

/**
 * @param {HTMLSpanElement} sp
 * @param {{ nome?: string, iso?: string } | null | undefined} meta
 * @param {string} fallbackNome
 */
function preencherSpanNomeComBandeiraCampanha(sp, meta, fallbackNome) {
  sp.className = "nome-com-bandeira";
  const nome = meta?.nome ?? fallbackNome;
  const iso = meta?.iso ?? "xx";
  const img = document.createElement("img");
  img.className = "campanha-inline-flag";
  img.src = urlBandeira(iso, 24);
  img.alt = "";
  img.width = 24;
  img.height = 16;
  img.loading = "lazy";
  aplicarFallbackBandeira(img, meta?.id ?? fallbackNome);
  sp.append(img, document.createTextNode(` ${nome}`));
}

function pintarCampanhaHub() {
  if (!campanhaEstadoMemoria) return;
  garantirCampanhaFifaRankingNoEstado(campanhaEstadoMemoria, null);
  const rngReparo = criarRng(
    (campanhaEstadoMemoria.seedCampanha ^ 0x6d616d61 ^ (campanhaEstadoMemoria.temporada ?? 1) * 997) >>> 0,
  );
  if (repararFaseGruposTorneioCampanha(campanhaEstadoMemoria, rngReparo)) {
    salvarCampanhaAtiva(campanhaEstadoMemoria);
  }
  let salvouCalHub = false;
  if (garantirEventoCopaMundialNoCalendarioAtual(campanhaEstadoMemoria)) salvouCalHub = true;
  if (remendarConflitosCalendarioCampanhaAoCarregar(campanhaEstadoMemoria)) salvouCalHub = true;
  if (salvouCalHub) salvarCampanhaAtiva(campanhaEstadoMemoria);
  const anoCalAtual =
    campanhaEstadoMemoria.anoCalendario ??
    ANO_BASE_CAMPANHA + (campanhaEstadoMemoria.temporada ?? 1) - 1;
  const sel = selecaoPorId(campanhaEstadoMemoria.selecaoId);
  const nomeSel = sel?.nome ?? campanhaEstadoMemoria.selecaoId;
  const proxEv = proximoEventoPendente(campanhaEstadoMemoria.eventos);

  if (els.campanhaHubCabecalhoJogador) {
    const mesHub = proxEv?.campanhaMes ?? campanhaEstadoMemoria.mesAtual ?? 3;
    const dataHub = textoMesAno(mesHub, anoCalAtual);
    const iso = sel?.iso ?? "xx";
    const conf = Math.round(campanhaEstadoMemoria.confiancaDiretoria ?? 75);
    const confCls =
      conf >= 60
        ? "campanha-confianca--alta"
        : conf >= 30
          ? "campanha-confianca--media"
          : "campanha-confianca--baixa";
    els.campanhaHubCabecalhoJogador.innerHTML = `<div class="campanha-hub-cabecalho-inner">
      <img class="campanha-hub-cab-flag" src="${urlBandeira(iso, 56)}" alt="" width="56" height="42" loading="lazy" />
      <div class="campanha-hub-cabecalho-texto">
        <p class="campanha-hub-cabecalho-nome">${escapeHtml(nomeSel)}<span class="campanha-confianca-pill ${confCls}" title="Confiança da diretoria (abaixo de 15% há risco de demissão)">Confiança ${conf}%</span></p>
        <p class="campanha-hub-cabecalho-data tela-menu-sub">${escapeHtml(dataHub)} · temporada ${campanhaEstadoMemoria.temporada ?? 1}</p>
      </div>
    </div>`;
  }

  if (els.campanhaHubProximoJogoConteudo) {
    const box = els.campanhaHubProximoJogoConteudo;
    box.replaceChildren();
    if (!proxEv) {
      box.appendChild(document.createTextNode("Não há mais eventos no calendário desta temporada."));
    } else {
      const mes = proxEv.campanhaMes ?? campanhaEstadoMemoria.mesAtual ?? 3;
      const anoEv = proxEv.campanhaAno ?? anoCalAtual;
      const dataStr = textoMesAnoCurto(mes, anoEv);
      const comp = rotuloCompeticaoCurtoCampanha(proxEv, anoCalAtual);
      const p = document.createElement("p");
      p.className = "campanha-hub-proximo-par";
      if (proxEv.tipo === "copa_mundial" || !proxEv.adversarioId) {
        const t = document.createElement("span");
        t.textContent = `${dataStr}: ${comp}`;
        p.appendChild(t);
      } else {
        const pid = campanhaEstadoMemoria.selecaoId;
        const humCasa = humanoJogaEmCasaNoEventoCampanha(proxEv, pid);
        const sHum = selecaoPorId(pid);
        const sAdv = selecaoPorId(proxEv.adversarioId);
        const head = document.createElement("span");
        head.textContent = `${dataStr}: `;
        p.appendChild(head);
        const wrap = document.createElement("span");
        wrap.className = "campanha-hub-proximo-confronto";
        const spCasa = document.createElement("span");
        const spVisit = document.createElement("span");
        if (humCasa) {
          preencherSpanNomeComBandeiraCampanha(spCasa, sHum, pid);
          preencherSpanNomeComBandeiraCampanha(spVisit, sAdv, proxEv.adversarioId);
        } else {
          preencherSpanNomeComBandeiraCampanha(spCasa, sAdv, proxEv.adversarioId);
          preencherSpanNomeComBandeiraCampanha(spVisit, sHum, pid);
        }
        wrap.append(spCasa, document.createTextNode(" × "), spVisit);
        p.appendChild(wrap);
        const tail = document.createElement("span");
        tail.textContent = ` (${comp})`;
        p.appendChild(tail);
      }
      box.appendChild(p);
    }
  }

  if (els.campanhaHubTabelasProximo) {
    const tp = els.campanhaHubTabelasProximo;
    tp.replaceChildren();
    const mostrarTab =
      proxEv &&
      (proxEv.tipo === "torneio_continental" || proxEv.tipo === "eliminatorias_copa");
    if (!mostrarTab) {
      tp.hidden = true;
    } else if (proxEv.tipo === "torneio_continental" && campanhaEstadoMemoria.torneioContinental) {
      popularCampanhaTorneioContinentalNoEl(tp, campanhaEstadoMemoria, anoCalAtual, {
        todosGrupos: false,
        detalheMataMata: false,
      });
    } else if (proxEv.tipo === "eliminatorias_copa" && campanhaEstadoMemoria.eliminatoriasCopa) {
      popularCampanhaEliminatoriasNoEl(tp, campanhaEstadoMemoria, anoCalAtual, {
        todosGrupos: false,
        detalheMataMata: false,
      });
    } else {
      tp.hidden = true;
    }
  }

  if (els.campanhaHubTorneio) {
    if (campanhaEstadoMemoria.torneioContinental) {
      popularCampanhaTorneioContinentalNoEl(els.campanhaHubTorneio, campanhaEstadoMemoria, anoCalAtual, {
        todosGrupos: true,
        detalheMataMata: true,
      });
    } else {
      els.campanhaHubTorneio.replaceChildren();
      els.campanhaHubTorneio.hidden = true;
    }
  }
  if (els.campanhaHubEliminatorias) {
    if (campanhaEstadoMemoria.eliminatoriasCopa) {
      popularCampanhaEliminatoriasNoEl(els.campanhaHubEliminatorias, campanhaEstadoMemoria, anoCalAtual, {
        todosGrupos: true,
        detalheMataMata: true,
      });
    } else {
      els.campanhaHubEliminatorias.replaceChildren();
      els.campanhaHubEliminatorias.hidden = true;
    }
  }

  pintarCampanhaHubCalendarioPane();
  pintarCampanhaHubCampeoesPane();
  if (campanhaHubVistaAtual === "ranking") pintarCampanhaHubRankingPane();
  const proxEvPend = proximoEventoPendente(campanhaEstadoMemoria.eventos);
  const podeJogar =
    campanhaEstadoMemoria.convocadosIds.length === 23 &&
    Boolean(
      proxEvPend &&
        (proxEvPend.tipo === "copa_mundial" || Boolean(proxEvPend.adversarioId)),
    );
  if (els.btnCampanhaJogarProximo) {
    els.btnCampanhaJogarProximo.disabled =
      !podeJogar || Boolean(campanhaSimulacaoPendenteFinalizar);
  }
  if (els.btnCampanhaSimularProximo) {
    els.btnCampanhaSimularProximo.disabled =
      !podeJogar || Boolean(campanhaSimulacaoPendenteFinalizar);
  }
  const btnGalCamp = document.getElementById("btn-campanha-copa-galaxia");
  if (btnGalCamp) {
    btnGalCamp.hidden = !campanhaEstadoMemoria.copaGalaxiaDesbloqueada;
  }
  if (els.btnCampanhaCopa2030) {
    const idsCopaBtn = campanhaEstadoMemoria.classificadosCopa2030;
    const anoCopaEdicao =
      campanhaEstadoMemoria.copaClassificadosAno ?? ANO_COPA_MUNDO_CAMPANHA;
    const classificadosServemEstaCopa =
      Array.isArray(idsCopaBtn) &&
      (idsCopaBtn.length === 48 || idsCopaBtn.length === 32) &&
      anoCopaEdicao === anoCalAtual &&
      anoEhCopaMundialCampanha(anoCalAtual);
    const podeCopa =
      classificadosServemEstaCopa && !campanhaEstadoMemoria.copa2030Concluida;
    const calendarioLiberouCopa = jogouTudoAntesDoSlotCopaMundialNoCalendario(
      campanhaEstadoMemoria,
      anoCalAtual,
    );
    els.btnCampanhaCopa2030.hidden = !podeCopa;
    els.btnCampanhaCopa2030.disabled = Boolean(podeCopa && !calendarioLiberouCopa);
    els.btnCampanhaCopa2030.title =
      podeCopa && !calendarioLiberouCopa
        ? "Conclua primeiro todos os jogos do calendário anteriores ao mês da Copa do Mundo."
        : "";
    if (podeCopa && idsCopaBtn) {
      const qual = idsCopaBtn.includes(campanhaEstadoMemoria.selecaoId);
      els.btnCampanhaCopa2030.textContent = qual
        ? `Disputar a Copa do Mundo ${anoCalAtual}`
        : `Acompanhar a Copa do Mundo ${anoCalAtual} (sua seleção não se classificou)`;
    }
  }
}

/** @type {Record<import('./constants.js').Position, string>} */
const CAMPANHA_POS_SECAO_TITULO = {
  [POSITIONS.GOLEIRO]: "Goleiros",
  [POSITIONS.ZAGUEIRO]: "Zagueiros",
  [POSITIONS.MEIA]: "Meias",
  [POSITIONS.ATACANTE]: "Atacantes",
};

function pintarCampanhaConvocacaoLista() {
  if (!campanhaEstadoMemoria || !els.campanhaConvocacaoLista) return;
  els.campanhaConvocacaoLista.replaceChildren();

  /**
   * @param {import('./campaign-pool.js').JogadorCampanha} j
   */
  const criarLinha = (j) => {
    const row = document.createElement("label");
    row.className = "campanha-jogador-linha";
    if (campanhaConvocadosPendentes.has(j.id)) row.classList.add("campanha-jogador-linha--marcado");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = campanhaConvocadosPendentes.has(j.id);
    cb.dataset.jogadorId = j.id;
    const meta = document.createElement("span");
    meta.className = "campanha-jogador-meta campanha-jogador-meta--stats";
    meta.append(
      document.createTextNode(
        j.posicao === POSITIONS.GOLEIRO
          ? `${j.nome} · ${j.idade}a · `
          : `${j.nome} · ${POSITION_LABEL[j.posicao]} · ${j.idade}a · `,
      ),
    );
    const statsWrap = document.createElement("span");
    statsWrap.className = "campanha-jogador-stats";
    statsWrap.innerHTML = `<span class="campanha-stat-pair" title="Ataque"><span class="campanha-stat-abbr">Atq</span> ${htmlStatCampanhaConvocacao(j, "ataque")}</span><span class="campanha-stat-sep"> · </span><span class="campanha-stat-pair" title="Defesa"><span class="campanha-stat-abbr">Def</span> ${htmlStatCampanhaConvocacao(j, "defesa")}</span>`;
    meta.appendChild(statsWrap);
    row.append(cb, meta);
    row.addEventListener("click", (ev) => {
      if (ev.target === cb) return;
      cb.checked = !cb.checked;
      cb.dispatchEvent(new Event("change", { bubbles: true }));
    });
    cb.addEventListener("change", () => {
      if (cb.checked) {
        if (campanhaConvocadosPendentes.size >= 23) {
          cb.checked = false;
          return;
        }
        campanhaConvocadosPendentes.add(j.id);
      } else {
        campanhaConvocadosPendentes.delete(j.id);
      }
      row.classList.toggle("campanha-jogador-linha--marcado", cb.checked);
      atualizarUiConvocacaoContador();
    });
    return row;
  };

  for (const pos of POSITION_SORT_ORDER) {
    const grupo = campanhaEstadoMemoria.jogadores.filter((j) => j.posicao === pos);
    if (!grupo.length) continue;
    els.campanhaConvocacaoLista.appendChild(
      montarSecaoConvocacaoComOrdenacao(pos, grupo, "camp-conv", criarLinha),
    );
  }
  atualizarUiConvocacaoContador();
}

function formatarContadorConvocacaoPorPosicao(idsSelecionados, listaJogadores) {
  const map = new Map(listaJogadores.map((x) => [x.id, x]));
  const c = { goleiro: 0, zagueiro: 0, meia: 0, atacante: 0 };
  for (const id of idsSelecionados) {
    const j = map.get(id);
    if (j && j.posicao in c) c[j.posicao]++;
  }
  return `${idsSelecionados.size} / 23 · GOL ${c.goleiro} · ZAG ${c.zagueiro} · MEI ${c.meia} · ATA ${c.atacante}`;
}

function atualizarUiConvocacaoContador() {
  const jogadores = campanhaEstadoMemoria?.jogadores ?? [];
  if (els.campanhaConvocacaoContador) {
    els.campanhaConvocacaoContador.textContent = formatarContadorConvocacaoPorPosicao(
      campanhaConvocadosPendentes,
      jogadores,
    );
  }
  if (els.btnCampanhaConfirmarConvocacao) {
    const map = new Map(jogadores.map((x) => [x.id, x]));
    const v = validarConvocacao23([...campanhaConvocadosPendentes], map);
    els.btnCampanhaConfirmarConvocacao.disabled = !v.ok;
  }
}

function pintarCopaConvocacaoLista() {
  if (!els.copaConvocacaoLista || !copaElencoPool.length) return;
  els.copaConvocacaoLista.replaceChildren();
  const criarLinha = (/** @type {{ id: string, nome: string, posicao: import('./constants.js').Position, ataque: number, defesa: number, idade?: number }} */ j) => {
    const row = document.createElement("label");
    row.className = "campanha-jogador-linha";
    if (copaConvocadosPendentesCopa.has(j.id)) row.classList.add("campanha-jogador-linha--marcado");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = copaConvocadosPendentesCopa.has(j.id);
    cb.dataset.jogadorId = j.id;
    const meta = document.createElement("span");
    meta.className = "campanha-jogador-meta campanha-jogador-meta--stats";
    const idadeTxt =
      j != null && typeof j === "object" && "idade" in j && Number.isFinite(/** @type {{ idade?: number }} */ (j).idade)
        ? `${/** @type {{ idade: number }} */ (j).idade}a · `
        : "";
    meta.append(
      document.createTextNode(
        j.posicao === POSITIONS.GOLEIRO
          ? `${j.nome} · ${idadeTxt}`
          : `${j.nome} · ${POSITION_LABEL[j.posicao]} · ${idadeTxt}`,
      ),
    );
    const statsWrap = document.createElement("span");
    statsWrap.className = "campanha-jogador-stats";
    statsWrap.innerHTML = `<span class="campanha-stat-pair" title="Ataque"><span class="campanha-stat-abbr">Atq</span> ${j.ataque}</span><span class="campanha-stat-sep"> · </span><span class="campanha-stat-pair" title="Defesa"><span class="campanha-stat-abbr">Def</span> ${j.defesa}</span>`;
    meta.appendChild(statsWrap);
    row.append(cb, meta);
    row.addEventListener("click", (ev) => {
      if (ev.target === cb) return;
      cb.checked = !cb.checked;
      cb.dispatchEvent(new Event("change", { bubbles: true }));
    });
    cb.addEventListener("change", () => {
      if (cb.checked) {
        if (copaConvocadosPendentesCopa.size >= 23) {
          cb.checked = false;
          return;
        }
        copaConvocadosPendentesCopa.add(j.id);
      } else {
        copaConvocadosPendentesCopa.delete(j.id);
      }
      row.classList.toggle("campanha-jogador-linha--marcado", cb.checked);
      atualizarUiCopaConvocacaoContador();
    });
    return row;
  };
  for (const pos of POSITION_SORT_ORDER) {
    const grupo = copaElencoPool.filter((j) => j.posicao === pos);
    if (!grupo.length) continue;
    els.copaConvocacaoLista.appendChild(
      montarSecaoConvocacaoComOrdenacao(pos, grupo, "copa-conv", criarLinha),
    );
  }
  atualizarUiCopaConvocacaoContador();
}

function atualizarUiCopaConvocacaoContador() {
  if (els.copaConvocacaoContador) {
    els.copaConvocacaoContador.textContent = formatarContadorConvocacaoPorPosicao(
      copaConvocadosPendentesCopa,
      copaElencoPool,
    );
  }
  if (els.btnCopaSortearGrupos) {
    const map = new Map(copaElencoPool.map((x) => [x.id, x]));
    const v = validarConvocacao23([...copaConvocadosPendentesCopa], map);
    els.btnCopaSortearGrupos.disabled = !v.ok;
    if (v.ok) els.btnCopaSortearGrupos.removeAttribute("disabled");
    else els.btnCopaSortearGrupos.setAttribute("disabled", "");
  }
}

function montarCardsSelecaoCampanha() {
  if (!els.campanhaCardsSelecao) return;
  els.campanhaCardsSelecao.replaceChildren();
  idSelecaoCampanhaPendente = null;
  if (els.btnCampanhaConfirmarSelecao) {
    els.btnCampanhaConfirmarSelecao.disabled = true;
    els.btnCampanhaConfirmarSelecao.setAttribute("disabled", "");
  }
  for (const s of SELECOES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card-selecao";
    btn.dataset.selecaoId = s.id;
    btn.dataset.confed = dadosTorneioContinental(s.id).key;
    btn.dataset.busca = normalizarBuscaTexto(`${s.nome} ${s.id} ${s.iso}`);
    const img = document.createElement("img");
    img.src = urlBandeira(s.iso, 160);
    img.alt = `Bandeira de ${s.nome}`;
    img.width = 88;
    img.height = 66;
    img.loading = "lazy";
    aplicarFallbackBandeira(img, s.id);
    const span = document.createElement("span");
    span.className = "card-selecao-nome";
    span.textContent = s.nome;
    btn.append(img, span);
    btn.addEventListener("click", () => {
      idSelecaoCampanhaPendente = s.id;
      els.campanhaCardsSelecao?.querySelectorAll(".card-selecao").forEach((b) => {
        b.classList.toggle("card-selecao--ativa", b.dataset.selecaoId === s.id);
      });
      if (els.btnCampanhaConfirmarSelecao) {
        els.btnCampanhaConfirmarSelecao.disabled = false;
        els.btnCampanhaConfirmarSelecao.removeAttribute("disabled");
      }
    });
    els.campanhaCardsSelecao.appendChild(btn);
  }
  anexarFiltroSelecoes(els.campanhaCardsSelecao);
}

function abrirTelaCampanhaMenuInicial() {
  campanhaSimulacaoPendenteFinalizar = null;
  esconderOverlayResultadoSimulacaoCampanha();
  esconderTodasTelasMenu();
  if (els.telaCampanha) {
    els.telaCampanha.removeAttribute("hidden");
    els.telaCampanha.style.removeProperty("display");
  }
  const tem = haCampanhaSalva();
  if (els.btnCampanhaContinuar) els.btnCampanhaContinuar.hidden = !tem;
  mostrarPassoCampanha("inicio");
  if (tem) {
    campanhaEstadoMemoria = carregarCampanhaAtiva();
  }
}

function forcaMediaTitularesCampanha() {
  const t = timeJogador?.titulares ?? [];
  if (!t.length) return 50;
  let s = 0;
  for (const j of t) s += (j.ataque + j.defesa) / 2;
  return s / t.length;
}

/**
 * Autor de gol simulado na campanha (titulares + reservas da partida).
 * @param {object[]} titulares
 * @param {object[]} reservas
 * @param {() => number} rng
 * @returns {string | null}
 */
function sortearNomeAutorGolElencoCampanha(titulares, reservas, rng) {
  const titOut = titulares.filter((p) => p.posicao !== POSITIONS.GOLEIRO);
  const resOut = reservas.filter((p) => p.posicao !== POSITIONS.GOLEIRO);
  if (titOut.length === 0 && resOut.length === 0) return null;
  const u = rng();
  const setor =
    u < 0.6 ? POSITIONS.ATACANTE : u < 0.9 ? POSITIONS.MEIA : POSITIONS.ZAGUEIRO;
  let poolTit = titOut.filter((p) => p.posicao === setor);
  let poolRes = resOut.filter((p) => p.posicao === setor);
  if (poolTit.length === 0 && poolRes.length === 0) {
    poolTit = titOut;
    poolRes = resOut;
  }
  let pool;
  if (poolTit.length === 0) pool = poolRes;
  else if (poolRes.length === 0) pool = poolTit;
  else pool = rng() < 0.8 ? poolTit : poolRes;
  return pickWeightedByAtaque(pool, rng);
}

function pickTitularOuReservaCampoPreferTit(titulares, reservas, rng) {
  const titF = titulares.filter((p) => p.posicao !== POSITIONS.GOLEIRO);
  const resF = reservas.filter((p) => p.posicao !== POSITIONS.GOLEIRO);
  const pool =
    rng() < 0.88 && titF.length ? titF : resF.length ? resF : titF.length ? titF : resF;
  if (!pool.length) {
    const all = [...titulares, ...reservas];
    return all.length ? all[Math.floor(rng() * all.length)] : null;
  }
  return pool[Math.floor(rng() * pool.length)];
}

/**
 * @param {() => number} rng
 * @param {string | undefined} proxTipo
 * @param {number} gh
 * @param {number} ga
 * @returns {CampanhaRelatorioSimulacao}
 */
function gerarRelatorioSimulacaoCampanhaHub(rng, proxTipo, gh, ga) {
  /** @type {Map<string, number>} */
  const golsPorJogadorId = new Map();
  for (let i = 0; i < gh; i++) {
    const nome = sortearNomeAutorGolElencoCampanha(
      timeJogador.titulares,
      timeJogador.reservas,
      rng,
    );
    if (!nome) continue;
    const j = [...timeJogador.titulares, ...timeJogador.reservas].find((x) => x.nome === nome);
    if (!j) continue;
    golsPorJogadorId.set(j.id, (golsPorJogadorId.get(j.id) ?? 0) + 1);
  }
  /** @type {Map<string, number>} */
  const golsCpuPorNome = new Map();
  for (let i = 0; i < ga; i++) {
    const nome = sortearNomeAutorGolElencoCampanha(timeCpu.titulares, timeCpu.reservas, rng);
    if (!nome) continue;
    golsCpuPorNome.set(nome, (golsCpuPorNome.get(nome) ?? 0) + 1);
  }

  /** @type {{ id: string, nome: string, tipo: "amarelo" | "vermelho" }[]} */
  const cartoesHumano = [];
  /** @type {{ nome: string, tipo: "amarelo" | "vermelho" }[]} */
  const cartoesCpu = [];
  const idsComCartaoHum = new Set();
  const nYellowH = rng() < 0.62 ? 0 : rng() < 0.74 ? 1 : rng() < 0.9 ? 2 : 3;
  for (let i = 0; i < nYellowH; i++) {
    const j = pickTitularOuReservaCampoPreferTit(timeJogador.titulares, timeJogador.reservas, rng);
    if (!j || idsComCartaoHum.has(j.id)) continue;
    idsComCartaoHum.add(j.id);
    cartoesHumano.push({ id: j.id, nome: j.nome, tipo: "amarelo" });
  }
  if (rng() < 0.042) {
    const j = pickTitularOuReservaCampoPreferTit(timeJogador.titulares, timeJogador.reservas, rng);
    if (j) {
      const ix = cartoesHumano.findIndex((c) => c.id === j.id && c.tipo === "amarelo");
      if (ix >= 0) cartoesHumano.splice(ix, 1);
      if (!cartoesHumano.some((c) => c.id === j.id && c.tipo === "vermelho")) {
        cartoesHumano.push({ id: j.id, nome: j.nome, tipo: "vermelho" });
        idsComCartaoHum.add(j.id);
      }
    }
  }
  const nYellowC = rng() < 0.68 ? 0 : rng() < 0.9 ? 1 : 2;
  const nomesCartCpu = new Set();
  for (let i = 0; i < nYellowC; i++) {
    const j = pickTitularOuReservaCampoPreferTit(timeCpu.titulares, timeCpu.reservas, rng);
    if (!j || nomesCartCpu.has(j.nome)) continue;
    nomesCartCpu.add(j.nome);
    cartoesCpu.push({ nome: j.nome, tipo: "amarelo" });
  }
  if (rng() < 0.045) {
    const j = pickTitularOuReservaCampoPreferTit(timeCpu.titulares, timeCpu.reservas, rng);
    if (j) cartoesCpu.push({ nome: j.nome, tipo: "vermelho" });
  }

  /** @type {{ id: string, nome: string, partidasFora: number }[]} */
  const lesoesHumanoPersist = [];
  /** @type {{ nome: string }[]} */
  const lesoesHumanoLeve = [];
  /** @type {{ nome: string }[]} */
  const lesoesCpu = [];

  if (proxTipo === "torneio_continental" && rng() < 0.038) {
    const j = pickTitularOuReservaCampoPreferTit(timeJogador.titulares, timeJogador.reservas, rng);
    if (j) {
      lesoesHumanoPersist.push({
        id: j.id,
        nome: j.nome,
        partidasFora: sortearPartidasForaLesaoCopa(rng),
      });
    }
  } else if (rng() < 0.03) {
    const j = pickTitularOuReservaCampoPreferTit(timeJogador.titulares, timeJogador.reservas, rng);
    if (j) lesoesHumanoLeve.push({ nome: j.nome });
  }
  if (rng() < 0.036) {
    const j = pickTitularOuReservaCampoPreferTit(timeCpu.titulares, timeCpu.reservas, rng);
    if (j) lesoesCpu.push({ nome: j.nome });
  }

  return {
    golsPorJogadorId,
    golsCpuPorNome,
    cartoesHumano,
    cartoesCpu,
    lesoesHumanoPersist,
    lesoesHumanoLeve,
    lesoesCpu,
  };
}

function preencherMinutosSimulacaoCampanhaHumano(rng) {
  minutosCampanhaPartidaPorId.clear();
  for (const j of timeJogador.titulares) minutosCampanhaPartidaPorId.set(j.id, 90);
  for (const j of timeJogador.reservas) {
    if (rng() < 0.24) minutosCampanhaPartidaPorId.set(j.id, Math.floor(12 + rng() * 28));
  }
}

/**
 * @param {CampanhaRelatorioSimulacao} rel
 * @param {string} idHumano
 * @param {string} idAdv
 * @param {number} gh gols do seu time (sempre o elenco humano na simulação)
 * @param {number} ga gols do adversário simulado
 * @param {import('./campaign-calendar.js').EventoCampanha | null | undefined} proxEv evento do jogo (mandante/visitante)
 */
function htmlRelatorioSimulacaoCampanha(rel, idHumano, idAdv, gh, ga, proxEv) {
  const humanoCasa = humanoJogaEmCasaNoEventoCampanha(proxEv ?? {}, idHumano);
  const idHome = humanoCasa ? idHumano : idAdv;
  const idAway = humanoCasa ? idAdv : idHumano;
  const gHome = humanoCasa ? gh : ga;
  const gAway = humanoCasa ? ga : gh;
  const colHomeEhHumano = humanoCasa;
  const proxTipo = proxEv?.tipo;

  const secGolsHum = [];
  for (const [id, n] of [...rel.golsPorJogadorId.entries()].sort((a, b) => b[1] - a[1])) {
    const j = [...timeJogador.titulares, ...timeJogador.reservas].find((x) => x.id === id);
    const nm = j?.nome ?? id;
    secGolsHum.push(`<li>${escapeHtml(nm)} — ${n} gol${n > 1 ? "s" : ""}</li>`);
  }
  const secGolsAdv = [];
  for (const [nome, n] of [...rel.golsCpuPorNome.entries()].sort((a, b) => b[1] - a[1])) {
    secGolsAdv.push(`<li>${escapeHtml(nome)} — ${n} gol${n > 1 ? "s" : ""}</li>`);
  }

  const fmtCart = (tipo) => (tipo === "vermelho" ? "cartão vermelho" : "cartão amarelo");

  const htmlGolsCol = (isHuman) => {
    const items = isHuman ? secGolsHum : secGolsAdv;
    return items.length
      ? `<ul class="campanha-sim-broadcast-list">${items.join("")}</ul>`
      : `<p class="campanha-sim-broadcast-empty">Nenhum gol.</p>`;
  };

  const secCartoesCol = (isHuman) => {
    const arr = isHuman ? rel.cartoesHumano : rel.cartoesCpu;
    if (!arr.length) return "";
    const linhas = arr.map(
      (c) => `<li>${escapeHtml(c.nome)} — ${fmtCart(c.tipo)}</li>`,
    );
    return `<div class="campanha-sim-broadcast-sec">
        <h4 class="campanha-sim-broadcast-sec-tit">Cartões</h4>
        <ul class="campanha-sim-broadcast-list">${linhas.join("")}</ul>
      </div>`;
  };

  const secLesoesCol = (isHuman) => {
    const linLes = [];
    if (isHuman) {
      for (const L of rel.lesoesHumanoPersist) {
        const det =
          L.partidasFora <= 0
            ? "liberado para o próximo jogo da competição"
            : L.partidasFora === 1
              ? "pelo menos 1 jogo de fora na competição"
              : `pelo menos ${L.partidasFora} jogos de fora na competição`;
        linLes.push(`<li>${escapeHtml(L.nome)} — ${det}.</li>`);
      }
      for (const L of rel.lesoesHumanoLeve) {
        linLes.push(
          `<li>${escapeHtml(L.nome)} — contusão leve (só nesta partida; sem efeito nas eliminatórias ou fora do torneio continental).</li>`,
        );
      }
    } else {
      for (const L of rel.lesoesCpu) {
        linLes.push(`<li>${escapeHtml(L.nome)} — saída por precaução (simulação).</li>`);
      }
    }
    if (!linLes.length) return "";
    return `<div class="campanha-sim-broadcast-sec">
        <h4 class="campanha-sim-broadcast-sec-tit">Lesões</h4>
        <ul class="campanha-sim-broadcast-list">${linLes.join("")}</ul>
      </div>`;
  };

  const htmlCol = (mandante) => {
    const isHuman = mandante ? colHomeEhHumano : !colHomeEhHumano;
    const idT = mandante ? idHome : idAway;
    const nomeCol = selecaoPorId(idT)?.nome ?? idT;
    return `<div class="campanha-sim-broadcast-col" role="group" aria-label="${escapeHtml(nomeCol)}">
      <div class="campanha-sim-broadcast-col-head">
        <div class="campanha-sim-broadcast-col-team">${htmlNomeSelecaoBandeiraCampanhaHtml(idT, false)}</div>
      </div>
      <div class="campanha-sim-broadcast-sec">
        <h4 class="campanha-sim-broadcast-sec-tit">Gols</h4>
        ${htmlGolsCol(isHuman)}
      </div>
      ${secCartoesCol(isHuman)}
      ${secLesoesCol(isHuman)}
    </div>`;
  };

  const notas = [];
  if (proxTipo === "torneio_continental" && (rel.lesoesHumanoPersist.length || rel.cartoesHumano.length)) {
    notas.push(
      `<p class="campanha-sim-broadcast-nota">Cartões e lesões persistentes do seu time valem para o torneio continental na campanha.</p>`,
    );
  }
  if (proxTipo === "eliminatorias_copa" && rel.cartoesHumano.length) {
    notas.push(
      `<p class="campanha-sim-broadcast-nota">Os cartões do seu time contam para as eliminatórias (3 amarelos = suspensão).</p>`,
    );
  }

  return `<div class="campanha-sim-broadcast">
    <div class="campanha-sim-broadcast-score">
      <p class="campanha-sim-placar">
        <span class="campanha-sim-placar-lado">${htmlNomeSelecaoBandeiraCampanhaHtml(idHome, false)}</span>
        <span class="campanha-sim-placar-num campanha-sim-placar-num--broadcast"><strong>${gHome}</strong><span class="campanha-sim-placar-x">×</span><strong>${gAway}</strong></span>
        <span class="campanha-sim-placar-lado">${htmlNomeSelecaoBandeiraCampanhaHtml(idAway, false)}</span>
      </p>
    </div>
    <div class="campanha-sim-broadcast-grid">
      ${htmlCol(true)}
      ${htmlCol(false)}
    </div>
    ${notas.length ? `<div class="campanha-sim-broadcast-notas">${notas.join("")}</div>` : ""}
  </div>`;
}

function mostrarOverlayResultadoSimulacaoCampanha(html) {
  if (els.campanhaSimResultadoConteudo) els.campanhaSimResultadoConteudo.innerHTML = html;
  if (els.campanhaSimOverlay) {
    els.campanhaSimOverlay.removeAttribute("hidden");
    els.campanhaSimOverlay.style.removeProperty("display");
  }
}

function esconderOverlayResultadoSimulacaoCampanha() {
  if (els.campanhaSimOverlay) {
    els.campanhaSimOverlay.setAttribute("hidden", "");
    els.campanhaSimOverlay.style.removeProperty("display");
  }
}

function confirmarSimulacaoCampanhaHubAplicarEFinalizar() {
  const p = campanhaSimulacaoPendenteFinalizar;
  if (!p || !campanhaEstadoMemoria) {
    esconderOverlayResultadoSimulacaoCampanha();
    return;
  }
  try {
    campanhaEventoAtualId = p.prox.id;
    const { titulares, reservas } = montarTimeJogadorCampanhaParaPartida(campanhaEstadoMemoria);
    timeJogador = { titulares, reservas };
    timeCpu = elencoSelecaoCom12Reservas(p.prox.adversarioId);
    tipoModoJogo = "campanha";
    metaSelecaoJogador = selecaoPorId(campanhaEstadoMemoria.selecaoId);
    metaSelecaoCpu = selecaoPorId(p.prox.adversarioId);
    golsJogador = p.gh;
    golsCpu = p.ga;
    golsPorJogadorNaPartida.clear();
    for (const [id, n] of p.relatorio.golsPorJogadorId) {
      golsPorJogadorNaPartida.set(id, n);
    }
    const findH = (id) => [...timeJogador.titulares, ...timeJogador.reservas].find((x) => x.id === id);
    for (const c of p.relatorio.cartoesHumano) {
      const j = findH(c.id);
      if (j) registrarDisciplinaCopaHumanoAposCartao(j, c.tipo);
    }
    for (const L of p.relatorio.lesoesHumanoPersist) {
      const j = findH(L.id);
      if (j) {
        j.lesionado = true;
        j.copaLesaoPartidasFora = L.partidasFora;
      }
    }
    const rngM = criarRng(
      (campanhaEstadoMemoria.seedCampanha ^ String(p.prox.id).length * 131) >>> 0,
    );
    resetMinutosCampanhaPartida();
    preencherMinutosSimulacaoCampanhaHumano(rngM);
    snapshotElencoLimpo();
    gravarSnapshotDisciplinaCampanhaCompSeAtiva();
    finalizarCampanhaAposPartida();
    campanhaSimulacaoPendenteFinalizar = null;
    esconderOverlayResultadoSimulacaoCampanha();
    pintarCampanhaHub();
  } catch (e) {
    console.error(e);
    campanhaSimulacaoPendenteFinalizar = null;
    campanhaEventoAtualId = null;
    esconderOverlayResultadoSimulacaoCampanha();
    alert(String(e?.message ?? e));
  }
}

function simularProximoJogoCampanhaHub() {
  if (campanhaSimulacaoPendenteFinalizar) {
    alert("Confirme ou conclua o resultado da simulação em curso antes de simular outro jogo.");
    return;
  }
  if (!campanhaEstadoMemoria) campanhaEstadoMemoria = carregarCampanhaAtiva();
  if (!campanhaEstadoMemoria || campanhaEstadoMemoria.convocadosIds.length !== 23) {
    alert("Defina a convocação de 23 jogadores no hub da campanha.");
    return;
  }
  const prox = proximoEventoPendente(campanhaEstadoMemoria.eventos);
  if (prox?.tipo === "copa_mundial") {
    alert(
      "O próximo passo é a Copa do Mundo. Abra o hub da competição com “Jogar próximo evento” ou com o botão “Disputar a Copa do Mundo”; não é um amistoso para simular aqui.",
    );
    return;
  }
  if (!prox || !prox.adversarioId) {
    alert("Não há próximo jogo simulável no calendário.");
    return;
  }
  try {
    const { titulares, reservas } = montarTimeJogadorCampanhaParaPartida(campanhaEstadoMemoria);
    timeJogador = { titulares, reservas };
    timeCpu = elencoSelecaoCom12Reservas(prox.adversarioId);
    const rng = criarRng((campanhaEstadoMemoria.seedCampanha ^ Date.now() ^ 0x51937131) >>> 0);
    const fHum = forcaMediaTitularesCampanha();
    const fAdv = forcaSelecaoId(prox.adversarioId);
    const { gh, ga } = simularPlacar(fHum, fAdv, rng);
    const relatorio = gerarRelatorioSimulacaoCampanhaHub(rng, prox.tipo, gh, ga);
    campanhaSimulacaoPendenteFinalizar = { prox, gh, ga, relatorio };
    mostrarOverlayResultadoSimulacaoCampanha(
      htmlRelatorioSimulacaoCampanha(
        relatorio,
        campanhaEstadoMemoria.selecaoId,
        prox.adversarioId,
        gh,
        ga,
        prox,
      ),
    );
    pintarCampanhaHub();
  } catch (e) {
    console.error(e);
    campanhaSimulacaoPendenteFinalizar = null;
    campanhaEventoAtualId = null;
    esconderOverlayResultadoSimulacaoCampanha();
    alert(String(e?.message ?? e));
  }
}

function entrarNoJogoCampanhaProximoEvento() {
  if (!campanhaEstadoMemoria) campanhaEstadoMemoria = carregarCampanhaAtiva();
  if (!campanhaEstadoMemoria || campanhaEstadoMemoria.convocadosIds.length !== 23) {
    alert("Defina a convocação de 23 jogadores no hub da campanha.");
    return;
  }
  const prox = proximoEventoPendente(campanhaEstadoMemoria.eventos);
  if (!prox) {
    alert("Não há próximo evento no calendário.");
    return;
  }
  if (prox.tipo === "copa_mundial") {
    iniciarCopa2030DaCampanha();
    return;
  }
  if (!prox.adversarioId) {
    alert("Não há próximo evento no calendário.");
    return;
  }
  // Desvio raro na campanha: queda de avião indo para amistoso (maior chance em viagens longas para OFC)
  const anoAtualIlha = campanhaEstadoMemoria.anoCalendario ?? ANO_BASE_CAMPANHA;
  if (
    prox.tipo === "amistoso" &&
    campanhaEstadoMemoria.ilhaUltimoAno !== anoAtualIlha &&
    typeof window.__qwertyFootballIniciarPlotTwist === "function"
  ) {
    const ehOfc = ["tah", "fij", "nzl", "png"].includes(prox.adversarioId);
    const chanceIlha = ehOfc ? 0.14 : 0.02;
    if (Math.random() < chanceIlha) {
      campanhaEstadoMemoria.ilhaUltimoAno = anoAtualIlha;
      salvarCampanhaAtiva(campanhaEstadoMemoria);
      window.__qwertyFootballIniciarPlotTwist("island", { retornoCampanha: true });
      return;
    }
  }
  campanhaEventoAtualId = prox.id;
  try {
    tipoModoJogo = "campanha";
    const { titulares, reservas } = montarTimeJogadorCampanhaParaPartida(campanhaEstadoMemoria);
    timeJogador = { titulares, reservas };
    timeCpu = elencoSelecaoCom12Reservas(prox.adversarioId);
    snapshotElencoLimpo();
    metaSelecaoJogador = selecaoPorId(campanhaEstadoMemoria.selecaoId);
    metaSelecaoCpu = selecaoPorId(prox.adversarioId);
    if (prox.tipo === "torneio_continental" || prox.tipo === "eliminatorias_copa") {
      aplicarRestricoesCopaNoElencoHumano();
    }
    aplicarCabecalhosPainelSelecoes();
    if (els.telaCampanha) {
      els.telaCampanha.setAttribute("hidden", "");
      els.telaCampanha.style.display = "none";
    }
    if (els.jogoRoot) {
      els.jogoRoot.removeAttribute("hidden");
      els.jogoRoot.style.removeProperty("display");
    }
    golsJogador = 0;
    golsCpu = 0;
    placarPenaltisPosDecisao = null;
    golsPorJogadorNaPartida.clear();
    fluxoForaDePartida = "pre_jogo";
    partidaAtiva = false;
    estadoGlobal = { minuto: 0, posseJogador: true, proximaZona: null };
    renderEscalacoes(null);
    atualizarPlacar();
    atualizarSubsHud();
    if (els.relogio) els.relogio.textContent = "0′";
    if (els.etapaTempo) els.etapaTempo.textContent = "—";
    if (els.log) els.log.innerHTML = "";
    setZonaVisual(null);
    atualizarBtnCentroRodada();
    sincronizarUiPausa();
    appendLog(
      `<strong>Campanha.</strong> ${prox.rotulo} — ajuste titulares e reservas (12 no banco) e use <strong>Iniciar partida</strong>.`,
    );
  } catch (e) {
    console.error(e);
    alert(String(e?.message ?? e));
    campanhaEventoAtualId = null;
  }
}

window.__qwertyFootballAoAbrirCampanha = function aoAbrirCampanha() {
  abrirTelaCampanhaMenuInicial();
  window.scrollTo(0, 0);
};

els.btnCampanhaContinuar?.addEventListener("click", () => {
  campanhaEstadoMemoria = carregarCampanhaAtiva();
  if (!campanhaEstadoMemoria) {
    abrirTelaCampanhaMenuInicial();
    return;
  }
  if (campanhaEstadoMemoria.convocadosIds.length === 23) {
    mostrarPassoCampanha("hub");
    pintarCampanhaHub();
  } else {
    campanhaConvocadosPendentes = new Set(campanhaEstadoMemoria.convocadosIds);
    mostrarPassoCampanha("convocacao");
    if (els.btnCampanhaVoltarHubConvoc) els.btnCampanhaVoltarHubConvoc.hidden = true;
    pintarCampanhaConvocacaoLista();
  }
});

els.btnCampanhaNova?.addEventListener("click", () => {
  if (haCampanhaSalva()) {
    const ok = window.confirm(
      "Isso apaga a campanha salva neste navegador e começa outra. Continuar?",
    );
    if (!ok) return;
    limparCampanhaAtiva();
    campanhaEstadoMemoria = null;
  }
  montarCardsSelecaoCampanha();
  mostrarPassoCampanha("selecao");
});

els.btnCampanhaVoltarInicio?.addEventListener("click", () => {
  if (els.telaCampanha) {
    els.telaCampanha.setAttribute("hidden", "");
    els.telaCampanha.style.display = "none";
  }
  if (els.telaInicio) {
    els.telaInicio.removeAttribute("hidden");
    els.telaInicio.style.removeProperty("display");
  }
});

els.btnCampanhaVoltarInicio2?.addEventListener("click", () => {
  mostrarPassoCampanha("inicio");
  const tem = haCampanhaSalva();
  if (els.btnCampanhaContinuar) els.btnCampanhaContinuar.hidden = !tem;
});

els.btnCampanhaConfirmarSelecao?.addEventListener("click", () => {
  if (!idSelecaoCampanhaPendente) return;
  try {
    campanhaEstadoMemoria = criarEstadoCampanhaNovo(idSelecaoCampanhaPendente, SELECOES.map((s) => s.id));
    campanhaConvocadosPendentes = new Set();
    mostrarPassoCampanha("convocacao");
    if (els.btnCampanhaVoltarHubConvoc) els.btnCampanhaVoltarHubConvoc.hidden = true;
    pintarCampanhaConvocacaoLista();
  } catch (e) {
    console.error(e);
    alert(String(e?.message ?? e));
  }
});

els.btnCampanhaConvocacaoAuto?.addEventListener("click", () => {
  if (!campanhaEstadoMemoria) return;
  const r = sugerirConvocacaoAutomatica23(campanhaEstadoMemoria.jogadores);
  if (!r.ok) {
    alert(r.msg);
    return;
  }
  campanhaConvocadosPendentes = new Set(r.ids);
  pintarCampanhaConvocacaoLista();
  atualizarUiConvocacaoContador();
});

els.btnCampanhaConfirmarConvocacao?.addEventListener("click", () => {
  if (!campanhaEstadoMemoria) return;
  const map = new Map(campanhaEstadoMemoria.jogadores.map((x) => [x.id, x]));
  const ids = [...campanhaConvocadosPendentes];
  const v = validarConvocacao23(ids, map);
  if (!v.ok) {
    alert(v.msg);
    return;
  }
  aplicarConvocacaoNoEstado(campanhaEstadoMemoria, ids);
  mostrarPassoCampanha("hub");
  pintarCampanhaHub();
});

els.btnCampanhaVoltarHubConvoc?.addEventListener("click", () => {
  mostrarPassoCampanha("hub");
  pintarCampanhaHub();
});

els.btnCampanhaJogarProximo?.addEventListener("click", () => {
  entrarNoJogoCampanhaProximoEvento();
});

els.btnCampanhaSimularProximo?.addEventListener("click", () => {
  simularProximoJogoCampanhaHub();
});

els.btnCampanhaCopa2030?.addEventListener("click", () => {
  if (els.btnCampanhaCopa2030?.disabled) return;
  iniciarCopa2030DaCampanha();
});

els.btnCampanhaRefazerConvocacao?.addEventListener("click", () => {
  if (!campanhaEstadoMemoria) return;
  campanhaConvocadosPendentes = new Set(campanhaEstadoMemoria.convocadosIds);
  mostrarPassoCampanha("convocacao");
  if (els.btnCampanhaVoltarHubConvoc) els.btnCampanhaVoltarHubConvoc.hidden = false;
  pintarCampanhaConvocacaoLista();
});

const vistasHubCampanha = /** @type {const} */ ([
  ["inicio", els.btnCampanhaVistaInicio],
  ["competicoes", els.btnCampanhaVistaCompeticoes],
  ["calendario", els.btnCampanhaVistaCalendario],
  ["campeoes", els.btnCampanhaVistaCampeoes],
  ["ranking", els.btnCampanhaVistaRanking],
]);
for (const [vista, btn] of vistasHubCampanha) {
  btn?.addEventListener("click", () => {
    definirVistaHubCampanha(
      /** @type {"inicio"|"competicoes"|"calendario"|"campeoes"|"ranking"} */ (vista),
    );
  });
}
els.campanhaHubCalAnoSelect?.addEventListener("change", () => pintarCampanhaHubCalendarioPane());
els.campanhaHubCampeoesAnoSelect?.addEventListener("change", () => pintarCampanhaHubCampeoesPane());
els.campanhaHubCampeoesCompSelect?.addEventListener("change", () => pintarCampanhaHubCampeoesPane());

els.btnCampanhaSimResultadoOk?.addEventListener("click", () => {
  confirmarSimulacaoCampanhaHubAplicarEFinalizar();
});

els.btnCampanhaHubVoltarMenu?.addEventListener("click", () => {
  if (campanhaSimulacaoPendenteFinalizar) {
    campanhaSimulacaoPendenteFinalizar = null;
    campanhaEventoAtualId = null;
    esconderOverlayResultadoSimulacaoCampanha();
  }
  tipoModoJogo = "amistoso";
  campanhaEventoAtualId = null;
  if (els.telaCampanha) {
    els.telaCampanha.setAttribute("hidden", "");
    els.telaCampanha.style.display = "none";
  }
  if (els.telaInicio) {
    els.telaInicio.removeAttribute("hidden");
    els.telaInicio.style.removeProperty("display");
  }
});

function entrarNoJogoComSelecoes() {
  if (!idSelecaoJogadorEscolhida || !idSelecaoCpuEscolhida) return;
  if (idSelecaoJogadorEscolhida === idSelecaoCpuEscolhida) return;
  try {
    tipoModoJogo = "amistoso";
    timeJogador = elencoSelecaoCom12Reservas(idSelecaoJogadorEscolhida);
    timeCpu = elencoSelecaoCom12Reservas(idSelecaoCpuEscolhida);
    snapshotElencoLimpo();
    metaSelecaoJogador = SELECOES.find((x) => x.id === idSelecaoJogadorEscolhida) ?? null;
    metaSelecaoCpu = SELECOES.find((x) => x.id === idSelecaoCpuEscolhida) ?? null;
    aplicarCabecalhosPainelSelecoes();
    if (els.telaAmistoso) {
      els.telaAmistoso.setAttribute("hidden", "");
      els.telaAmistoso.style.display = "none";
    }
    if (els.jogoRoot) {
      els.jogoRoot.removeAttribute("hidden");
      els.jogoRoot.style.removeProperty("display");
    }
    golsJogador = 0;
    golsCpu = 0;
    placarPenaltisPosDecisao = null;
    golsPorJogadorNaPartida.clear();
    partidaAtiva = false;
    jogoPausado = false;
    fluxoForaDePartida = "pre_jogo";
    precisaResolverLesaoHumano = false;
    aguardandoPausaPorExpulsaoHumana = false;
    substituicoesUsadas = 0;
    substituicoesCpuUsadas = 0;
    segundoTempoAutorizado = false;
    aguardandoSegundoTempo = false;
    resolveSegundoTempo = null;
    esconderUiIntervalo();
    estadoGlobal = { minuto: 0, posseJogador: true, proximaZona: null };
    renderEscalacoes(null);
    atualizarPlacar();
    atualizarSubsHud();
    if (els.relogio) els.relogio.textContent = "0′";
    if (els.etapaTempo) els.etapaTempo.textContent = "—";
    if (els.log) els.log.innerHTML = "";
    setZonaVisual(null);
    atualizarBtnCentroRodada();
    sincronizarUiPausa();
  } catch (err) {
    console.error(err);
    alert("Não foi possível iniciar o jogo. Veja o console (F12) para detalhes.");
  }
}

window.__qwertyFootballEntrarJogo = entrarNoJogoComSelecoes;

/** Chamado pelo script inline em index.html ao abrir a tela Amistoso (monta cartões e limpa escolha). */
window.__qwertyFootballAoAbrirAmistoso = function qwertyFootballAoAbrirAmistoso() {
  if (!els.amistosoCardsJogador || !els.amistosoCardsCpu) return;
  if (!amistosoCardsMontados) {
    montarCardsAmistoso();
    amistosoCardsMontados = true;
  }
  resetAmistosoUi();
  window.scrollTo(0, 0);
};

window.__qwertyFootballAoAbrirCopa = function qwertyFootballAoAbrirCopa() {
  tipoModoJogo = "amistoso";
  copaEstado = null;
  copaPartidaKnockout = false;
  resetFlagsProrrogacaoCopa();
  if (!els.copaCardsJogador) return;
  if (!copaCardsMontados) {
    montarCardsCopaSelecao();
    copaCardsMontados = true;
  }
  resetCopaUi();
  window.scrollTo(0, 0);
};

function sincronizarRadiosDificuldadeNaUi() {
  const cur = getDificuldadeSessao();
  document.querySelectorAll('input[name="qwerty-dificuldade"]').forEach((el) => {
    if (el instanceof HTMLInputElement) el.checked = el.value === cur;
  });
  const curTec = getTecladoVirtualModo();
  document.querySelectorAll('input[name="qwerty-teclado-virtual"]').forEach((el) => {
    if (el instanceof HTMLInputElement) el.checked = el.value === curTec;
  });
}

window.__qwertyFootballAoAbrirConfiguracoes = function aoAbrirConfiguracoes() {
  sincronizarRadiosDificuldadeNaUi();
  window.scrollTo(0, 0);
};

(function wireRadiosDificuldade() {
  document.querySelectorAll('input[name="qwerty-dificuldade"]').forEach((el) => {
    el.addEventListener("change", () => {
      if (el instanceof HTMLInputElement && el.checked) setDificuldadeSessao(el.value);
    });
  });
  document.querySelectorAll('input[name="qwerty-teclado-virtual"]').forEach((el) => {
    el.addEventListener("change", () => {
      if (el instanceof HTMLInputElement && el.checked) {
        setTecladoVirtualModo(el.value);
        qteTecladoVirtualForcadoNaSessao = null;
        sincronizarVisibilidadeTecladoVirtualQte();
      }
    });
  });
})();

window.__qwertyFootballAbrirTelaCarregarCopa = abrirTelaCarregarCopa;

(function sincronizarAmistosoSeJaVisivel() {
  const ami = document.getElementById("tela-amistoso");
  if (ami && !ami.hasAttribute("hidden") && !amistosoCardsMontados) {
    window.__qwertyFootballAoAbrirAmistoso();
  }
})();

(function sincronizarCopaSeJaVisivel() {
  const copa = document.getElementById("tela-copa");
  if (copa && !copa.hasAttribute("hidden") && !copaCardsMontados) {
    window.__qwertyFootballAoAbrirCopa();
  }
})();

els.btnCopaIrConvocacao?.addEventListener("click", () => {
  if (!idSelecaoCopaEscolhida) return;
  try {
    const ampliado = gerarPoolCampanha(idSelecaoCopaEscolhida);
    const nacionais = jogadoresNacionaisParaPoolCampanha(idSelecaoCopaEscolhida);
    copaElencoPool = [...ampliado, ...nacionais];
  } catch (e) {
    console.error(e);
    alert("Não foi possível carregar o elenco desta seleção.");
    return;
  }
  const auto = sugerirConvocacaoAutomatica23(copaElencoPool);
  copaConvocadosPendentesCopa = auto.ok ? new Set(auto.ids) : new Set();
  mostrarPassoCopa("convocacao");
  pintarCopaConvocacaoLista();
});

els.btnCopaConvocacaoAuto?.addEventListener("click", () => {
  if (!copaElencoPool.length) return;
  const r = sugerirConvocacaoAutomatica23(copaElencoPool);
  if (!r.ok) {
    alert(r.msg);
    return;
  }
  copaConvocadosPendentesCopa = new Set(r.ids);
  pintarCopaConvocacaoLista();
});

els.btnCopaVoltarSelecaoConvoc?.addEventListener("click", () => {
  mostrarPassoCopa("selecao");
});

els.btnCopaSortearGrupos?.addEventListener("click", () => {
  confirmarConvocacaoCopaEIniciarSorteio();
});

els.btnCopaProximoJogo?.addEventListener("click", () => {
  handleCopaProximoJogo();
});

els.btnCopaSimularProximoJogo?.addEventListener("click", () => {
  simularProximoJogoCopaNoHub();
});

els.btnCopaVerTabela?.addEventListener("click", () => {
  if (els.copaClassificacaoWrap) els.copaClassificacaoWrap.hidden = false;
  if (els.copaClassificacaoTodosWrap) els.copaClassificacaoTodosWrap.hidden = false;
  document.getElementById("copa-ancora-classificacao")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});

els.btnCopaVerArtilheiros?.addEventListener("click", () => {
  if (els.copaArtilheirosWrap) els.copaArtilheirosWrap.hidden = false;
  pintarArtilheirosCopa();
  document.getElementById("copa-ancora-artilheiros")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});

els.btnCopaVoltarInicioHub?.addEventListener("click", () => {
  voltarMenuPrincipalDaCopa();
});

els.btnCarregarCopaVoltar?.addEventListener("click", () => {
  fecharTelaCarregarCopa();
});

els.btnCopaSalvar?.addEventListener("click", () => {
  salvarProgressoCopaDaUi();
});

els.btnCentroRodada?.addEventListener("click", () => {
  if (resolveInicioProrrogacao) {
    const r = resolveInicioProrrogacao;
    resolveInicioProrrogacao = null;
    aguardandoInicioProrrogacao = false;
    esconderUiIntervalo();
    r();
    return;
  }
  if (resolveInicioEt2) {
    acrescimosET2 = sortearAcrescimosProrrogacao();
    const r = resolveInicioEt2;
    resolveInicioEt2 = null;
    aguardandoInicioEt2 = false;
    esconderUiIntervalo();
    r();
    return;
  }
  if (resolveSegundoTempo) {
    const r = resolveSegundoTempo;
    resolveSegundoTempo = null;
    aguardandoSegundoTempo = false;
    tentarSubstituicaoCpu();
    appendLog("2º tempo autorizado — o relógio volta a correr.");
    sincronizarUiPausa();
    atualizarBtnCentroRodada();
    r();
    return;
  }
  if (!partidaAtiva) {
    if (tipoModoJogo === "copa" && copaTransicaoHubPendente) {
      executarTransicaoCopaAposContinuar();
      return;
    }
    if (tipoModoJogo === "campanha" && fluxoForaDePartida === "pos_fim") {
      voltarAoHubCampanhaDesdeJogo();
      return;
    }
    if (fluxoForaDePartida === "pos_fim") {
      fluxoForaDePartida = "nova_prep";
      atualizarBtnCentroRodada();
      atualizarSubsHud();
      appendLog(
        "Ajuste a escalação se quiser e use <strong>Iniciar partida</strong> quando estiver pronto.",
      );
      return;
    }
    void iniciarPartida();
  }
});

function liberarPromessasPendentesDurantePartida() {
  if (resolveSegundoTempo) {
    const r = resolveSegundoTempo;
    resolveSegundoTempo = null;
    r();
  }
  aguardandoSegundoTempo = false;
  if (resolveInicioProrrogacao) {
    const r = resolveInicioProrrogacao;
    resolveInicioProrrogacao = null;
    r();
  }
  aguardandoInicioProrrogacao = false;
  if (resolveInicioEt2) {
    const r = resolveInicioEt2;
    resolveInicioEt2 = null;
    r();
  }
  aguardandoInicioEt2 = false;
}

function abortarPartidaEVoltarAoMenu() {
  partidaAtiva = false;
  liberarPromessasPendentesDurantePartida();
  if (cancelarDisputaPenaltisAtual) cancelarDisputaPenaltisAtual();
  fecharModalLance();
  if (els.golOverlay) els.golOverlay.hidden = true;
  esconderPopupFimDeJogo();
  if (els.penaltisResultadoOverlay) els.penaltisResultadoOverlay.hidden = true;
  esconderHudDisputaPenaltis();
  if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = true;
  if (els.copaPenaltisConfirmar) els.copaPenaltisConfirmar.onclick = null;
  esconderUiIntervalo();
  jogoPausado = false;
  precisaResolverLesaoHumano = false;
  aguardandoPausaPorExpulsaoHumana = false;
  tempoAnimando = false;
  disputaPenaltisInterrompidaPorMenu = false;
  liberarEsperaQtePenaltis = null;
  resolverPopupPenaltisPendente = null;
  resolverEscolhaCobradorPenaltis = null;
  if (tipoModoJogo === "campanha") {
    if (!campanhaEstadoMemoria) campanhaEstadoMemoria = carregarCampanhaAtiva();
    if (campanhaEstadoMemoria) {
      sincronizarPoolCampanhaComElencoPosPartida(campanhaEstadoMemoria);
      salvarCampanhaAtiva(campanhaEstadoMemoria);
    }
    campanhaEventoAtualId = null;
    voltarAoHubCampanhaDesdeJogo();
    return;
  }
  aplicarVoltaMenuPrincipalJogo();
}

function aplicarVoltaMenuPrincipalJogo() {
  limparSelecaoSub();
  esconderPopupFimDeJogo();
  copaTransicaoHubPendente = null;
  if (tipoModoJogo === "copa") {
    copaEstado = null;
    tipoModoJogo = "amistoso";
    copaPartidaKnockout = false;
    resetFlagsProrrogacaoCopa();
    if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = true;
    esconderHudDisputaPenaltis();
  } else if (tipoModoJogo === "campanha") {
    tipoModoJogo = "amistoso";
    campanhaEventoAtualId = null;
  }
  if (els.telaCampanha) {
    els.telaCampanha.setAttribute("hidden", "");
    els.telaCampanha.style.display = "none";
  }
  if (els.telaAmistoso) {
    els.telaAmistoso.setAttribute("hidden", "");
    els.telaAmistoso.style.display = "none";
  }
  if (els.jogoRoot) {
    els.jogoRoot.setAttribute("hidden", "");
    els.jogoRoot.style.display = "none";
  }
  if (els.telaInicio) {
    els.telaInicio.removeAttribute("hidden");
    els.telaInicio.style.removeProperty("display");
  }
  jogoPausado = false;
  precisaResolverLesaoHumano = false;
  aguardandoPausaPorExpulsaoHumana = false;
  fluxoForaDePartida = "pre_jogo";
  if (els.pausePanel) els.pausePanel.hidden = true;
  sincronizarUiPausa();
}

function voltarAoMenuPrincipalDoJogo() {
  if (partidaAtiva) return;
  if (tipoModoJogo === "campanha") {
    voltarAoHubCampanhaDesdeJogo();
    return;
  }
  aplicarVoltaMenuPrincipalJogo();
}

els.btnVoltarMenuJogo?.addEventListener("click", () => {
  if (partidaAtiva) {
    const ok = window.confirm(
      "Sair da partida agora? O progresso desta partida será perdido.",
    );
    if (!ok) return;
    abortarPartidaEVoltarAoMenu();
    return;
  }
  voltarAoMenuPrincipalDoJogo();
});

function alternarPausaPorTecla() {
  if (jogoPausado) {
    if (partidaAtiva && precisaResolverLesaoHumano && temTitularLesionadoHumano()) {
      alert("Substitua o titular lesionado antes de sair da pausa.");
      return;
    }
    jogoPausado = false;
    sincronizarUiPausa();
    return;
  }
  const penaltisResAberto = els.penaltisResultadoOverlay && !els.penaltisResultadoOverlay.hidden;
  if (
    !partidaAtiva ||
    !els.dueloOverlay.hidden ||
    aguardandoSegundoTempo ||
    !els.golOverlay.hidden ||
    penaltisResAberto ||
    (els.fimJogoOverlay && !els.fimJogoOverlay.hidden)
  ) {
    return;
  }
  jogoPausado = true;
  pintarEstatisticasPausa();
  sincronizarUiPausa();
}

els.btnPausa?.addEventListener("click", () => {
  jogoPausado = true;
  pintarEstatisticasPausa();
  sincronizarUiPausa();
});

els.btnContinuarPausa?.addEventListener("click", () => {
  if (partidaAtiva && precisaResolverLesaoHumano && temTitularLesionadoHumano()) {
    alert("Substitua o titular lesionado antes de continuar.");
    return;
  }
  jogoPausado = false;
  sincronizarUiPausa();
});

window.addEventListener("keydown", (e) => {
  if (e.code !== "Escape") return;
  if (!partidaAtiva) return;
  const dueloAberto = els.dueloOverlay && !els.dueloOverlay.hidden;
  const golAberto = els.golOverlay && !els.golOverlay.hidden;
  const penaltisResAberto = els.penaltisResultadoOverlay && !els.penaltisResultadoOverlay.hidden;
  const fimJogoAberto = els.fimJogoOverlay && !els.fimJogoOverlay.hidden;
  if (
    !jogoPausado &&
    (dueloAberto || aguardandoSegundoTempo || golAberto || penaltisResAberto || fimJogoAberto)
  ) {
    return;
  }
  e.preventDefault();
  alternarPausaPorTecla();
}, true);

function abrirModalLance(lance) {
  limparTransicaoResumoCampo();
  ctx = {
    minuto: lance.minuto,
    zona: lance.zona,
    jogador: lance.jogador,
    adversario: lance.adversario,
    jogadorComBola: lance.jogadorComBola,
    venceuPrim: false,
    tipoGol: null,
    forwardChute: null,
    goleiroDefesa: null,
    linhasResultado: [],
    _teveGol: false,
    golParaJogador: false,
    penaltiPorFaltaCpu: false,
    finalizacaoEhPenalti: false,
  };

  els.dueloOverlay.hidden = false;
  els.dueloTitulo.textContent = "Lance importante";
  const ctxo = textoContextoPrimario(
    {
      zona: lance.zona,
      jogador: lance.jogador,
      adversario: lance.adversario,
      jogadorComBola: lance.jogadorComBola,
    },
    spanNomeJogador,
  );
  els.dueloTexto.innerHTML = `<strong>${formatMinuto(lance.minuto)}</strong> — ${ctxo}`;
  els.dueloDetalhe.innerHTML = `${spanNomeJogador(lance.jogador)} (${sigla(lance.jogador.posicao)}) × ${spanNomeJogador(lance.adversario)} (${sigla(lance.adversario.posicao)})`;
  pintarDueloRpgPrimario(lance.jogador, lance.adversario, lance.jogadorComBola);
  setZonaVisual(lance.zona);
  renderEscalacoes({ jogador: lance.jogador.id, adversario: lance.adversario.id });
  sincronizarUiPausa();

  mostrarFaseModal("campo_pre_qte");
  const metCampo = metricasDuelo(ctx.jogador, ctx.adversario, ctx.jogadorComBola);
  const letraParamsCampo = parametrosLetraDificuldade(metCampo.ratio);
  els.qteDica.textContent = `Você tem ${fmtSegundosExatos(letraParamsCampo.tempoLimiteMs)} s para pressionar a tecla certa.`;

  ctx.iniciarQteCampo = () => {
    mostrarFaseModal("qte_campo");
    iniciarQteLetra(letraParamsCampo, (outcome) => {
      const acertou = outcome.acertou;
      const teclaErrada = outcome.falhaPorTeclaErrada === true;
      aplicarCansacoDueloCampo(ctx.jogador, ctx.adversario, ctx.jogadorComBola);
      registrarResultadoDuelo(ctx.jogador, ctx.adversario, acertou, ctx.jogadorComBola);
      ctx.venceuPrim = acertou;
      ctx.penaltiPorFaltaCpu = false;
      ctx.linhasResultado = [];
      ctx.linhasResultado.push(
        textoContextoPrimario(
          {
            zona: ctx.zona,
            jogador: ctx.jogador,
            adversario: ctx.adversario,
            jogadorComBola: ctx.jogadorComBola,
          },
          spanNomeJogador,
        ),
      );
      ctx.linhasResultado.push(
        textoResultadoPrimario(
          {
            zona: ctx.zona,
            jogador: ctx.jogador,
            adversario: ctx.adversario,
            venceu: acertou,
            jogadorComBola: ctx.jogadorComBola,
          },
          spanNomeJogador,
        ),
      );

      let tipo = tipoFinalizacaoGoleiro(ctx.zona, acertou);
      /** Pênalti de verdade (falta na área); não confundir com finalização normal pós-duelo. */
      let penaltiMarcadoFaltaDefensorHumano = false;

      if (!acertou && teclaErrada) {
        ctx.linhasResultado.push(...aplicarFaltaNoJogador(ctx.jogador));
        ctx.linhasResultado.push(...tentarLesaoJogadorFaltado(ctx.adversario));
        const adversarioLinhaFrente =
          ctx.adversario.posicao === POSITIONS.ATACANTE ||
          ctx.adversario.posicao === POSITIONS.MEIA;
        const penaltiZagDefensorFaltaEmAtaque =
          ctx.jogador.posicao === POSITIONS.ZAGUEIRO &&
          adversarioLinhaFrente &&
          ctx.zona === ZONES.DEFESA_JOGADOR &&
          !ctx.jogadorComBola;
        if (penaltiZagDefensorFaltaEmAtaque) {
          if (arbitroMarcaPenaltiNaArea(arbitroPartidaAtual)) {
            penaltiMarcadoFaltaDefensorHumano = true;
            ctx.linhasResultado.push(textoPenaltiMarcadoPorFalta(ctx.jogador, spanNomeJogador));
          } else {
            const nomeArb = arbitroPartidaAtual ? arbitroPartidaAtual.nome : "O árbitro";
            ctx.linhasResultado.push(
              `${nomeArb} manda o jogo seguir! Nada de pênalti na área.`,
            );
            if (tipo === "cpu_chuta") tipo = null;
          }
        } else if (tipo === "cpu_chuta") {
          tipo = null;
        }
      } else if (acertou && Math.random() < probFaltaCpuComArbitro(arbitroPartidaAtual)) {
        ctx.linhasResultado.push(...aplicarFaltaNoJogador(ctx.adversario));
        ctx.linhasResultado.push(...tentarLesaoJogadorFaltado(ctx.jogador));
        const humanoLinhaFrente =
          ctx.jogador.posicao === POSITIONS.ATACANTE || ctx.jogador.posicao === POSITIONS.MEIA;
        const penaltiZagCpuNoSeuAta =
          ctx.adversario.posicao === POSITIONS.ZAGUEIRO &&
          humanoLinhaFrente &&
          ctx.zona === ZONES.ATAQUE_JOGADOR &&
          ctx.jogadorComBola;
        if (penaltiZagCpuNoSeuAta) {
          if (arbitroMarcaPenaltiNaArea(arbitroPartidaAtual)) {
            ctx.penaltiPorFaltaCpu = true;
            ctx.linhasResultado.push(textoPenaltiMarcadoPorFalta(ctx.adversario, spanNomeJogador));
            if (!tipo) tipo = "jogador_chuta";
          } else {
            const nomeArb = arbitroPartidaAtual ? arbitroPartidaAtual.nome : "O árbitro";
            ctx.linhasResultado.push(
              `A torcida reclama, mas ${nomeArb} não marca o pênalti!`,
            );
          }
        }
      }

      ctx.finalizacaoEhPenalti =
        penaltiMarcadoFaltaDefensorHumano || ctx.penaltiPorFaltaCpu;

      if (tipo) {
        ctx.tipoGol = tipo;
        const chuteJogador = tipo === "jogador_chuta";
        if (chuteJogador) {
          ctx.forwardChute = ctx.penaltiPorFaltaCpu
            ? sortearAtacanteTitular(timeJogador.titulares) ?? ctx.jogador
            : ctx.jogador;
          ctx.goleiroDefesa = sortearGoleiro(timeCpu.titulares);
        } else {
          ctx.forwardChute = ctx.adversario;
          ctx.goleiroDefesa = sortearGoleiro(timeJogador.titulares);
        }
        if (!ctx.goleiroDefesa) {
          encerrarComErro("Sem goleiro titular para o duelo na área.");
          return;
        }

        const penalti = ctx.finalizacaoEhPenalti;
        if (penalti) {
          limparTransicaoResumoCampo();
        } else {
          pintarTransicaoResumoCampo([...ctx.linhasResultado]);
        }
        ctx.linhasResultado.push(textoTransicaoGoleiro(chuteJogador, { penalti }));
        els.dueloTitulo.textContent = penalti ? "Pênalti" : "Finalização";
        if (els.modalDuelo) {
          els.modalDuelo.classList.toggle("modal-duelo--penalti-compacto", Boolean(penalti));
        }
        if (penalti) {
          els.transicaoTexto.hidden = true;
          els.transicaoTexto.textContent = "";
        } else {
          els.transicaoTexto.hidden = false;
          els.transicaoTexto.textContent = textoTransicaoGoleiro(chuteJogador, { penalti });
        }
        els.transicaoPar.innerHTML = chuteJogador
          ? `${spanNomeJogador(ctx.forwardChute)} × ${spanNomeJogador(ctx.goleiroDefesa)}`
          : `${spanNomeJogador(ctx.goleiroDefesa)} × ${spanNomeJogador(ctx.forwardChute)}`;
        els.btnEncararGoleiro.textContent = chuteJogador ? "Encarar o goleiro" : "Defender";

        renderEscalacoes({
          jogador: chuteJogador ? ctx.forwardChute.id : ctx.goleiroDefesa.id,
          adversario: chuteJogador ? ctx.goleiroDefesa.id : ctx.forwardChute.id,
        });
        pintarDueloRpgGoleiro(ctx.forwardChute, ctx.goleiroDefesa, chuteJogador, penalti);
        mostrarFaseModal("transicao");
        return;
      }

      const nz = proximaZonaEPosse(ctx.zona, acertou, ctx.jogadorComBola);
      estadoGlobal.posseJogador = nz.posseJogador;
      estadoGlobal.proximaZona = nz.proximaZona;
      mostrarResultadoFinal(false, false);
    });
  };

  requestAnimationFrame(() => {
    els.btnIniciarDueloCampo.focus();
  });
}

function fecharModalLance() {
  if (cancelarInputQte) cancelarInputQte();
  limparTransicaoResumoCampo();
  if (els.modalDuelo) els.modalDuelo.classList.remove("modal-duelo--penalti-compacto");
  if (els.transicaoTexto) els.transicaoTexto.hidden = false;
  els.dueloOverlay.hidden = true;
  els.dueloRpgStrip.hidden = true;
  els.dueloRpgStrip.innerHTML = "";
  mostrarFaseModal("reset");
  pararQte();
  ctx = null;
  sincronizarUiPausa();
}

function iniciarQteGoleiro() {
  if (!ctx || !ctx.tipoGol) return;
  mostrarFaseModal("qte");
  const chuteJogador = ctx.tipoGol === "jogador_chuta";
  const penalti = ctx.finalizacaoEhPenalti === true;
  pintarDueloRpgGoleiro(ctx.forwardChute, ctx.goleiroDefesa, chuteJogador, penalti);
  let eu;
  let ele;
  let comBola;
  if (chuteJogador) {
    eu = ctx.forwardChute;
    ele = ctx.goleiroDefesa;
    comBola = true;
  } else {
    eu = ctx.goleiroDefesa;
    ele = ctx.forwardChute;
    comBola = false;
  }
  const met = metricasDuelo(eu, ele, comBola);

  /** @param {QteLetraOutcome} outcome */
  function aoFimGoleiro(outcome) {
    const acertou = outcome.acertou;
    if (!penalti) {
      aplicarCansacoDueloGoleiro(ctx.forwardChute, ctx.goleiroDefesa);
    }
    registrarResultadoDuelo(eu, ele, acertou, comBola);
    const fmt = spanNomeJogador;
    const pBase = {
      chuteJogador,
      penalti,
      atacante: ctx.forwardChute,
      goleiro: ctx.goleiroDefesa,
    };
    const erraAposVencerGoleiro = (atacante) =>
      Math.random() <
      chanceErrarFinalizacaoAposVencerGoleiro(atacante.ataque, penalti);

    let teveGol = false;

    if (chuteJogador && acertou) {
      if (erraAposVencerGoleiro(ctx.forwardChute)) {
        ctx.linhasResultado.push(textoChuteParaForaAposDuelo(ctx.forwardChute, fmt));
        ctx.golParaJogador = false;
        estadoGlobal.posseJogador = false;
      } else {
        ctx.linhasResultado.push(textoDueloGoleiro({ ...pBase, venceu: true }, fmt));
        golsJogador++;
        registrarGolMarcadoNaPartida(ctx.forwardChute);
        teveGol = true;
        ctx.golParaJogador = true;
        estadoGlobal.posseJogador = false;
        if (tipoModoJogo === "copa" && copaEstado && metaSelecaoJogador) {
          registrarGolArtilheiroCopa(metaSelecaoJogador.id, ctx.forwardChute.nome);
        }
      }
    } else if (chuteJogador && !acertou) {
      ctx.linhasResultado.push(textoDueloGoleiro({ ...pBase, venceu: false }, fmt));
      ctx.golParaJogador = false;
      estadoGlobal.posseJogador = false;
    } else if (!chuteJogador && acertou) {
      ctx.linhasResultado.push(textoDueloGoleiro({ ...pBase, venceu: true }, fmt));
      ctx.golParaJogador = false;
      estadoGlobal.posseJogador = true;
    } else {
      if (erraAposVencerGoleiro(ctx.forwardChute)) {
        ctx.linhasResultado.push(textoChuteParaForaAposDuelo(ctx.forwardChute, fmt));
        ctx.golParaJogador = false;
        estadoGlobal.posseJogador = true;
      } else {
        ctx.linhasResultado.push(textoDueloGoleiro({ ...pBase, venceu: false }, fmt));
        golsCpu++;
        registrarGolMarcadoNaPartida(ctx.forwardChute);
        teveGol = true;
        ctx.golParaJogador = false;
        estadoGlobal.posseJogador = true;
        if (tipoModoJogo === "copa" && copaEstado && metaSelecaoCpu) {
          registrarGolArtilheiroCopa(metaSelecaoCpu.id, ctx.forwardChute.nome);
        }
      }
    }

    estadoGlobal.proximaZona = ZONES.MEIO_CAMPO;
    mostrarResultadoFinal(teveGol, ctx.golParaJogador);
  }

  const nLetras = penalti
    ? chuteJogador
      ? 1
      : 3
    : chuteJogador
      ? 3
      : 2;
  const seq = Array.from({ length: nLetras }, () => parametrosLetraDificuldade(met.ratio));
  const msPorLetra = seq.reduce((a, pr) => a + pr.tempoLimiteMs, 0) / nLetras;
  /** @type {Record<number, string>} */
  const porExtenso = { 1: "uma", 2: "duas", 3: "três", 4: "quatro" };
  const alvo = porExtenso[nLetras];
  const prefix = penalti ? "Pênalti — " : "";
  const tempoHint = fmtSegundosExatos(msPorLetra);
  els.qteDica.textContent =
    nLetras === 1
      ? `${prefix}Acerte ${alvo} letra (${tempoHint} s).`
      : `${prefix}Acerte ${alvo} letras seguidas (${tempoHint} s por letra).`;
  iniciarQteLetraSequencia(seq, aoFimGoleiro);
}

/**
 * @param {boolean} teveGol
 * @param {boolean} golParaJogador
 */
function mostrarResultadoFinal(teveGol, golParaJogador) {
  if (!ctx) return;
  ctx._teveGol = teveGol;
  ctx.golParaJogador = golParaJogador;
  atualizarPlacar();
  els.dueloRpgStrip.hidden = true;
  let destaque = { jogador: ctx.jogador?.id, adversario: ctx.adversario?.id };
  if (ctx.tipoGol && ctx.forwardChute && ctx.goleiroDefesa) {
    const chuteJogador = ctx.tipoGol === "jogador_chuta";
    destaque = {
      jogador: chuteJogador ? ctx.forwardChute.id : ctx.goleiroDefesa.id,
      adversario: chuteJogador ? ctx.goleiroDefesa.id : ctx.forwardChute.id,
    };
  }
  renderEscalacoes(destaque);
  mostrarFaseModal("resultado");
  els.resultadoTexto.innerHTML = ctx.linhasResultado.map((t) => `<p>${t}</p>`).join("");
}

function encerrarComErro(msg) {
  appendLog(msg);
  fecharModalLance();
  encerrarPartida();
}

els.btnIniciarDueloCampo?.addEventListener("click", () => {
  const fn = ctx?.iniciarQteCampo;
  if (!fn) return;
  ctx.iniciarQteCampo = null;
  fn();
});

els.btnEncararGoleiro?.addEventListener("click", () => {
  iniciarQteGoleiro();
});

els.btnFecharLance?.addEventListener("click", async () => {
  const golParaJogador = ctx?.golParaJogador === true;
  const teveGol = ctx?._teveGol === true;
  const minutoLance = ctx?.minuto ?? estadoGlobal.minuto;
  const blocos = ctx?.linhasResultado ?? [];
  const resumo = blocos.map(htmlParaTextoLog).filter(Boolean).join(" ");

  appendLog(`<strong>${formatMinuto(minutoLance)}</strong> — ${resumo || "Lance concluído."}`);

  fecharModalLance();
  renderEscalacoes(null);
  substituirLesionadosTitularCpu();

  if (tentarEncerrarPartidaPorMinimoJogadoresEmCampo()) return;

  if (teveGol) {
    mostrarPopupGol(golParaJogador);
    return;
  }

  if (temTitularLesionadoHumano()) {
    bloquearPorLesaoHumanoAposLance();
    return;
  }

  await continuarRodadaAposLance();
});

function textoPlacarFinalPartida() {
  const j = metaSelecaoJogador?.sigla ?? "";
  const c = metaSelecaoCpu?.sigla ?? "";
  let t = j && c ? `${j} ${golsJogador} × ${golsCpu} ${c}` : `${golsJogador} × ${golsCpu}`;
  if (placarPenaltisPosDecisao) {
    const { jogador: ph, cpu: pc } = placarPenaltisPosDecisao;
    t += ` (${ph} × ${pc})`;
  }
  return t;
}

function mostrarPopupFimDeJogo() {
  if (!els.fimJogoOverlay) return;
  if (els.fimJogoTitulo) els.fimJogoTitulo.textContent = "Fim de jogo!";
  if (els.fimJogoPlacar) els.fimJogoPlacar.textContent = textoPlacarFinalPartida();
  els.fimJogoOverlay.hidden = false;
  sincronizarUiPausa();
}

function esconderPopupFimDeJogo() {
  if (els.fimJogoOverlay) els.fimJogoOverlay.hidden = true;
  sincronizarUiPausa();
}

function mostrarPopupGol(golAFavor) {
  els.golOverlay.hidden = false;
  sincronizarUiPausa();
  if (golAFavor) {
    els.golTitulo.textContent = "GOL!";
    els.golSub.textContent = "A torcida explode — seu time marca.";
  } else {
    els.golTitulo.textContent = "GOL DO ADVERSÁRIO";
    els.golSub.textContent = "O adversário converte e muda o placar.";
  }
}

els.btnFimJogoOk?.addEventListener("click", () => {
  esconderPopupFimDeJogo();
  if (tipoModoJogo === "campanha" && fluxoForaDePartida === "pos_fim") {
    voltarAoHubCampanhaDesdeJogo();
  } else if (tipoModoJogo === "galaxia" && fluxoForaDePartida === "pos_fim") {
    if (typeof window.__qwertyFootballFinalizarJogoGalaxia === "function") {
      window.__qwertyFootballFinalizarJogoGalaxia();
    }
  }
});

els.btnGolOk?.addEventListener("click", async () => {
  els.golOverlay.hidden = true;
  sincronizarUiPausa();
  substituirLesionadosTitularCpu();
  if (tentarEncerrarPartidaPorMinimoJogadoresEmCampo()) return;
  if (temTitularLesionadoHumano()) {
    bloquearPorLesaoHumanoAposLance();
    return;
  }
  await continuarRodadaAposLance();
});

function aplicarPausaPorExpulsaoHumanaSeMarcada() {
  if (!aguardandoPausaPorExpulsaoHumana) return;
  aguardandoPausaPorExpulsaoHumana = false;
  jogoPausado = true;
  pintarEstatisticasPausa();
  sincronizarUiPausa();
  appendLog(
    "<strong>Expulsão.</strong> O jogo pausou — ajuste a escalação se quiser e use <strong>Continuar</strong> na pausa quando estiver pronto.",
  );
}

async function continuarRodadaAposLance() {
  aplicarPausaPorExpulsaoHumanaSeMarcada();
  tentarSubstituicaoCpu();
  const de = estadoGlobal.minuto;
  const salto = proximoIntervaloMinutos();
  const prox = de + salto;
  const fim = minutoFimJogo();
  if (prox > fim) {
    /* Salto sorteado (até +10 min) pode estourar o último minuto (ex.: acréscimos).
     * Animar até o fim evita “pulo” direto do relógio para o apito após o lance. */
    if (de < fim) {
      await animarTempoJogo(de, fim);
    }
    if (!partidaAtiva) return;
    estadoGlobal.minuto = fim;
    els.relogio.textContent = formatMinuto(fim);
    els.etapaTempo.textContent = "Fim";
    const fimReg = minutoFimSegundoTempoRegulamentar();
    const empate = golsJogador === golsCpu;
    if (
      tipoModoJogo === "copa" &&
      copaPartidaKnockout &&
      !copaProrrogaAtiva &&
      fim === fimReg &&
      empate
    ) {
      tempoAnimando = false;
      await aguardarInicioProrrogacao();
      if (!partidaAtiva) return;
      iniciarProrrogacaoAposClique();
      appendLog("1.º tempo da prorrogação (15 min).");
      const saltoP = proximoIntervaloMinutos();
      const teto = minutoFimJogo();
      await animarTempoJogo(fim, Math.min(fim + saltoP, teto));
      if (!partidaAtiva) return;
      estadoGlobal.minuto = Math.min(fim + saltoP, teto);
      dispararLance();
      return;
    }
    if (
      tipoModoJogo === "copa" &&
      copaPartidaKnockout &&
      copaProrrogaAtiva &&
      copaEtExtra === 1 &&
      fim === minutoFimPrimeiroTempoProrrogacao() &&
      empate
    ) {
      tempoAnimando = false;
      await aguardarInicioEt2();
      if (!partidaAtiva) return;
      copaEtExtra = 2;
      copaEt2Liberado = true;
      aguardandoInicioEt2 = false;
      esconderUiIntervalo();
      els.relogio.textContent = formatMinuto(fim);
      els.etapaTempo.textContent = labelEtapa(fim);
      appendLog("2.º tempo da prorrogação (15 min).");
      const saltoEt2 = proximoIntervaloMinutos();
      const tetoEt2 = minutoFimJogo();
      await animarTempoJogo(fim, Math.min(fim + saltoEt2, tetoEt2));
      if (!partidaAtiva) return;
      estadoGlobal.minuto = Math.min(fim + saltoEt2, tetoEt2);
      dispararLance();
      return;
    }
    if (
      tipoModoJogo === "copa" &&
      copaPartidaKnockout &&
      copaProrrogaAtiva &&
      copaEtExtra === 2 &&
      empate
    ) {
      tempoAnimando = false;
      try {
        const humGanhou = await executarDisputaPenaltis();
        await tratarFimPartidaCopaKnockout(humGanhou);
      } catch (e) {
        if (e && /** @type {Error} */ (e).message === "ABANDONO_MENU") return;
        console.error(e);
        encerrarPartida();
      }
      return;
    }
    encerrarPartida();
    return;
  }
  await animarTempoJogo(de, prox);
  if (!partidaAtiva) return;
  estadoGlobal.minuto = prox;
  await tentarDispararEventoAleatorioNaPartida();
  if (!partidaAtiva) return;
  dispararLance();
}

function aplicarDeltaAtributosElenco(time, dAtq, dDef) {
  if (!time || (!dAtq && !dDef)) return;
  for (const j of [...(time.titulares ?? []), ...(time.reservas ?? [])]) {
    if (dAtq) j.ataque = Math.max(ATTR_MIN, Math.min(ATTR_MAX, j.ataque + dAtq));
    if (dDef) j.defesa = Math.max(ATTR_MIN, Math.min(ATTR_MAX, j.defesa + dDef));
  }
}

/**
 * Aplica os efeitos reais do evento na partida ativa e devolve chips extras (ex.: nome do novo árbitro).
 * @param {import('./random-events.js').EventoAleatorioDef} ev
 * @param {boolean} somentePreview
 */
function aplicarEfeitosEventoAleatorioNaPartida(ev, somentePreview = false) {
  const chips = descreverEfeitosEventoAleatorio(ev);
  if (somentePreview) return chips;
  const ef = ev.efeito;
  if (ef.acrescimos) {
    if (estadoGlobal.minuto <= 45 + acrescimosPrimeiroTempo) {
      acrescimosPrimeiroTempo += ef.acrescimos;
    } else {
      acrescimosSegundoTempo += ef.acrescimos;
    }
  }
  const dAtqJ = (ef.ataqueAmbos ?? 0) + (ef.ataqueJogador ?? 0);
  const dDefJ = (ef.defesaAmbos ?? 0) + (ef.defesaJogador ?? 0);
  const dAtqC = (ef.ataqueAmbos ?? 0) + (ef.ataqueCpu ?? 0);
  const dDefC = (ef.defesaAmbos ?? 0) + (ef.defesaCpu ?? 0);
  aplicarDeltaAtributosElenco(timeJogador, dAtqJ, dDefJ);
  aplicarDeltaAtributosElenco(timeCpu, dAtqC, dDefC);
  if (dAtqJ || dDefJ || dAtqC || dDefC) {
    renderEscalacoes(null);
  }
  if (ef.trocarArbitro) {
    const atualId = arbitroPartidaAtual?.id;
    let novo = sortearArbitroParaPartida(metaSelecaoJogador?.iso, metaSelecaoCpu?.iso);
    if (novo.id === atualId) {
      novo = ARBITROS.find((a) => a.id !== atualId) ?? novo;
    }
    arbitroPartidaAtual = novo;
    atualizarHudArbitro();
    chips.push(`Novo árbitro: ${novo.nome} (${novo.estilo})`);
  }
  return chips;
}

/**
 * Exibe o modal de evento aleatório e aguarda o clique em Continuar.
 * @param {import('./random-events.js').EventoAleatorioDef} ev
 * @param {{ minuto?: number, preview?: boolean }} [opts]
 */
function mostrarModalEventoAleatorio(ev, opts = {}) {
  const ov = document.getElementById("evento-aleatorio-overlay");
  const cat = document.getElementById("evento-aleatorio-cat");
  const minEl = document.getElementById("evento-aleatorio-minuto");
  const ico = document.getElementById("evento-aleatorio-icone");
  const tit = document.getElementById("evento-aleatorio-titulo");
  const desc = document.getElementById("evento-aleatorio-desc");
  const efWrap = document.getElementById("evento-aleatorio-efeitos");
  const btnOk = document.getElementById("btn-evento-aleatorio-ok");
  if (!ov || !btnOk) return Promise.resolve();

  const chips = aplicarEfeitosEventoAleatorioNaPartida(ev, Boolean(opts.preview));
  if (cat) {
    cat.textContent = `${CATEGORIA_EVENTO_LABEL[ev.categoria]} · ${RARIDADE_EVENTO_LABEL[ev.raridade]}`;
  }
  if (minEl) {
    minEl.textContent = opts.preview ? "PREVIEW" : `${opts.minuto ?? estadoGlobal.minuto}′`;
  }
  if (ico) ico.textContent = ev.icone;
  if (tit) tit.textContent = ev.titulo;
  if (desc) desc.textContent = ev.descricao;
  if (efWrap) {
    efWrap.replaceChildren();
    for (const c of chips) {
      const sp = document.createElement("span");
      sp.className = "evento-efeito-chip";
      sp.textContent = c;
      efWrap.appendChild(sp);
    }
  }
  if (!opts.preview) {
    appendLog(
      `<strong>${ev.icone} ${ev.titulo}</strong> (${chips.join(" · ")})`,
    );
  }
  ov.hidden = false;
  return new Promise((resolve) => {
    const onOk = () => {
      btnOk.removeEventListener("click", onOk);
      ov.hidden = true;
      resolve();
    };
    btnOk.addEventListener("click", onOk);
  });
}

async function tentarDispararEventoAleatorioNaPartida() {
  if (eventoAleatorioDisparadoNaPartida) return false;
  if (eventoAleatorioForcadoProximoJogo) {
    const ev = eventoAleatorioForcadoProximoJogo;
    eventoAleatorioForcadoProximoJogo = null;
    eventoAleatorioDisparadoNaPartida = true;
    await mostrarModalEventoAleatorio(ev, { minuto: estadoGlobal.minuto, preview: false });
    return true;
  }
  if (estadoGlobal.minuto < 6 || estadoGlobal.minuto > 84) return false;
  if (Math.random() >= PROB_EVENTO_ALEATORIO_POR_LANCE) return false;
  eventoAleatorioDisparadoNaPartida = true;
  const ev = sortearEventoAleatorio();
  registrarEventoAleatorioVisto(ev.id);
  await mostrarModalEventoAleatorio(ev, { minuto: estadoGlobal.minuto, preview: false });
  return true;
}

function dispararLance() {
  if (!partidaAtiva) return;
  if (eventoAleatorioForcadoProximoJogo) {
    const ev = eventoAleatorioForcadoProximoJogo;
    eventoAleatorioForcadoProximoJogo = null;
    eventoAleatorioDisparadoNaPartida = true;
    mostrarModalEventoAleatorio(ev, { minuto: estadoGlobal.minuto, preview: false }).then(() => {
      if (partidaAtiva) dispararLance();
    });
    return;
  }
  if (partidaAtiva && temTitularLesionadoHumano()) {
    jogoPausado = true;
    precisaResolverLesaoHumano = true;
    pintarEstatisticasPausa();
    sincronizarUiPausa();
    appendLog("Jogo parado: há titular lesionado na escalação — faça a substituição.");
    return;
  }
  let zona = estadoGlobal.proximaZona;
  if (!zona) {
    zona = sortearZona();
  }
  estadoGlobal.proximaZona = null;
  const { jogador, adversario } = escolherDuelistas(zona, timeJogador.titulares, timeCpu.titulares);
  if (!jogador || !adversario) {
    appendLog("Erro ao escalar duelo — verifique posições.");
    encerrarPartida();
    return;
  }
  const jogadorComBola = estadoGlobal.posseJogador;
  els.relogio.textContent = formatMinuto(estadoGlobal.minuto);
  els.etapaTempo.textContent = labelEtapa(estadoGlobal.minuto);
  abrirModalLance({
    minuto: estadoGlobal.minuto,
    zona,
    jogador,
    adversario,
    jogadorComBola,
  });
}

function resetFlagsProrrogacaoCopa() {
  copaProrrogaAtiva = false;
  copaEtExtra = 0;
  copaEt2Liberado = false;
  acrescimosET1 = 0;
  acrescimosET2 = 0;
  aguardandoInicioProrrogacao = false;
  aguardandoInicioEt2 = false;
  resolveInicioProrrogacao = null;
  resolveInicioEt2 = null;
}

function forcaSelecaoId(id) {
  const s = SELECOES.find((x) => x.id === id);
  return s ? forcaMediaSelecao(s) : 50;
}

function copaHubBotoesJogoOcultar() {
  if (els.btnCopaProximoJogo) els.btnCopaProximoJogo.hidden = true;
  if (els.btnCopaSimularProximoJogo) els.btnCopaSimularProximoJogo.hidden = true;
}

/**
 * @param {string | undefined} textoProximo texto do botão “Próximo jogo” / “Entrar em campo” / etc.
 * @param {{ mostrarSimular?: boolean }} [opts] após a 3.ª rodada de grupos, "Simular próximo jogo" fica oculto (só "Ir ao mata-mata" avança a classificação).
 */
function copaHubBotoesJogoMostrar(textoProximo, opts) {
  opts = opts ?? {};
  const mostrarSimular = opts.mostrarSimular !== false;
  if (els.btnCopaProximoJogo) {
    els.btnCopaProximoJogo.hidden = false;
    if (textoProximo) els.btnCopaProximoJogo.textContent = textoProximo;
  }
  if (els.btnCopaSimularProximoJogo) els.btnCopaSimularProximoJogo.hidden = !mostrarSimular;
}

/**
 * @param {{ irDiretoAoHub?: boolean, simulacaoNoHub?: boolean }} [op]
 */
function processarFimDeJogoCopa(op) {
  op = op ?? {};
  const irDireto = Boolean(op.irDiretoAoHub);
  const simHub = Boolean(op.simulacaoNoHub);
  const irHub = (/** @type {() => void} */ fn) => {
    if (irDireto) {
      copaTransicaoHubPendente = null;
      fn();
    } else {
      agendarTransicaoCopaAposContinuar(fn);
    }
  };
  const adiarElim = !irDireto;

  if (!copaEstado) return;
  const gh = golsJogador;
  const gc = golsCpu;
  resetFlagsProrrogacaoCopa();
  copaPartidaKnockout = false;
  const j = metaSelecaoJogador?.sigla ?? "";
  const c = metaSelecaoCpu?.sigla ?? "";
  appendLog(
    simHub
      ? `<strong>Simulação.</strong> ${j} ${gh} × ${gc} ${c}`
      : `<strong>Fim de jogo.</strong> ${j} ${gh} × ${gc} ${c}`,
  );

  aplicarEfeitosPosJogoCopaLesaoDisciplina();

  if (copaEstado.faseCopa === "grupos") {
    const adv = copaEstado.adversariosGrupo[copaEstado.idxAdversarioGrupo];
    registrarResultadoGrupoCopa(copaEstado, copaEstado.playerTeamId, adv, gh, gc);
    const listaG = copaEstado.partidasPorGrupo[copaEstado.grupoPlayer];
    if (simHub) {
      const pjArt = listaG.find(
        (x) =>
          (x.home === copaEstado.playerTeamId && x.away === adv) ||
          (x.home === adv && x.away === copaEstado.playerTeamId),
      );
      if (pjArt && pjArt.gh >= 0) {
        registrarGolsPartidaSimuladaCopa(pjArt.home, pjArt.away, pjArt.gh, pjArt.ga, copaEstado.rng);
      }
    }
    copaEstado.idxAdversarioGrupo++;
    const nr = copaEstado.idxAdversarioGrupo;
    const partidasSim =
      nr >= 1 && nr <= 3 ? simularRodadaGruposCopa(/** @type {1 | 2 | 3} */ (nr)) : [];
    const pj = listaG.find(
      (x) =>
        (x.home === copaEstado.playerTeamId && x.away === adv) ||
        (x.home === adv && x.away === copaEstado.playerTeamId),
    );
    const jogoHumano =
      pj && pj.gh >= 0
        ? {
            L: copaEstado.grupoPlayer,
            homeId: pj.home,
            awayId: pj.away,
            gh: pj.gh,
            ga: pj.ga,
          }
        : null;
    const todas = jogoHumano ? [jogoHumano, ...partidasSim] : [...partidasSim];
    copaEstado.ultimaRodadaResultados =
      nr >= 1 && nr <= 3 ? { numero: nr, partidas: todas } : undefined;
    irHub(() => mostrarTelaCopaHubAposJogoGrupo());
    return;
  }

  const jogo = copaEstado.jogosEliminatorios[copaEstado.idxJogoEliminatorio];
  if (!jogo) return;
  const penSnapParaJogo =
    placarPenaltisPosDecisao != null
      ? { jogador: placarPenaltisPosDecisao.jogador, cpu: placarPenaltisPosDecisao.cpu }
      : null;
  aplicarPlacarJogoEliminatorioAtualKnockout(penSnapParaJogo);
  if (simHub && jogo.gh != null && jogo.ga != null) {
    registrarGolsPartidaSimuladaCopa(jogo.homeId, jogo.awayId, jogo.gh, jogo.ga, copaEstado.rng);
  }
  /** Com pênaltis o placar de campo pode empatar; o vencedor vem dos `pênaltis jogador/cpu`. */
  const humanVence = penSnapParaJogo ? penSnapParaJogo.jogador > penSnapParaJogo.cpu : gh > gc;
  const faseAntesEliminacao = copaEstado.faseCopa;
  if (!humanVence) {
    copaEstado.detalheEliminacaoCopa = /** @type {"r32"|"oitavas"|"quartas"|"semi"|"final"} */ (
      faseAntesEliminacao
    );
    jogo.winnerId =
      jogo.homeId === copaEstado.playerTeamId ? jogo.awayId : jogo.homeId;
    copaEstado.faseCopa = "eliminado";
    completarEliminatoriaAposEliminacaoHumana(
      /** @type {"r32"|"oitavas"|"quartas"|"semi"|"final"} */ (faseAntesEliminacao),
    );
    irHub(() => mostrarTelaCopaEliminado());
    return;
  }
  jogo.winnerId = copaEstado.playerTeamId;
  avancarEliminatoriaCopa(adiarElim);
}

function registrarResultadoGrupoCopa(est, humanId, advId, gHuman, gAdv) {
  const lista = est.partidasPorGrupo[est.grupoPlayer];
  const p = lista.find(
    (x) =>
      (x.home === humanId && x.away === advId) ||
      (x.home === advId && x.away === humanId),
  );
  if (!p) return;
  if (p.home === humanId) {
    aplicarResultadoNaLista(lista, humanId, advId, gHuman, gAdv);
  } else {
    aplicarResultadoNaLista(lista, advId, humanId, gAdv, gHuman);
  }
}

/**
 * Grava placar do jogo eliminatório que acabou de ser disputado pelo humano (gols e, se houver, pênaltis).
 * @param {null | { jogador: number, cpu: number }} placarPenaltis
 */
function aplicarPlacarJogoEliminatorioAtualKnockout(placarPenaltis) {
  if (!copaEstado) return;
  const f = copaEstado.faseCopa;
  if (f !== "r32" && f !== "oitavas" && f !== "quartas" && f !== "semi" && f !== "final") return;
  const jogo = copaEstado.jogosEliminatorios[copaEstado.idxJogoEliminatorio];
  if (!jogo) return;
  const pid = copaEstado.playerTeamId;
  const emCasa = jogo.homeId === pid;
  jogo.gh = emCasa ? golsJogador : golsCpu;
  jogo.ga = emCasa ? golsCpu : golsJogador;
  if (placarPenaltis) {
    jogo.penGh = emCasa ? placarPenaltis.jogador : placarPenaltis.cpu;
    jogo.penGa = emCasa ? placarPenaltis.cpu : placarPenaltis.jogador;
  } else {
    delete jogo.penGh;
    delete jogo.penGa;
  }
}

/**
 * Simula todas as fases restantes da Copa (CPU×CPU) após o jogador ser eliminado e define `campeaoId`.
 * @param {"r32"|"oitavas"|"quartas"|"semi"|"final"} faseInicial
 */
function completarEliminatoriaAposEliminacaoHumana(faseInicial) {
  if (!copaEstado?.eliminatoria) return;
  let fase = faseInicial;
  for (let passo = 0; passo < 40; passo++) {
    simularJogosCpuSemHumanoNaRodada();
    const lista = copaEstado.jogosEliminatorios;
    if (!lista?.length) break;
    if (lista.some((j) => !j.winnerId)) break;

    if (fase === "final") {
      copaEstado.campeaoId = lista[0].winnerId;
      return;
    }

    const v = lista.map((x) => x.winnerId).filter(Boolean);
    if (fase === "r32" && v.length === 16) {
      const oit = montarOitavasDezesseisAvos(/** @type {string[]} */ (v));
      copaEstado.eliminatoria.oitavas = oit;
      copaEstado.jogosEliminatorios = oit;
      fase = "oitavas";
      continue;
    }
    if (fase === "oitavas" && v.length === 8) {
      const qua = montarQuartasFifa(/** @type {string[]} */ (v));
      copaEstado.eliminatoria.quartas = qua;
      copaEstado.jogosEliminatorios = qua;
      fase = "quartas";
      continue;
    }
    if (fase === "quartas" && v.length === 4) {
      const semi = montarSemiFifa(/** @type {string[]} */ (v));
      copaEstado.eliminatoria.semi = semi;
      copaEstado.jogosEliminatorios = semi;
      fase = "semi";
      continue;
    }
    if (fase === "semi" && v.length === 2) {
      const fin = montarFinal(/** @type {string} */ (v[0]), /** @type {string} */ (v[1]));
      copaEstado.eliminatoria.final = fin;
      copaEstado.jogosEliminatorios = fin;
      fase = "final";
      continue;
    }
    break;
  }
}

function simularJogoCpuVsCpu(
  /** @type {{ fase?: string, homeId: string, awayId: string, winnerId?: string | null, gh?: number, ga?: number, penGh?: number, penGa?: number }} */ jogo,
) {
  if (!copaEstado) return jogo.homeId;
  const { homeId, awayId } = jogo;
  const fh = forcaSelecaoId(homeId);
  const fa = forcaSelecaoId(awayId);
  const r = simularResultadoEliminatorioCopaCpu(fh, fa, copaEstado.rng);
  jogo.gh = r.gh;
  jogo.ga = r.ga;
  if (typeof r.penGh === "number" && typeof r.penGa === "number") {
    jogo.penGh = r.penGh;
    jogo.penGa = r.penGa;
  } else {
    delete jogo.penGh;
    delete jogo.penGa;
  }
  registrarGolsPartidaSimuladaCopa(homeId, awayId, jogo.gh, jogo.ga, copaEstado.rng);
  return r.winnerIsHome ? homeId : awayId;
}

/**
 * @param {boolean} [adiarIrParaHub] se true (fim de jogo em campo), só mostra o hub após "Continuar"
 */
function avancarEliminatoriaCopa(adiarIrParaHub = false) {
  if (!copaEstado) return;
  const ir = (/** @type {() => void} */ fn) => {
    if (adiarIrParaHub) agendarTransicaoCopaAposContinuar(fn);
    else fn();
  };
  const fase = copaEstado.faseCopa;
  const lista = copaEstado.jogosEliminatorios;

  if (fase === "r32") {
    const v = lista.map((x) => x.winnerId).filter(Boolean);
    if (v.length !== 16) return;
    const oit = montarOitavasDezesseisAvos(v);
    if (copaEstado.eliminatoria) copaEstado.eliminatoria.oitavas = oit;
    copaEstado.jogosEliminatorios = oit;
    copaEstado.faseCopa = "oitavas";
    simularJogosCpuSemHumanoNaRodada();
    copaEstado.idxJogoEliminatorio = copaEstado.jogosEliminatorios.findIndex(
      (j) => j.homeId === copaEstado.playerTeamId || j.awayId === copaEstado.playerTeamId,
    );
    ir(() => mostrarTelaCopaHubMataMata());
    return;
  }

  if (fase === "oitavas") {
    const v = lista.map((x) => x.winnerId).filter(Boolean);
    if (v.length !== 8) return;
    const qua = montarQuartasFifa(v);
    if (copaEstado.eliminatoria) copaEstado.eliminatoria.quartas = qua;
    copaEstado.jogosEliminatorios = qua;
    copaEstado.faseCopa = "quartas";
    simularJogosCpuSemHumanoNaRodada();
    copaEstado.idxJogoEliminatorio = copaEstado.jogosEliminatorios.findIndex(
      (j) => j.homeId === copaEstado.playerTeamId || j.awayId === copaEstado.playerTeamId,
    );
    ir(() => mostrarTelaCopaHubMataMata());
    return;
  }

  if (fase === "quartas") {
    const v = lista.map((x) => x.winnerId).filter(Boolean);
    if (v.length !== 4) return;
    const semi = montarSemiFifa(v);
    if (copaEstado.eliminatoria) copaEstado.eliminatoria.semi = semi;
    copaEstado.jogosEliminatorios = semi;
    copaEstado.faseCopa = "semi";
    simularJogosCpuSemHumanoNaRodada();
    copaEstado.idxJogoEliminatorio = copaEstado.jogosEliminatorios.findIndex(
      (j) => j.homeId === copaEstado.playerTeamId || j.awayId === copaEstado.playerTeamId,
    );
    ir(() => mostrarTelaCopaHubMataMata());
    return;
  }

  if (fase === "semi") {
    const v = lista.map((x) => x.winnerId).filter(Boolean);
    if (v.length !== 2) return;
    const fin = montarFinal(v[0], v[1]);
    if (copaEstado.eliminatoria) copaEstado.eliminatoria.final = fin;
    copaEstado.jogosEliminatorios = fin;
    copaEstado.faseCopa = "final";
    copaEstado.idxJogoEliminatorio = 0;
    ir(() => mostrarTelaCopaHubMataMata());
    return;
  }

  if (fase === "final") {
    const j0 = lista[0];
    let w = j0?.winnerId;
    if (!w && j0) {
      w = simularJogoCpuVsCpu(j0);
      j0.winnerId = w;
    }
    if (w) copaEstado.campeaoId = w;
    copaEstado.faseCopa = "campeao";
    ir(() => mostrarTelaCopaCampeao());
  }
}

function simularJogosCpuSemHumanoNaRodada() {
  if (!copaEstado) return;
  const pid = copaEstado.playerTeamId;
  for (const j of copaEstado.jogosEliminatorios) {
    if (j.winnerId) continue;
    if (j.homeId === pid || j.awayId === pid) continue;
    j.winnerId = simularJogoCpuVsCpu(j);
  }
}

async function tratarFimPartidaCopaKnockout(humGanhouPenaltis) {
  if (!copaEstado) return;
  const jogo = copaEstado.jogosEliminatorios[copaEstado.idxJogoEliminatorio];
  partidaAtiva = false;
  jogoPausado = false;
  precisaResolverLesaoHumano = false;
  aguardandoPausaPorExpulsaoHumana = false;
  fluxoForaDePartida = "pos_fim";
  els.pausePanel.hidden = true;
  aguardandoSegundoTempo = false;
  resolveSegundoTempo = null;
  esconderUiIntervalo();
  const fim = minutoFimJogo();
  estadoGlobal.minuto = Math.min(estadoGlobal.minuto, fim);
  els.relogio.textContent = formatMinuto(estadoGlobal.minuto);
  els.etapaTempo.textContent = "Fim";
  resetFlagsProrrogacaoCopa();
  copaPartidaKnockout = false;
  appendLog(
    humGanhouPenaltis
      ? "<strong>Pênaltis:</strong> você vence a disputa."
      : "<strong>Pênaltis:</strong> o adversário converteu melhor.",
  );
  aplicarEfeitosPosJogoCopaLesaoDisciplina();
  const penSnap = placarPenaltisPosDecisao
    ? { jogador: placarPenaltisPosDecisao.jogador, cpu: placarPenaltisPosDecisao.cpu }
    : null;
  aplicarPlacarJogoEliminatorioAtualKnockout(penSnap);
  jogo.winnerId = humGanhouPenaltis
    ? copaEstado.playerTeamId
    : jogo.homeId === copaEstado.playerTeamId
      ? jogo.awayId
      : jogo.homeId;
  if (els.copaPenaltisOverlay) els.copaPenaltisOverlay.hidden = true;
  esconderHudDisputaPenaltis();
  const faseAntesEliminacao = copaEstado.faseCopa;
  if (humGanhouPenaltis) {
    avancarEliminatoriaCopa(true);
  } else {
    copaEstado.detalheEliminacaoCopa = /** @type {"r32"|"oitavas"|"quartas"|"semi"|"final"} */ (
      faseAntesEliminacao
    );
    copaEstado.faseCopa = "eliminado";
    completarEliminatoriaAposEliminacaoHumana(
      /** @type {"r32"|"oitavas"|"quartas"|"semi"|"final"} */ (faseAntesEliminacao),
    );
    agendarTransicaoCopaAposContinuar(() => mostrarTelaCopaEliminado());
  }
  sincronizarUiPausa();
  atualizarBtnCentroRodada();
  mostrarPopupFimDeJogo();
}

function encerrarPartida() {
  placarPenaltisPosDecisao = null;
  partidaAtiva = false;
  jogoPausado = false;
  precisaResolverLesaoHumano = false;
  aguardandoPausaPorExpulsaoHumana = false;
  fluxoForaDePartida = "pos_fim";
  els.pausePanel.hidden = true;
  aguardandoSegundoTempo = false;
  resolveSegundoTempo = null;
  esconderUiIntervalo();
  const fim = minutoFimJogo();
  estadoGlobal.minuto = Math.min(estadoGlobal.minuto, fim);
  els.relogio.textContent = formatMinuto(estadoGlobal.minuto);
  els.etapaTempo.textContent = "Fim";
  sincronizarUiPausa();
  if (tipoModoJogo === "copa" && copaEstado) {
    processarFimDeJogoCopa();
    atualizarBtnCentroRodada();
    mostrarPopupFimDeJogo();
    return;
  }
  if (tipoModoJogo === "campanha") {
    finalizarCampanhaAposPartida();
    atualizarBtnCentroRodada();
    appendLog(`<strong>Fim de jogo.</strong> ${textoPlacarFinalPartida()}`);
    mostrarPopupFimDeJogo();
    return;
  }
  atualizarBtnCentroRodada();
  appendLog(`<strong>Fim de jogo.</strong> ${textoPlacarFinalPartida()}`);
  mostrarPopupFimDeJogo();
}

async function iniciarPartida() {
  const vj = validarElenco(
    timeJogador.titulares,
    timeJogador.reservas,
    opcoesValidarElencoHumano(),
  );
  const vc = validarElenco(timeCpu.titulares, timeCpu.reservas, opcoesValidarElencoCpu());
  if (!vj.ok) {
    alert(vj.msg);
    return;
  }
  if (!vc.ok) {
    alert("Time do computador inválido (bug).");
    return;
  }
  golsJogador = 0;
  golsCpu = 0;
  placarPenaltisPosDecisao = null;
  golsPorJogadorNaPartida.clear();
  esconderPopupFimDeJogo();
  jogoPausado = false;
  precisaResolverLesaoHumano = false;
  aguardandoPausaPorExpulsaoHumana = false;
  els.pausePanel.hidden = true;
  substituicoesUsadas = 0;
  substituicoesCpuUsadas = 0;
  jogadoresSubstituidosForaIds.clear();
  if (tipoModoJogo === "campanha") resetMinutosCampanhaPartida();
  copaTransicaoHubPendente = null;
  segundoTempoAutorizado = false;
  aguardandoSegundoTempo = false;
  resolveSegundoTempo = null;
  esconderUiIntervalo();
  acrescimosPrimeiroTempo = ajustarAcrescimosComArbitro(
    arbitroPartidaAtual,
    sortearAcrescimosTempo(),
  );
  acrescimosSegundoTempo = Math.max(
    1,
    ajustarAcrescimosComArbitro(arbitroPartidaAtual, sortearAcrescimosTempo()),
  );
  resetFlagsProrrogacaoCopa();
  restaurarElencoParaNovaPartida();
  if (tipoModoJogo === "copa" && copaEstado) {
    const lh = copaEstado.lesoesHumano ?? {};
    copaEstado._snapCopaInicioPartida = {
      jogosSuspensao: { ...(copaEstado.jogosSuspensao ?? {}) },
      lesoesHumano: Object.fromEntries(
        Object.keys(lh).map((k) => [k, { partidasFora: lh[k].partidasFora }]),
      ),
    };
  }
  gravarSnapshotDisciplinaCampanhaCompSeAtiva();
  snapshotStatsInicioPartida();
  atualizarPlacar();
  els.log.innerHTML = "";
  partidaAtiva = true;
  estadoGlobal = {
    minuto: 0,
    posseJogador: Math.random() < 0.5,
    proximaZona: null,
  };
  els.relogio.textContent = "0′";
  els.etapaTempo.textContent = "1º tempo";
  setZonaVisual(null);
  atualizarSubsHud();
  sincronizarUiPausa();
  atualizarBtnCentroRodada();
  appendLog(
    "Apito inicial. Entre lances o relógio corre devagar; use <strong>Pausar</strong> (ou Esc) para ver números e trocar jogadores; no intervalo use o botão central <strong>Começar 2º tempo</strong>.",
  );

  const primeiro = proximoIntervaloMinutos();
  await animarTempoJogo(0, primeiro);
  if (!partidaAtiva) return;
  estadoGlobal.minuto = primeiro;
  dispararLance();
}

ligarCliquesSubstituicao();

function montarCardsAmistoso() {
  const montarColuna = (/** @type {"jogador" | "cpu"} */ lado) => {
    const wrap = lado === "jogador" ? els.amistosoCardsJogador : els.amistosoCardsCpu;
    if (!wrap) return;
    wrap.replaceChildren();
    for (const s of SELECOES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card-selecao";
      btn.dataset.selecaoId = s.id;
      btn.dataset.confed = dadosTorneioContinental(s.id).key;
      btn.dataset.busca = normalizarBuscaTexto(`${s.nome} ${s.id} ${s.iso}`);
      const img = document.createElement("img");
      img.src = urlBandeira(s.iso, 160);
      img.alt = `Bandeira de ${s.nome}`;
      img.width = 88;
      img.height = 66;
      img.loading = "lazy";
      aplicarFallbackBandeira(img, s.id);
      const span = document.createElement("span");
      span.className = "card-selecao-nome";
      span.textContent = s.nome;
      btn.append(img, span);
      btn.addEventListener("click", () => {
        if (lado === "jogador") idSelecaoJogadorEscolhida = s.id;
        else idSelecaoCpuEscolhida = s.id;
        const escolha = lado === "jogador" ? idSelecaoJogadorEscolhida : idSelecaoCpuEscolhida;
        wrap.querySelectorAll(".card-selecao").forEach((b) => {
          b.classList.toggle("card-selecao--ativa", b.dataset.selecaoId === escolha);
        });
        sincronizarEscolhaAmistoso();
      });
      wrap.appendChild(btn);
    }
    anexarFiltroSelecoes(wrap);
  };
  montarColuna("jogador");
  montarColuna("cpu");
}

function sincronizarEscolhaAmistoso() {
  const btn = els.btnConfirmarAmistoso;
  if (!btn) return;
  const mesmo =
    Boolean(idSelecaoJogadorEscolhida) &&
    Boolean(idSelecaoCpuEscolhida) &&
    idSelecaoJogadorEscolhida === idSelecaoCpuEscolhida;
  const ambos = Boolean(idSelecaoJogadorEscolhida) && Boolean(idSelecaoCpuEscolhida);
  const podeIr = ambos && !mesmo;
  btn.disabled = !podeIr;
  if (podeIr) btn.removeAttribute("disabled");
  else btn.setAttribute("disabled", "");
  const resumoEl = document.getElementById("amistoso-resumo-escolha");
  if (resumoEl) {
    const nJ = idSelecaoJogadorEscolhida ? selecaoPorId(idSelecaoJogadorEscolhida)?.nome ?? "—" : "Seu time";
    const nC = idSelecaoCpuEscolhida ? selecaoPorId(idSelecaoCpuEscolhida)?.nome ?? "—" : "Adversário";
    resumoEl.textContent = `${nJ} × ${nC}`;
    resumoEl.classList.toggle("amistoso-resumo-escolha--pronto", podeIr);
  }
  const errEl = els.amistosoErro;
  if (errEl) {
    if (mesmo) {
      errEl.hidden = false;
      errEl.textContent = "Escolha dois times diferentes.";
    } else {
      errEl.hidden = true;
    }
  }
}

function resetAmistosoUi() {
  idSelecaoJogadorEscolhida = null;
  idSelecaoCpuEscolhida = null;
  els.amistosoCardsJogador?.querySelectorAll(".card-selecao").forEach((b) => {
    b.classList.remove("card-selecao--ativa");
  });
  els.amistosoCardsCpu?.querySelectorAll(".card-selecao").forEach((b) => {
    b.classList.remove("card-selecao--ativa");
  });
  if (els.btnConfirmarAmistoso) {
    els.btnConfirmarAmistoso.disabled = true;
    els.btnConfirmarAmistoso.setAttribute("disabled", "");
  }
  if (els.amistosoErro) els.amistosoErro.hidden = true;
}

els.relogio.textContent = "0′";
els.etapaTempo.textContent = "—";
atualizarPlacar();
atualizarSubsHud();
sincronizarUiPausa();
atualizarBtnCentroRodada();

/* ==========================================================================
   Árbitros: Modal de Perfil & Preview de Recursos (Sandbox)
   ========================================================================== */

(function wireArbitroEPreviewSandbox() {
  const hudArbBtn = document.getElementById("hud-arbitro-btn");
  const arbPerfilOv = document.getElementById("arbitro-perfil-overlay");
  const arbPerfilFechar = document.getElementById("btn-arbitro-perfil-fechar");

  hudArbBtn?.addEventListener("click", () => {
    if (arbitroPartidaAtual) abrirModalPerfilArbitro(arbitroPartidaAtual);
  });
  arbPerfilFechar?.addEventListener("click", () => {
    if (arbPerfilOv) arbPerfilOv.hidden = true;
  });
  arbPerfilOv?.addEventListener("click", (e) => {
    if (e.target === arbPerfilOv) arbPerfilOv.hidden = true;
  });

  const btnMenuPreview = document.getElementById("btn-menu-preview-sandbox");
  const previewOv = document.getElementById("preview-sandbox-overlay");
  const previewFechar = document.getElementById("btn-preview-sandbox-fechar");
  const previewBody = document.getElementById("preview-sandbox-body");
  const previewTabs = previewOv?.querySelectorAll("[data-preview-tab]") ?? [];

  let previewTabAtiva = "arbitros";
  let arbitroSelecionadoId = ARBITROS[0]?.id ?? "";
  let eventoCategoriaFiltro = "todas";
  let eventoSelecionadoId = EVENTOS_ALEATORIOS[0]?.id ?? "";

  function sincronizarPreviewTabs() {
    previewTabs.forEach((b) => {
      if (!(b instanceof HTMLElement)) return;
      const ativo = b.dataset.previewTab === previewTabAtiva;
      b.classList.toggle("campanha-hub-tab--ativo", ativo);
      b.setAttribute("aria-selected", ativo ? "true" : "false");
    });
  }

  function renderPreviewEventos() {
    if (!previewBody) return;
    previewBody.replaceChildren();

    const filtrados =
      eventoCategoriaFiltro === "todas"
        ? EVENTOS_ALEATORIOS
        : EVENTOS_ALEATORIOS.filter((e) => e.categoria === eventoCategoriaFiltro);
    const ev =
      filtrados.find((e) => e.id === eventoSelecionadoId) ??
      eventoAleatorioPorId(eventoSelecionadoId) ??
      filtrados[0] ??
      EVENTOS_ALEATORIOS[0];
    if (!ev) return;
    eventoSelecionadoId = ev.id;

    const topBar = document.createElement("div");
    topBar.className = "preview-ev-topbar";
    const pills = document.createElement("div");
    pills.className = "selecoes-confed-pills";
    const cats = ["todas", "estadio", "invasao", "torcida", "arbitragem", "bizarro"];
    for (const c of cats) {
      const p = document.createElement("button");
      p.type = "button";
      p.className =
        "selecoes-confed-pill" + (c === eventoCategoriaFiltro ? " selecoes-confed-pill--ativa" : "");
      p.textContent = c === "todas" ? `Todos (${EVENTOS_ALEATORIOS.length})` : CATEGORIA_EVENTO_LABEL[c];
      p.addEventListener("click", () => {
        eventoCategoriaFiltro = c;
        renderPreviewEventos();
      });
      pills.appendChild(p);
    }
    const btnSortear = document.createElement("button");
    btnSortear.type = "button";
    btnSortear.className = "btn sec btn-preview-sortear";
    btnSortear.textContent = "🎲 Sortear aleatório";
    btnSortear.addEventListener("click", () => {
      const sorteado = sortearEventoAleatorio();
      eventoCategoriaFiltro = "todas";
      eventoSelecionadoId = sorteado.id;
      renderPreviewEventos();
    });
    topBar.append(pills, btnSortear);

    const layout = document.createElement("div");
    layout.className = "preview-arb-layout";

    const lista = document.createElement("div");
    lista.className = "preview-arb-lista";
    for (const item of filtrados) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "preview-arb-item" + (item.id === ev.id ? " preview-arb-item--ativo" : "");
      b.innerHTML = `<span class="preview-ev-ico">${item.icone}</span><span><strong>${item.titulo}</strong><small>${CATEGORIA_EVENTO_LABEL[item.categoria]} · ${RARIDADE_EVENTO_LABEL[item.raridade]}</small></span>`;
      b.addEventListener("click", () => {
        eventoSelecionadoId = item.id;
        renderPreviewEventos();
      });
      lista.appendChild(b);
    }

    const detalhe = document.createElement("div");
    detalhe.className = "preview-arb-detalhe";
    const chips = descreverEfeitosEventoAleatorio(ev);
    detalhe.innerHTML = `
      <div class="preview-ev-det-topo">
        <span class="preview-ev-det-ico">${ev.icone}</span>
        <div>
          <h3 class="arb-card-nome">${ev.titulo}</h3>
          <p class="arb-card-pais">${CATEGORIA_EVENTO_LABEL[ev.categoria]} · <span class="arb-estilo-pill">${RARIDADE_EVENTO_LABEL[ev.raridade]}</span></p>
        </div>
      </div>
      <p class="arb-card-desc">${ev.descricao}</p>
      <div class="evento-aleatorio-efeitos">
        ${chips.map((c) => `<span class="evento-efeito-chip">${c}</span>`).join("")}
      </div>
      <p class="preview-ev-nota">Na partida real, cada lance tem ~3,5% de chance de disparar 1 evento (com memória anti-repetição dos últimos 12 vistos).</p>`;

    const acoes = document.createElement("div");
    acoes.className = "preview-arb-acoes";

    const btnModal = document.createElement("button");
    btnModal.type = "button";
    btnModal.className = "btn sec";
    btnModal.textContent = "Ver modal ao vivo agora";
    btnModal.addEventListener("click", () => {
      mostrarModalEventoAleatorio(ev, { preview: true });
    });

    const btnJogarEv = document.createElement("button");
    btnJogarEv.type = "button";
    btnJogarEv.className = "btn pri";
    btnJogarEv.textContent = "Disparar em Amistoso (BRA × ARG)";
    btnJogarEv.addEventListener("click", () => {
      eventoAleatorioForcadoProximoJogo = ev;
      if (previewOv) previewOv.hidden = true;
      esconderTodasTelasMenu();
      idSelecaoJogadorEscolhida = "bra";
      idSelecaoCpuEscolhida = "arg";
      if (typeof window.__qwertyFootballEntrarJogo === "function") {
        window.__qwertyFootballEntrarJogo();
      }
      window.scrollTo(0, 0);
    });

    acoes.append(btnModal, btnJogarEv);
    detalhe.appendChild(acoes);
    layout.append(lista, detalhe);
    previewBody.append(topBar, layout);
  }

  function renderPreviewCarreiras() {
    if (!previewBody) return;
    previewBody.replaceChildren();
    const prog = carregarProgressoCarreirasAlt();

    const banner = document.createElement("div");
    banner.className = "preview-carreiras-banner";
    banner.innerHTML = `
      <div>
        <strong>🚨 Demissão &amp; Mercado de Seleções</strong>
        <p>Abre o hub de demitido com 3 vagas de seleções em crise + todas as ${CARREIRAS_ALT.length} carreiras alternativas.</p>
      </div>`;
    const btnDem = document.createElement("button");
    btnDem.type = "button";
    btnDem.className = "btn pri";
    btnDem.textContent = "Simular Demissão";
    btnDem.addEventListener("click", () => {
      if (previewOv) previewOv.hidden = true;
      if (typeof window.__qwertyFootballAbrirTelaCarreiras === "function") {
        const nomeSel = campanhaEstadoMemoria
          ? selecaoPorId(campanhaEstadoMemoria.selecaoId)?.nome ?? "Brasil"
          : "Brasil";
        window.__qwertyFootballAbrirTelaCarreiras({ demitidoPor: nomeSel });
      }
    });
    banner.appendChild(btnDem);

    const grid = document.createElement("div");
    grid.className = "preview-carreiras-grid";
    for (const def of CARREIRAS_ALT) {
      const st = prog[def.id];
      const box = document.createElement("div");
      box.className = `preview-carreira-box ${def.cardClasse}`;
      box.innerHTML = `
        <h3>${def.icone} ${def.nome}</h3>
        <p>${def.resumo}</p>
        <div class="carreira-alt-meta">${tituloNivelCarreira(def, st.nivel)} · R$ ${st.dinheiro} · ${st.upgrades.length}/3 upgrades</div>`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn pri";
      btn.textContent = `Jogar (${def.tituloJogo})`;
      btn.addEventListener("click", () => {
        if (previewOv) previewOv.hidden = true;
        if (typeof window.__qwertyFootballIniciarCarreiraAlt === "function") {
          window.__qwertyFootballIniciarCarreiraAlt(def.id);
        }
      });
      box.appendChild(btn);
      grid.appendChild(box);
    }

    previewBody.append(banner, grid);
  }

  function renderPreviewTwists() {
    if (!previewBody) return;
    previewBody.replaceChildren();
    const grid = document.createElement("div");
    grid.className = "preview-carreiras-grid";

    const boxSpace = document.createElement("div");
    boxSpace.className = "preview-carreira-box preview-twist-card--space";
    boxSpace.innerHTML = `
      <h3>🛸 Copa da Via Láctea (Torneio Completo)</h3>
      <p>Mata-mata real de 8 planetas (Quartas → Semi → Final) no motor principal! Seleção da Terra (23 craques) contra 7 seleções alienígenas completas.</p>`;
    const btnSpace = document.createElement("button");
    btnSpace.type = "button";
    btnSpace.className = "btn pri";
    btnSpace.textContent = "Abrir Copa da Via Láctea";
    btnSpace.addEventListener("click", () => {
      if (previewOv) previewOv.hidden = true;
      if (typeof window.__qwertyFootballAbrirCopaViaLactea === "function") {
        window.__qwertyFootballAbrirCopaViaLactea();
      }
    });
    boxSpace.appendChild(btnSpace);

    const boxIsland = document.createElement("div");
    boxIsland.className = "preview-carreira-box preview-twist-card--island";
    boxIsland.innerHTML = `
      <h3>🏝️ Perdidos no Pacífico (Ilha Deserta)</h3>
      <p>O avião da seleção caiu indo jogar contra o Tahiti! Sobreviva gerenciando Comida, Abrigo e Moral até conseguir resgate.</p>`;
    const btnIsland = document.createElement("button");
    btnIsland.type = "button";
    btnIsland.className = "btn pri";
    btnIsland.textContent = "Jogar Perdidos no Pacífico";
    btnIsland.addEventListener("click", () => {
      if (previewOv) previewOv.hidden = true;
      if (typeof window.__qwertyFootballIniciarPlotTwist === "function") {
        window.__qwertyFootballIniciarPlotTwist("island");
      }
    });
    boxIsland.appendChild(btnIsland);

    grid.append(boxSpace, boxIsland);
    previewBody.appendChild(grid);
  }

  function renderPreviewTabAtual() {
    sincronizarPreviewTabs();
    if (previewTabAtiva === "eventos") renderPreviewEventos();
    else if (previewTabAtiva === "carreiras") renderPreviewCarreiras();
    else if (previewTabAtiva === "twists") renderPreviewTwists();
    else renderPreviewArbitros();
  }

  previewTabs.forEach((b) => {
    b.addEventListener("click", () => {
      if (!(b instanceof HTMLElement) || !b.dataset.previewTab) return;
      previewTabAtiva = b.dataset.previewTab;
      renderPreviewTabAtual();
    });
  });

  function renderPreviewArbitros() {
    if (!previewBody) return;
    const arb = arbitroPorId(arbitroSelecionadoId) ?? ARBITROS[0];
    if (!arb) return;
    previewBody.replaceChildren();

    const layout = document.createElement("div");
    layout.className = "preview-arb-layout";

    const lista = document.createElement("div");
    lista.className = "preview-arb-lista";
    for (const r of ARBITROS) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "preview-arb-item" + (r.id === arb.id ? " preview-arb-item--ativo" : "");
      b.innerHTML = `<img src="${urlBandeira(r.iso, 40)}" alt="" width="24" height="16" /><span><strong>${r.nome}</strong><small>${r.estilo} · Cartões ${r.rigorCartoes}</small></span>`;
      b.addEventListener("click", () => {
        arbitroSelecionadoId = r.id;
        renderPreviewArbitros();
      });
      lista.appendChild(b);
    }

    const detalhe = document.createElement("div");
    detalhe.className = "preview-arb-detalhe";
    detalhe.innerHTML = htmlPerfilArbitroCard(arb);

    const acoes = document.createElement("div");
    acoes.className = "preview-arb-acoes";

    const btnSim = document.createElement("button");
    btnSim.type = "button";
    btnSim.className = "btn sec";
    btnSim.textContent = "Simular 20 faltas agora";

    const btnJogar = document.createElement("button");
    btnJogar.type = "button";
    btnJogar.className = "btn pri";
    btnJogar.textContent = "Jogar Amistoso (BRA × ARG) com este árbitro";

    const simOut = document.createElement("div");
    simOut.className = "preview-arb-sim-out";

    function rodarSimulacaoPreview() {
      const res = simularAmostraArbitro(arb, 20);
      simOut.innerHTML = `
        <div class="preview-arb-sim-grid">
          <div><span>🟨 Amarelos</span><strong>${res.amarelos}</strong></div>
          <div><span>🟨🟥 2º Amarelo</span><strong>${res.segundosAmarelos}</strong></div>
          <div><span>🟥 Vermelho direto</span><strong>${res.vermelhosDiretos}</strong></div>
          <div><span>🗣️ Só advertência</span><strong>${res.advertencias}</strong></div>
          <div><span>🎯 Pênaltis marcados</span><strong>${res.penaltisMarcados} / ${res.penaltisMarcados + res.penaltisIgnorados}</strong></div>
          <div><span>⏱️ Acréscimo médio</span><strong>+${res.acrescimoMedio}′</strong></div>
        </div>
        <ul class="preview-arb-sim-log">
          ${res.exemplos.map((x) => `<li>${x}</li>`).join("")}
        </ul>`;
    }

    btnSim.addEventListener("click", rodarSimulacaoPreview);
    btnJogar.addEventListener("click", () => {
      arbitroForcadoProximoJogo = arb;
      if (previewOv) previewOv.hidden = true;
      esconderTodasTelasMenu();
      idSelecaoJogadorEscolhida = "bra";
      idSelecaoCpuEscolhida = "arg";
      if (typeof window.__qwertyFootballEntrarJogo === "function") {
        window.__qwertyFootballEntrarJogo();
      }
      window.scrollTo(0, 0);
    });

    acoes.append(btnSim, btnJogar);
    detalhe.append(acoes, simOut);
    rodarSimulacaoPreview();

    layout.append(lista, detalhe);
    previewBody.appendChild(layout);
  }

  function abrirPreviewSandbox() {
    if (!previewOv) return;
    renderPreviewTabAtual();
    previewOv.hidden = false;
  }

  window.__qwertyFootballAbrirPreviewSandbox = abrirPreviewSandbox;

  btnMenuPreview?.addEventListener("click", abrirPreviewSandbox);
  previewFechar?.addEventListener("click", () => {
    if (previewOv) previewOv.hidden = true;
  });
  previewOv?.addEventListener("click", (e) => {
    if (e.target === previewOv) previewOv.hidden = true;
  });

  if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("dev") === "1") {
    abrirPreviewSandbox();
  }
})();

/* ==========================================================================
   Demissão, Vagas de Seleções e Carreiras Alternativas (Chef / Motorista de App)
   ========================================================================== */

(function wireCarreirasAlternativas() {
  const tela = document.getElementById("tela-carreiras");
  const hubView = document.getElementById("carreira-hub-view");
  const jogoView = document.getElementById("carreira-jogo-view");
  const resumoView = document.getElementById("carreira-resumo-view");
  const demissaoBanner = document.getElementById("carreira-demissao-banner");
  const demissaoTexto = document.getElementById("carreira-demissao-texto");
  const vagasLista = document.getElementById("carreira-vagas-lista");
  const altCards = document.getElementById("carreira-alt-cards");
  const btnVoltarMenu = document.getElementById("btn-carreiras-voltar-menu");

  const jogoIcone = document.getElementById("carreira-jogo-icone");
  const jogoTitulo = document.getElementById("carreira-jogo-titulo");
  const jogoNivel = document.getElementById("carreira-jogo-nivel");
  const jogoRodada = document.getElementById("carreira-jogo-rodada");
  const jogoGanho = document.getElementById("carreira-jogo-ganho");
  const jogoExtra = document.getElementById("carreira-jogo-extra");
  const promptIcone = document.getElementById("carreira-prompt-icone");
  const promptTitulo = document.getElementById("carreira-prompt-titulo");
  const keycapsWrap = document.getElementById("carreira-keycaps");
  const promptFeedback = document.getElementById("carreira-prompt-feedback");
  const barra = document.getElementById("carreira-barra");
  const tecladoWrap = document.getElementById("carreira-teclado-virtual");
  const btnToggleTeclado = document.getElementById("btn-carreira-toggle-teclado");
  const btnSairTurno = document.getElementById("btn-carreira-sair-turno");

  const resumoTitulo = document.getElementById("carreira-resumo-titulo");
  const resumoStats = document.getElementById("carreira-resumo-stats");
  const resumoTarefas = document.getElementById("carreira-resumo-tarefas");
  const lojaResumo = document.getElementById("carreira-loja-resumo");
  const propostaRetorno = document.getElementById("carreira-proposta-retorno");
  const btnNovoTurno = document.getElementById("btn-carreira-novo-turno");
  const btnVoltarHub = document.getElementById("btn-carreira-voltar-hub");

  if (!tela) return;

  /** @type {string | null} */
  let modoAtual = null;
  let turnoAtivo = false;
  let aguardandoInicioTurno = false;
  let aguardandoTeclasTurno = false;
  let rodadaAtual = 0;
  const TOTAL_RODADAS = 6;
  let acertosTurno = 0;
  let ganhoTurno = 0;
  let sequenciaAtual = 0;
  let escudoDisponivelNoTurno = false;
  let rodadaFalhouPorErro = false;
  /** @type {string[]} */
  let sequenciaAlvo = [];
  let idxLetraAtual = 0;
  let itemAtualPagamento = 0;
  /** @type {{ icone: string, texto: string } | null} */
  let tarefaAtualObj = null;
  /** @type {{ icone: string, texto: string, ok: boolean, pagamento: number, detalhe: string }[]} */
  let historicoTurno = [];
  /** @type {ReturnType<typeof setTimeout> | null} */
  let timerLeitura = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let timerRodada = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let timerProxima = null;
  let tecladoMontado = false;
  let tecladoForcado = null;

  function calcularTempoLeituraMs(texto) {
    const len = String(texto || "").length;
    const baseLeitura = Math.min(3400, Math.max(1350, 700 + len * 42));
    const jitter = 350 + Math.floor(Math.random() * 800);
    return Math.round(baseLeitura + jitter);
  }

  function limparTimersCarreira() {
    if (timerLeitura !== null) {
      clearTimeout(timerLeitura);
      timerLeitura = null;
    }
    if (timerRodada !== null) {
      clearTimeout(timerRodada);
      timerRodada = null;
    }
    if (timerProxima !== null) {
      clearTimeout(timerProxima);
      timerProxima = null;
    }
  }

  function mostrarSubView(qual) {
    if (hubView) hubView.hidden = qual !== "hub";
    if (jogoView) jogoView.hidden = qual !== "jogo";
    if (resumoView) resumoView.hidden = qual !== "resumo";
  }

  function aplicarTemaCarreira(modoId) {
    for (const c of CARREIRAS_ALT) tela.classList.remove(c.temaClasse);
    if (modoId) {
      const def = carreiraPorId(modoId);
      if (def) tela.classList.add(def.temaClasse);
    }
  }

  function htmlBarraXpCarreira(st) {
    const proxNivel = Math.min(5, st.nivel + 1);
    const xpAtualBase = xpNecessarioParaNivel(st.nivel);
    const xpProx = xpNecessarioParaNivel(proxNivel);
    const pct =
      st.nivel >= 5
        ? 100
        : Math.max(0, Math.min(100, Math.round(((st.xp - xpAtualBase) / Math.max(1, xpProx - xpAtualBase)) * 100)));
    const label = st.nivel >= 5 ? "Nível máximo atingido!" : `${st.xp} / ${xpProx} XP`;
    return `
      <div class="carreira-xp-wrap">
        <div class="carreira-xp-track"><div class="carreira-xp-fill" style="width:${pct}%"></div></div>
        <span class="carreira-xp-txt">${label}</span>
      </div>`;
  }

  function tecladoVisivel() {
    if (tecladoForcado !== null) return tecladoForcado;
    return deveMostrarTecladoVirtualQte();
  }

  function sincronizarTecladoCarreira() {
    const vis = tecladoVisivel();
    if (tecladoWrap) tecladoWrap.hidden = !vis;
    if (btnToggleTeclado) {
      btnToggleTeclado.textContent = vis ? "Ocultar teclado" : "Teclado na tela";
    }
  }

  function montarTecladoCarreiraSeNecessario() {
    if (tecladoMontado || !tecladoWrap) return;
    tecladoMontado = true;
    tecladoWrap.replaceChildren();
    for (const rowStr of ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"]) {
      const row = document.createElement("div");
      row.className = "qte-teclado-row";
      for (const ch of rowStr) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "qte-key";
        b.textContent = ch;
        b.dataset.carreiraKey = ch;
        b.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          processarTeclaCarreira(ch);
        });
        row.appendChild(b);
      }
      tecladoWrap.appendChild(row);
    }
  }

  function aceitarPropostaSelecao(selecaoId) {
    limparTimersCarreira();
    turnoAtivo = false;
    window.removeEventListener("keydown", onKeydownCarreira, true);
    aplicarTemaCarreira(null);
    esconderTodasTelasMenu();
    const todosIds = SELECOES.map((s) => s.id);
    campanhaEstadoMemoria = criarEstadoCampanhaNovo(selecaoId, todosIds);
    campanhaEstadoMemoria.confiancaDiretoria = 72;
    salvarCampanhaAtiva(campanhaEstadoMemoria);
    if (els.telaCampanha) {
      els.telaCampanha.removeAttribute("hidden");
      els.telaCampanha.style.removeProperty("display");
    }
    const rConv = sugerirConvocacaoAutomatica23(campanhaEstadoMemoria.jogadores);
    if (rConv.ok && Array.isArray(rConv.ids)) {
      campanhaConvocadosPendentes = new Set(rConv.ids);
      aplicarConvocacaoNoEstado(campanhaEstadoMemoria, [...campanhaConvocadosPendentes]);
      salvarCampanhaAtiva(campanhaEstadoMemoria);
      mostrarPassoCampanha("hub");
      pintarCampanhaHub();
    } else {
      mostrarPassoCampanha("convocacao");
      pintarCampanhaConvocacaoLista();
    }
    window.scrollTo(0, 0);
  }

  function renderHubCarreiras(opts = {}) {
    aplicarTemaCarreira(null);
    mostrarSubView("hub");
    if (demissaoBanner && demissaoTexto) {
      if (opts.demitidoPor) {
        demissaoBanner.hidden = false;
        demissaoTexto.textContent = `A diretoria de ${opts.demitidoPor} perdeu a paciência com os resultados recentes e decidiu encerrar seu ciclo.`;
      } else {
        demissaoBanner.hidden = true;
      }
    }

    const vagas = gerarVagasSelecoesEmCrise(
      campanhaEstadoMemoria?.selecaoId ?? null,
      campanhaEstadoMemoria,
    );
    if (vagasLista) {
      vagasLista.replaceChildren();
      for (const v of vagas) {
        const card = document.createElement("div");
        card.className = "carreira-vaga-card";
        card.innerHTML = `
          <div class="carreira-vaga-topo">
            <img src="${urlBandeira(v.iso, 40)}" alt="" width="28" height="20" />
            <div>
              <strong>${escapeHtml(v.nome)}</strong>
              <div class="carreira-vaga-rank">Ranking FIFA #${v.rankPos}</div>
            </div>
          </div>
          <p class="carreira-vaga-motivo">${escapeHtml(v.motivo)}</p>`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn pri";
        btn.textContent = `Assumir ${v.nome}`;
        btn.addEventListener("click", () => aceitarPropostaSelecao(v.id));
        card.appendChild(btn);
        vagasLista.appendChild(card);
      }
    }

    const prog = carregarProgressoCarreirasAlt();
    if (altCards) {
      altCards.replaceChildren();
      for (const def of CARREIRAS_ALT) {
        const st = prog[def.id];
        const card = document.createElement("div");
        card.className = `carreira-alt-card ${def.cardClasse}`;
        const extra =
          def.id === "uber" && typeof st.nota === "number"
            ? ` · ⭐ ${st.nota.toFixed(2)}`
            : ` · ${st.feitos} feitos`;
        card.innerHTML = `
          <h4>${def.icone} ${def.nome}</h4>
          <p>${def.resumo}</p>
          <div class="carreira-alt-meta">${tituloNivelCarreira(def, st.nivel)} · R$ ${st.dinheiro}${extra} · ${st.upgrades.length}/3 upgrades</div>
          ${htmlBarraXpCarreira(st)}`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn pri";
        btn.textContent = `Trabalhar (${def.tituloJogo})`;
        btn.addEventListener("click", () => iniciarTurnoCarreira(def.id));
        card.appendChild(btn);
        altCards.appendChild(card);
      }
    }
  }

  function renderLojaUpgradesCarreira(carreiraId) {
    if (!lojaResumo) return;
    const def = carreiraPorId(carreiraId);
    const prog = carregarProgressoCarreirasAlt();
    const st = prog[def.id];
    lojaResumo.replaceChildren();

    const topo = document.createElement("div");
    topo.className = "carreira-loja-topo";
    topo.innerHTML = `<span class="carreira-secao-titulo" style="margin:0">🛒 Loja de Upgrades — ${def.nome}</span><span class="carreira-loja-saldo">Saldo: R$ ${st.dinheiro}</span>`;

    const grid = document.createElement("div");
    grid.className = "carreira-loja-grid";
    for (const up of def.upgrades) {
      const comprado = st.upgrades.includes(up.id);
      const card = document.createElement("div");
      card.className = "carreira-up-card" + (comprado ? " carreira-up-card--comprado" : "");
      card.innerHTML = `<strong>${up.icone} ${up.nome}</strong><small>${up.desc}</small>`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = comprado ? "btn sec" : "btn pri";
      btn.disabled = comprado || st.dinheiro < up.custo;
      btn.textContent = comprado ? "Comprado ✓" : `Comprar · R$ ${up.custo}`;
      btn.addEventListener("click", () => {
        const res = comprarUpgradeCarreira(prog, def.id, up.id);
        if (res.ok) renderLojaUpgradesCarreira(def.id);
      });
      card.appendChild(btn);
      grid.appendChild(card);
    }
    lojaResumo.append(topo, grid);
  }

  function animarBarraCarreira(ms) {
    if (!barra) return;
    barra.style.transition = "none";
    barra.style.transform = "scaleX(1)";
    barra.classList.remove("qte-barra--acerto", "qte-barra--falha");
    void barra.offsetWidth;
    barra.style.transition = `transform ${ms}ms linear`;
    barra.style.transform = "scaleX(0)";
  }

  function renderKeycapsCarreira(erroIdx = -1) {
    if (!keycapsWrap) return;
    keycapsWrap.replaceChildren();
    sequenciaAlvo.forEach((ch, i) => {
      const sp = document.createElement("span");
      sp.className = "carreira-keycap";
      if (i < idxLetraAtual) sp.classList.add("carreira-keycap--feita");
      else if (i === erroIdx) sp.classList.add("carreira-keycap--erro");
      else if (i === idxLetraAtual) sp.classList.add("carreira-keycap--ativa");
      sp.textContent = ch;
      keycapsWrap.appendChild(sp);
    });
  }

  function atualizarHudTurno() {
    if (!modoAtual) return;
    const prog = carregarProgressoCarreirasAlt();
    const st = prog[modoAtual];
    if (jogoRodada) jogoRodada.textContent = `${Math.min(rodadaAtual, TOTAL_RODADAS)} / ${TOTAL_RODADAS}`;
    if (jogoGanho) jogoGanho.textContent = `R$ ${ganhoTurno}`;
    if (jogoExtra) {
      const escudoTxt = escudoDisponivelNoTurno ? " · 🛡️" : "";
      jogoExtra.textContent =
        modoAtual === "uber" && typeof st?.nota === "number"
          ? `⭐ ${st.nota.toFixed(2)}${escudoTxt}`
          : `🔥 ${sequenciaAtual}${escudoTxt}`;
    }
  }

  function finalizarTurnoCarreira() {
    limparTimersCarreira();
    turnoAtivo = false;
    window.removeEventListener("keydown", onKeydownCarreira, true);
    if (!modoAtual) return;

    const def = carreiraPorId(modoAtual);
    const prog = carregarProgressoCarreirasAlt();
    const st = prog[def.id];
    const nivelAntes = st.nivel;
    st.dinheiro += ganhoTurno;
    st.feitos += acertosTurno;
    st.xp += acertosTurno * 28;
    st.melhorSequencia = Math.max(st.melhorSequencia, sequenciaAtual);
    if (def.id === "uber" && typeof st.nota === "number") {
      const deltaNota = (acertosTurno - (TOTAL_RODADAS - acertosTurno)) * 0.03;
      st.nota = Math.max(3.5, Math.min(5.0, Number((st.nota + deltaNota).toFixed(2))));
    }
    st.nivel = nivelPorXp(st.xp);
    const subiuNivel = st.nivel > nivelAntes;
    salvarProgressoCarreirasAlt(prog);

    mostrarSubView("resumo");
    if (resumoTitulo) {
      resumoTitulo.textContent = `${def.icone} Fim do Turno — ${def.tituloJogo}`;
    }
    if (resumoStats) {
      resumoStats.innerHTML = `
        <div><span>Acertos no turno</span><strong>${acertosTurno} / ${TOTAL_RODADAS}</strong></div>
        <div><span>Ganho do turno</span><strong>+R$ ${ganhoTurno}</strong></div>
        <div><span>Cargo atual</span><strong>${tituloNivelCarreira(def, st.nivel)}${subiuNivel ? " ⬆️" : ""}</strong></div>
        <div><span>Evolução (XP)</span>${htmlBarraXpCarreira(st)}</div>`;
    }

    if (resumoTarefas) {
      resumoTarefas.replaceChildren();
      if (historicoTurno.length > 0) {
        const tit = document.createElement("p");
        tit.className = "carreira-secao-titulo";
        tit.textContent = "📋 Resumo do Expediente";
        const ul = document.createElement("ul");
        ul.className = "carreira-tarefas-log";
        for (const item of historicoTurno) {
          const li = document.createElement("li");
          li.className = item.ok ? "carreira-tarefa-ok" : "carreira-tarefa-falha";
          li.innerHTML = `
            <span class="carreira-tarefa-status">${item.ok ? "✓" : "✗"}</span>
            <span class="carreira-tarefa-ico">${item.icone}</span>
            <span class="carreira-tarefa-txt">${escapeHtml(item.texto)}</span>
            <span class="carreira-tarefa-res">${item.ok ? `+R$ ${item.pagamento}` : escapeHtml(item.detalhe)}</span>`;
          ul.appendChild(li);
        }
        resumoTarefas.append(tit, ul);
        resumoTarefas.hidden = false;
      } else {
        resumoTarefas.hidden = true;
      }
    }

    renderLojaUpgradesCarreira(def.id);

    if (propostaRetorno) {
      const vagas = gerarVagasSelecoesEmCrise(
        campanhaEstadoMemoria?.selecaoId ?? null,
        campanhaEstadoMemoria,
      );
      const oferta = vagas[0];
      if (oferta) {
        propostaRetorno.hidden = false;
        propostaRetorno.innerHTML = `
          <p class="carreira-secao-titulo" style="margin-bottom:0.35rem">📩 Proposta para voltar ao futebol!</p>
          <p style="margin:0 0 0.65rem;font-size:0.88rem">
            A seleção de <strong>${escapeHtml(oferta.nome)}</strong> (FIFA #${oferta.rankPos}) entrou em contato: "${escapeHtml(oferta.motivo)}"
          </p>`;
        const btnAceitar = document.createElement("button");
        btnAceitar.type = "button";
        btnAceitar.className = "btn pri";
        btnAceitar.textContent = `Aceitar e treinar ${oferta.nome}`;
        btnAceitar.addEventListener("click", () => aceitarPropostaSelecao(oferta.id));
        propostaRetorno.appendChild(btnAceitar);
      } else {
        propostaRetorno.hidden = true;
      }
    }
  }

  function proximaRodadaCarreira() {
    limparTimersCarreira();
    rodadaAtual++;
    if (!modoAtual || rodadaAtual > TOTAL_RODADAS) {
      finalizarTurnoCarreira();
      return;
    }
    idxLetraAtual = 0;
    rodadaFalhouPorErro = false;
    aguardandoTeclasTurno = true;
    atualizarHudTurno();
    const def = carreiraPorId(modoAtual);
    const prog = carregarProgressoCarreirasAlt();
    const st = prog[def.id];
    const { multTempo, multPagamento } = multiplicadoresUpgradesCarreira(st);
    const multDif = multiplicadorTempoQtePorDificuldade();
    const multTouch = isDispositivoTouch() && tecladoVisivel() ? 1.25 : 1;

    const pool = tarefasDesbloqueadasCarreira(def, st.nivel);
    const tarefa = pool[Math.floor(Math.random() * pool.length)];
    tarefaAtualObj = { icone: tarefa.icone, texto: tarefa.texto };
    itemAtualPagamento = Math.round(tarefa.pagamento * multPagamento);
    sequenciaAlvo = Array.from({ length: tarefa.letras }, () => sortearLetraCarreira());

    if (promptIcone) promptIcone.textContent = tarefa.icone;
    if (promptTitulo) {
      promptTitulo.textContent =
        def.tipoGameplay === "sequencia"
          ? `${tarefa.texto} · R$ ${itemAtualPagamento}`
          : tarefa.texto;
    }
    if (promptFeedback) promptFeedback.textContent = "Leia e prepare-se…";
    if (keycapsWrap) {
      keycapsWrap.innerHTML = `<span class="carreira-aguarde-pill">⏳ Prepare-se…</span>`;
    }
    if (barra) {
      barra.style.transition = "none";
      barra.style.transform = "scaleX(1)";
      barra.classList.remove("qte-barra--acerto", "qte-barra--falha");
    }

    const baseMs = def.tempoBaseMs + Math.max(0, tarefa.letras - 1) * def.tempoPorLetraMs;
    const tempoMs = Math.round(baseMs * multTempo * multDif * multTouch);
    const leituraMs = calcularTempoLeituraMs(tarefa.texto);

    timerLeitura = setTimeout(() => {
      timerLeitura = null;
      if (!turnoAtivo) return;
      aguardandoTeclasTurno = false;
      if (promptFeedback) {
        promptFeedback.textContent =
          tarefa.letras > 1
            ? "Digite a sequência antes do tempo acabar!"
            : "Reaja rápido antes do tempo acabar!";
      }
      renderKeycapsCarreira();
      animarBarraCarreira(tempoMs);

      timerRodada = setTimeout(() => {
        if (!turnoAtivo) return;
        if (rodadaFalhouPorErro) {
          proximaRodadaCarreira();
          return;
        }
        sequenciaAtual = 0;
        if (tarefaAtualObj) {
          historicoTurno.push({
            icone: tarefaAtualObj.icone,
            texto: tarefaAtualObj.texto,
            ok: false,
            pagamento: 0,
            detalhe: "Tempo esgotado",
          });
        }
        atualizarHudTurno();
        if (promptFeedback) promptFeedback.textContent = def.msgTempo;
        barra?.classList.add("qte-barra--falha");
        renderKeycapsCarreira(idxLetraAtual);
        timerProxima = setTimeout(proximaRodadaCarreira, 850);
      }, tempoMs);
    }, leituraMs);
  }

  function processarTeclaCarreira(chUpper) {
    if (
      !turnoAtivo ||
      aguardandoInicioTurno ||
      aguardandoTeclasTurno ||
      rodadaFalhouPorErro ||
      timerProxima !== null ||
      !modoAtual
    ) {
      return;
    }
    const def = carreiraPorId(modoAtual);
    const alvo = sequenciaAlvo[idxLetraAtual];
    if (!alvo) return;
    if (chUpper === alvo) {
      idxLetraAtual++;
      renderKeycapsCarreira();
      if (idxLetraAtual >= sequenciaAlvo.length) {
        limparTimersCarreira();
        acertosTurno++;
        sequenciaAtual++;
        ganhoTurno += itemAtualPagamento;
        if (tarefaAtualObj) {
          historicoTurno.push({
            icone: tarefaAtualObj.icone,
            texto: tarefaAtualObj.texto,
            ok: true,
            pagamento: itemAtualPagamento,
            detalhe: "Concluído",
          });
        }
        atualizarHudTurno();
        barra?.classList.add("qte-barra--acerto");
        if (promptFeedback) {
          promptFeedback.textContent = `${def.msgAcerto} +R$ ${itemAtualPagamento}`;
        }
        timerProxima = setTimeout(proximaRodadaCarreira, 550);
      }
    } else if (escudoDisponivelNoTurno) {
      escudoDisponivelNoTurno = false;
      atualizarHudTurno();
      if (promptFeedback) {
        promptFeedback.textContent = `🛡️ Escudo salvou seu erro (${chUpper})! Continue com ${alvo}!`;
      }
    } else {
      rodadaFalhouPorErro = true;
      sequenciaAtual = 0;
      if (tarefaAtualObj) {
        historicoTurno.push({
          icone: tarefaAtualObj.icone,
          texto: tarefaAtualObj.texto,
          ok: false,
          pagamento: 0,
          detalhe: `Errou (${chUpper})`,
        });
      }
      atualizarHudTurno();
      barra?.classList.add("qte-barra--falha");
      renderKeycapsCarreira(idxLetraAtual);
      if (promptFeedback) {
        promptFeedback.textContent = `${def.msgErro} (${chUpper}) — aguardando o próximo…`;
      }
    }
  }

  function comecarTurnoAposPreparo() {
    if (!aguardandoInicioTurno || !turnoAtivo) return;
    aguardandoInicioTurno = false;
    proximaRodadaCarreira();
  }

  function onKeydownCarreira(e) {
    if (!turnoAtivo || timerProxima !== null) return;
    if (e.repeat) return;
    if (aguardandoInicioTurno) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        comecarTurnoAposPreparo();
      }
      return;
    }
    if (e.key.length !== 1) return;
    const up = e.key.toUpperCase();
    if (up < "A" || up > "Z") return;
    e.preventDefault();
    e.stopPropagation();
    processarTeclaCarreira(up);
  }

  function iniciarTurnoCarreira(modoId) {
    const def = carreiraPorId(modoId);
    esconderTodasTelasMenu();
    tela.removeAttribute("hidden");
    tela.style.removeProperty("display");
    modoAtual = def.id;
    aplicarTemaCarreira(def.id);
    mostrarSubView("jogo");
    montarTecladoCarreiraSeNecessario();
    sincronizarTecladoCarreira();

    const prog = carregarProgressoCarreirasAlt();
    const st = prog[def.id];
    const { temEscudo } = multiplicadoresUpgradesCarreira(st);
    escudoDisponivelNoTurno = temEscudo;

    if (jogoIcone) jogoIcone.textContent = def.icone;
    if (jogoTitulo) jogoTitulo.textContent = def.tituloJogo;
    if (jogoNivel) jogoNivel.textContent = tituloNivelCarreira(def, st.nivel);

    rodadaAtual = 0;
    acertosTurno = 0;
    ganhoTurno = 0;
    sequenciaAtual = 0;
    historicoTurno = [];
    tarefaAtualObj = null;
    turnoAtivo = true;
    aguardandoInicioTurno = true;
    atualizarHudTurno();
    if (jogoRodada) jogoRodada.textContent = `0 / ${TOTAL_RODADAS}`;
    if (promptIcone) promptIcone.textContent = def.icone;
    if (promptTitulo) promptTitulo.textContent = `Pronto para o expediente?`;
    if (promptFeedback) {
      promptFeedback.textContent = `${def.resumo} (${TOTAL_RODADAS} tarefas neste turno)`;
    }
    if (barra) {
      barra.style.transition = "none";
      barra.style.transform = "scaleX(1)";
      barra.classList.remove("qte-barra--acerto", "qte-barra--falha");
    }
    if (keycapsWrap) {
      keycapsWrap.replaceChildren();
      const btnStart = document.createElement("button");
      btnStart.type = "button";
      btnStart.className = "btn pri btn-carreira-comecar";
      btnStart.textContent = "Começar turno";
      btnStart.addEventListener("click", comecarTurnoAposPreparo);
      keycapsWrap.appendChild(btnStart);
    }
    window.addEventListener("keydown", onKeydownCarreira, true);
    window.scrollTo(0, 0);
  }

  function abrirTelaCarreiras(opts = {}) {
    limparTimersCarreira();
    turnoAtivo = false;
    window.removeEventListener("keydown", onKeydownCarreira, true);
    esconderTodasTelasMenu();
    if (els.jogoRoot) {
      els.jogoRoot.setAttribute("hidden", "");
      els.jogoRoot.style.display = "none";
    }
    tela.removeAttribute("hidden");
    tela.style.removeProperty("display");
    renderHubCarreiras(opts);
    window.scrollTo(0, 0);
  }

  btnToggleTeclado?.addEventListener("click", () => {
    tecladoForcado = !tecladoVisivel();
    sincronizarTecladoCarreira();
  });

  btnSairTurno?.addEventListener("click", () => {
    finalizarTurnoCarreira();
  });

  btnNovoTurno?.addEventListener("click", () => {
    if (modoAtual) iniciarTurnoCarreira(modoAtual);
  });

  btnVoltarHub?.addEventListener("click", () => {
    renderHubCarreiras({});
    window.scrollTo(0, 0);
  });

  btnVoltarMenu?.addEventListener("click", () => {
    limparTimersCarreira();
    turnoAtivo = false;
    window.removeEventListener("keydown", onKeydownCarreira, true);
    aplicarTemaCarreira(null);
    tela.setAttribute("hidden", "");
    tela.style.display = "none";
    if (els.telaInicio) {
      els.telaInicio.removeAttribute("hidden");
      els.telaInicio.style.removeProperty("display");
    }
  });

  window.__qwertyFootballAbrirTelaCarreiras = abrirTelaCarreiras;
  window.__qwertyFootballIniciarCarreiraAlt = iniciarTurnoCarreira;
})();

/* ==========================================================================
   Desvios Malucos (Plot Twists): Copa da Via Láctea & Perdidos no Pacífico
   ========================================================================== */

(function wirePlotTwists() {
  const tela = document.getElementById("tela-plot-twist");
  const jogoView = document.getElementById("twist-jogo-view");
  const resumoView = document.getElementById("twist-resumo-view");
  const iconeEl = document.getElementById("twist-icone");
  const tituloEl = document.getElementById("twist-titulo");
  const subEl = document.getElementById("twist-subtitulo");
  const metricasEl = document.getElementById("twist-metricas");
  const promptIco = document.getElementById("twist-prompt-icone");
  const promptTit = document.getElementById("twist-prompt-titulo");
  const promptDesc = document.getElementById("twist-prompt-desc");
  const keycapsWrap = document.getElementById("twist-keycaps");
  const promptFb = document.getElementById("twist-prompt-feedback");
  const barra = document.getElementById("twist-barra");
  const tecladoWrap = document.getElementById("twist-teclado-virtual");
  const btnToggleTec = document.getElementById("btn-twist-toggle-teclado");
  const btnSair = document.getElementById("btn-twist-sair");

  const resumoIco = document.getElementById("twist-resumo-icone");
  const resumoTit = document.getElementById("twist-resumo-titulo");
  const resumoTxt = document.getElementById("twist-resumo-texto");
  const resumoStats = document.getElementById("twist-resumo-stats");
  const resumoLog = document.getElementById("twist-resumo-log");
  const btnNovamente = document.getElementById("btn-twist-jogar-novamente");
  const btnVoltarMenu = document.getElementById("btn-twist-voltar-menu");

  if (!tela) return;

  /** @type {'space' | 'island' | null} */
  let modo = null;
  let ativo = false;
  let aguardandoInicio = false;
  let aguardandoTeclas = false;
  let falhouPorErro = false;
  let idxEtapa = -1;
  /** @type {any[]} */
  let etapas = [];
  /** @type {string[]} */
  let seqAlvo = [];
  let idxLetra = 0;
  /** @type {{ dia?: number, icone: string, titulo: string, ok: boolean, resumo: string }[]} */
  let historico = [];

  // Estado Space
  let golsTerra = 0;
  let golsAlien = 0;

  // Estado Island
  let comida = 55;
  let abrigo = 55;
  let moral = 60;

  /** @type {ReturnType<typeof setTimeout> | null} */
  let timerLeitura = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let timerEtapa = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let timerProx = null;
  let tecMontado = false;
  let tecForcado = null;

  function calcularTempoLeituraTwistMs(titulo, desc) {
    const len = String(titulo || "").length + String(desc || "").length;
    const baseLeitura = Math.min(4200, Math.max(1650, 850 + len * 26));
    const jitter = 400 + Math.floor(Math.random() * 900);
    return Math.round(baseLeitura + jitter);
  }

  function limparTimers() {
    if (timerLeitura !== null) {
      clearTimeout(timerLeitura);
      timerLeitura = null;
    }
    if (timerEtapa !== null) {
      clearTimeout(timerEtapa);
      timerEtapa = null;
    }
    if (timerProx !== null) {
      clearTimeout(timerProx);
      timerProx = null;
    }
  }

  function tecVisivel() {
    if (tecForcado !== null) return tecForcado;
    return deveMostrarTecladoVirtualQte();
  }

  function sincronizarTeclado() {
    const v = tecVisivel();
    if (tecladoWrap) tecladoWrap.hidden = !v;
    if (btnToggleTec) btnToggleTec.textContent = v ? "Ocultar teclado" : "Teclado na tela";
  }

  function montarTecladoSeNecessario() {
    if (tecMontado || !tecladoWrap) return;
    tecMontado = true;
    tecladoWrap.replaceChildren();
    for (const rowStr of ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"]) {
      const row = document.createElement("div");
      row.className = "qte-teclado-row";
      for (const ch of rowStr) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "qte-key";
        b.textContent = ch;
        b.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          processarTeclaTwist(ch);
        });
        row.appendChild(b);
      }
      tecladoWrap.appendChild(row);
    }
  }

  function atualizarHud() {
    if (!metricasEl) return;
    if (modo === "space") {
      const min = idxEtapa >= 0 && etapas[idxEtapa] ? `${etapas[idxEtapa].minuto}′` : "0′";
      metricasEl.innerHTML = `<span>🌍 ${golsTerra} × ${golsAlien} 👽</span><span>⏱️ ${min}</span><span>0.3G</span>`;
    } else {
      const et = idxEtapa >= 0 ? etapas[idxEtapa] : null;
      const diaLabel = et ? `Dia ${et.dia} · ${et.periodo}` : "Dia 1";
      metricasEl.innerHTML = `<span>📅 ${diaLabel}</span><span>🍖 ${comida}</span><span>⛺ ${abrigo}</span><span>🧠 ${moral}</span>`;
    }
  }

  function animarBarra(ms) {
    if (!barra) return;
    barra.style.transition = "none";
    barra.style.transform = "scaleX(1)";
    barra.classList.remove("qte-barra--acerto", "qte-barra--falha");
    void barra.offsetWidth;
    barra.style.transition = `transform ${ms}ms linear`;
    barra.style.transform = "scaleX(0)";
  }

  function renderKeycaps(erroIdx = -1) {
    if (!keycapsWrap) return;
    keycapsWrap.replaceChildren();
    seqAlvo.forEach((ch, i) => {
      const sp = document.createElement("span");
      sp.className = "carreira-keycap";
      if (i < idxLetra) sp.classList.add("carreira-keycap--feita");
      else if (i === erroIdx) sp.classList.add("carreira-keycap--erro");
      else if (i === idxLetra) sp.classList.add("carreira-keycap--ativa");
      sp.textContent = ch;
      keycapsWrap.appendChild(sp);
    });
  }

  function finalizarTwist() {
    limparTimers();
    ativo = false;
    window.removeEventListener("keydown", onKeydownTwist, true);
    if (jogoView) jogoView.hidden = true;
    if (resumoView) resumoView.hidden = false;

    const acertos = historico.filter((h) => h.ok).length;

    if (modo === "space") {
      const venceu = golsTerra > golsAlien;
      const empatou = golsTerra === golsAlien;
      if (resumoIco) resumoIco.textContent = venceu ? "🏆" : empatou ? "🌌" : "🛸";
      if (resumoTit) {
        resumoTit.textContent = venceu
          ? "A Terra Está Salva!"
          : empatou
            ? "Empate Cósmico — Revanche Marcada!"
            : "A Terra Virou Estacionamento Espacial!";
      }
      if (resumoTxt) {
        resumoTxt.textContent = venceu
          ? `A Seleção da Terra derrotou Xylos-9 por ${golsTerra} × ${golsAlien}! A FIFA acaba de inaugurar o Troféu Intergaláctico.`
          : empatou
            ? `Placar final ${golsTerra} × ${golsAlien} em gravidade zero. Os alienígenas concordaram em voltar na próxima Copa.`
            : `Xylos-9 venceu por ${golsAlien} × ${golsTerra}. Mas o capitão alienígena aceitou dar revanche!`;
      }
      if (resumoStats) {
        resumoStats.innerHTML = `
          <div><span>Placar Final</span><strong>🌍 ${golsTerra} × ${golsAlien} 👽</strong></div>
          <div><span>Lances Vencidos</span><strong>${acertos} / ${etapas.length}</strong></div>`;
      }
    } else {
      const sobreviveu = comida > 0 && abrigo > 0 && moral > 0;
      const totalDiasPassados = etapas.length ? etapas[etapas.length - 1].dia : 3;
      if (resumoIco) resumoIco.textContent = sobreviveu ? "🛶" : "🥥";
      if (resumoTit) {
        resumoTit.textContent = sobreviveu
          ? "Resgatados no Pacífico!"
          : "Resgate de Emergência!";
      }
      if (resumoTxt) {
        resumoTxt.textContent = sobreviveu
          ? `Após ${totalDiasPassados} dias de sobrevivência selvagem na ilha, a seleção volta para as Eliminatórias mais casca-grossa do que nunca!`
          : "Os recursos da ilha chegaram a zero, mas um barco pesqueiro encontrou a seleção acenando com os coletes de treino!";
      }
      if (resumoStats) {
        resumoStats.innerHTML = `
          <div><span>🍖 Comida</span><strong>${comida}</strong></div>
          <div><span>⛺ Abrigo</span><strong>${abrigo}</strong></div>
          <div><span>🧠 Moral</span><strong>${moral}</strong></div>
          <div><span>Eventos Vencidos</span><strong>${acertos} / ${historico.length}</strong></div>`;
      }
    }

    if (resumoLog) {
      resumoLog.replaceChildren();
      const tit = document.createElement("p");
      tit.className = "carreira-secao-titulo";
      tit.textContent = modo === "space" ? "📋 Lances da Copa da Via Láctea" : "📋 Diário da Ilha";
      const ul = document.createElement("ul");
      ul.className = "carreira-tarefas-log";
      for (const h of historico) {
        const li = document.createElement("li");
        li.className = h.ok ? "carreira-tarefa-ok" : "carreira-tarefa-falha";
        li.innerHTML = `
          <span class="carreira-tarefa-status">${h.ok ? "✓" : "✗"}</span>
          <span class="carreira-tarefa-ico">${h.icone}</span>
          <span class="carreira-tarefa-txt">${escapeHtml(h.titulo)}</span>
          <span class="carreira-tarefa-res">${escapeHtml(h.resumo)}</span>`;
        ul.appendChild(li);
      }
      resumoLog.append(tit, ul);
    }
    window.scrollTo(0, 0);
  }

  function aplicarResultadoEtapa(ok, motivoFalha) {
    const et = etapas[idxEtapa];
    if (!et) return;
    if (modo === "space") {
      if (ok) {
        if (et.tipo === "ataque") golsTerra++;
        historico.push({
          icone: et.icone,
          titulo: et.titulo,
          ok: true,
          resumo: et.tipo === "ataque" ? "GOL 🌍" : "Defesa ✓",
        });
      } else {
        if (et.tipo === "defesa") golsAlien++;
        historico.push({
          icone: et.icone,
          titulo: et.titulo,
          ok: false,
          resumo: et.tipo === "defesa" ? "Gol 👽" : motivoFalha,
        });
      }
    } else {
      const d = ok ? et.okDelta : et.falhaDelta;
      // Na virada da noite, há pequeno consumo natural de comida
      const consumoNoite = et.periodo === "Noite" ? -4 : 0;
      comida = Math.max(0, Math.min(100, comida + (d.comida ?? 0) + consumoNoite));
      abrigo = Math.max(0, Math.min(100, abrigo + (d.abrigo ?? 0)));
      moral = Math.max(0, Math.min(100, moral + (d.moral ?? 0)));
      historico.push({
        dia: et.dia,
        icone: et.icone,
        titulo: `Dia ${et.dia} (${et.periodo}) · ${et.jogadorNome}: ${et.titulo}`,
        ok,
        resumo: ok ? "Sobreviveu ✓" : motivoFalha,
      });
    }
    atualizarHud();
  }

  function mostrarResumoFimDeDiaIlha(diaConcluido) {
    limparTimers();
    aguardandoInicio = true;
    aguardandoTeclas = false;
    falhouPorErro = false;
    atualizarHud();

    const itensDia = historico.filter((h) => h.dia === diaConcluido);
    if (promptIco) promptIco.textContent = "🌅";
    if (promptTit) promptTit.textContent = `Fim do Dia ${diaConcluido}`;
    if (promptDesc) {
      const listaHtml = itensDia
        .map(
          (h) =>
            `<li class="${h.ok ? "carreira-tarefa-ok" : "carreira-tarefa-falha"}"><span class="carreira-tarefa-status">${h.ok ? "✓" : "✗"}</span><span class="carreira-tarefa-ico">${h.icone}</span><span class="carreira-tarefa-txt">${escapeHtml(h.titulo)}</span><span class="carreira-tarefa-res">${escapeHtml(h.resumo)}</span></li>`,
        )
        .join("");
      promptDesc.innerHTML = `<ul class="carreira-tarefas-log" style="margin-bottom:0.55rem">${listaHtml}</ul><span style="font-size:0.8rem;color:var(--muted)">Consumo da noite: -4 🍖 · Estoque atual: 🍖 ${comida} · ⛺ ${abrigo} · 🧠 ${moral}</span>`;
    }
    if (promptFb) promptFb.textContent = "Respire fundo antes de encarar o próximo dia.";
    if (barra) {
      barra.style.transition = "none";
      barra.style.transform = "scaleX(1)";
      barra.classList.remove("qte-barra--acerto", "qte-barra--falha");
    }
    if (keycapsWrap) {
      keycapsWrap.replaceChildren();
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn pri btn-carreira-comecar";
      btn.textContent = `Começar Dia ${diaConcluido + 1}`;
      btn.addEventListener("click", comecarAposPreparo);
      keycapsWrap.appendChild(btn);
    }
  }

  function avancarAposEtapa() {
    if (modo === "island" && (comida <= 0 || abrigo <= 0 || moral <= 0)) {
      finalizarTwist();
      return;
    }
    const etAtual = idxEtapa >= 0 ? etapas[idxEtapa] : null;
    const proxEt = etapas[idxEtapa + 1] ?? null;
    if (modo === "island" && etAtual && proxEt && proxEt.dia > etAtual.dia) {
      mostrarResumoFimDeDiaIlha(etAtual.dia);
      return;
    }
    proximaEtapa();
  }

  function proximaEtapa() {
    limparTimers();
    if (modo === "island" && (comida <= 0 || abrigo <= 0 || moral <= 0)) {
      finalizarTwist();
      return;
    }
    idxEtapa++;
    if (idxEtapa >= etapas.length) {
      finalizarTwist();
      return;
    }
    const et = etapas[idxEtapa];
    idxLetra = 0;
    falhouPorErro = false;
    aguardandoTeclas = true;
    seqAlvo = Array.from({ length: et.letras }, () => sortearLetraTwist());
    atualizarHud();

    if (promptIco) promptIco.textContent = et.icone;
    if (promptTit) {
      promptTit.textContent =
        modo === "space"
          ? `${et.minuto}′ — ${et.titulo}`
          : `Dia ${et.dia} (${et.periodo}) — ${et.titulo}`;
    }
    if (promptDesc) {
      if (modo === "island" && et.jogadorNome) {
        const attrLab = et.atributo === "ataque" ? "ATQ" : "DEF";
        const attrIco = et.atributo === "ataque" ? "⚔️" : "🛡️";
        promptDesc.innerHTML = `<span class="evento-efeito-chip" style="display:inline-block;margin-bottom:0.45rem">${attrIco} ${escapeHtml(et.jogadorNome)} (${escapeHtml(et.jogadorPos)}) · ${attrLab} ${et.jogadorStat}</span><br/>${escapeHtml(et.descricao)}`;
      } else {
        promptDesc.textContent = et.descricao;
      }
    }
    if (promptFb) promptFb.textContent = "Leia a situação e prepare-se…";
    if (keycapsWrap) {
      keycapsWrap.innerHTML = `<span class="carreira-aguarde-pill">⏳ Prepare-se…</span>`;
    }
    if (barra) {
      barra.style.transition = "none";
      barra.style.transform = "scaleX(1)";
      barra.classList.remove("qte-barra--acerto", "qte-barra--falha");
    }

    const multDif = multiplicadorTempoQtePorDificuldade();
    const multTouch = isDispositivoTouch() && tecVisivel() ? 1.25 : 1;
    const tempoMs = Math.round(et.tempoBaseMs * multDif * multTouch);
    const leituraMs = calcularTempoLeituraTwistMs(et.titulo, et.descricao);

    timerLeitura = setTimeout(() => {
      timerLeitura = null;
      if (!ativo) return;
      aguardandoTeclas = false;
      if (promptFb) promptFb.textContent = "Digite a sequência antes do tempo acabar!";
      renderKeycaps();
      animarBarra(tempoMs);

      timerEtapa = setTimeout(() => {
        if (!ativo) return;
        if (falhouPorErro) {
          avancarAposEtapa();
          return;
        }
        aplicarResultadoEtapa(false, "Tempo esgotado");
        if (promptFb) promptFb.textContent = et.msgFalha;
        barra?.classList.add("qte-barra--falha");
        renderKeycaps(idxLetra);
        timerProx = setTimeout(avancarAposEtapa, 950);
      }, tempoMs);
    }, leituraMs);
  }

  function processarTeclaTwist(chUpper) {
    if (!ativo || aguardandoInicio || aguardandoTeclas || falhouPorErro || timerProx !== null) return;
    const et = etapas[idxEtapa];
    const alvo = seqAlvo[idxLetra];
    if (!et || !alvo) return;
    if (chUpper === alvo) {
      idxLetra++;
      renderKeycaps();
      if (idxLetra >= seqAlvo.length) {
        limparTimers();
        aplicarResultadoEtapa(true, "");
        barra?.classList.add("qte-barra--acerto");
        if (promptFb) promptFb.textContent = et.msgAcerto;
        timerProx = setTimeout(avancarAposEtapa, 850);
      }
    } else {
      falhouPorErro = true;
      aplicarResultadoEtapa(false, `Errou (${chUpper})`);
      barra?.classList.add("qte-barra--falha");
      renderKeycaps(idxLetra);
      if (promptFb) promptFb.textContent = `${et.msgFalha} — aguardando próximo…`;
    }
  }

  function comecarAposPreparo() {
    if (!aguardandoInicio || !ativo) return;
    aguardandoInicio = false;
    proximaEtapa();
  }

  function onKeydownTwist(e) {
    if (!ativo || timerProx !== null) return;
    if (e.repeat) return;
    if (aguardandoInicio) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        comecarAposPreparo();
      }
      return;
    }
    if (e.key.length !== 1) return;
    const up = e.key.toUpperCase();
    if (up < "A" || up > "Z") return;
    e.preventDefault();
    e.stopPropagation();
    processarTeclaTwist(up);
  }

  function iniciarPlotTwist(qual) {
    limparTimers();
    esconderTodasTelasMenu();
    if (els.jogoRoot) {
      els.jogoRoot.setAttribute("hidden", "");
      els.jogoRoot.style.display = "none";
    }
    tela.removeAttribute("hidden");
    tela.style.removeProperty("display");
    tela.classList.remove("twist-theme-space", "twist-theme-island");
    tela.classList.add(qual === "space" ? "twist-theme-space" : "twist-theme-island");

    modo = qual;
    ativo = true;
    aguardandoInicio = true;
    falhouPorErro = false;
    idxEtapa = -1;
    historico = [];
    golsTerra = 0;
    golsAlien = 0;
    comida = 55;
    abrigo = 55;
    moral = 60;

    if (jogoView) jogoView.hidden = false;
    if (resumoView) resumoView.hidden = true;
    montarTecladoSeNecessario();
    sincronizarTeclado();

    if (qual === "space") {
      const craques = montarSelecaoDaTerra();
      etapas = gerarLancesCopaViaLactea(craques);
      if (iconeEl) iconeEl.textContent = "🛸";
      if (tituloEl) tituloEl.textContent = "Copa da Via Láctea";
      if (subEl) subEl.textContent = "Seleção da Terra × Armada Xylos-9";
      if (promptIco) promptIco.textContent = "🛸";
      if (promptTit) promptTit.textContent = "A Terra foi desafiada!";
      if (promptDesc) {
        const nomes = craques.slice(0, 4).map((c) => `${c.nome} (${c.pais})`).join(", ");
        promptDesc.textContent = `Uma armada alienígena paira sobre o estádio. Se perdermos, o planeta vira estacionamento orbital! Destaques da Seleção da Terra: ${nomes}.`;
      }
    } else {
      const jogadoresElenco =
        campanhaEstadoMemoria?.jogadores?.length
          ? campanhaEstadoMemoria.jogadores
          : SELECOES.find((s) => s.id === "bra")?.titulares ?? [];
      etapas = gerarDiasIlhaDeserta(jogadoresElenco);
      if (iconeEl) iconeEl.textContent = "🏝️";
      if (tituloEl) tituloEl.textContent = "Perdidos no Pacífico";
      if (subEl) subEl.textContent = "Sobrevivência na Ilha Deserta";
      if (promptIco) promptIco.textContent = "✈️";
      if (promptTit) promptTit.textContent = "Pouso de emergência na ilha!";
      if (promptDesc) {
        promptDesc.textContent =
          "Indo jogar um amistoso contra o Tahiti, a turbulência derrubou o avião da seleção numa ilha deserta. Sobreviva até conseguir escapar!";
      }
    }

    atualizarHud();
    if (promptFb) promptFb.textContent = "Prepare os dedos antes de começar!";
    if (barra) {
      barra.style.transition = "none";
      barra.style.transform = "scaleX(1)";
      barra.classList.remove("qte-barra--acerto", "qte-barra--falha");
    }
    if (keycapsWrap) {
      keycapsWrap.replaceChildren();
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn pri btn-carreira-comecar";
      btn.textContent = qual === "space" ? "Entrar em órbita!" : "Começar Dia 1";
      btn.addEventListener("click", comecarAposPreparo);
      keycapsWrap.appendChild(btn);
    }

    window.addEventListener("keydown", onKeydownTwist, true);
    window.scrollTo(0, 0);
  }

  function sairParaMenu() {
    limparTimers();
    ativo = false;
    window.removeEventListener("keydown", onKeydownTwist, true);
    tela.setAttribute("hidden", "");
    tela.style.display = "none";
    if (els.telaInicio) {
      els.telaInicio.removeAttribute("hidden");
      els.telaInicio.style.removeProperty("display");
    }
    window.scrollTo(0, 0);
  }

  btnToggleTec?.addEventListener("click", () => {
    tecForcado = !tecVisivel();
    sincronizarTeclado();
  });
  btnSair?.addEventListener("click", sairParaMenu);
  btnVoltarMenu?.addEventListener("click", sairParaMenu);
  btnNovamente?.addEventListener("click", () => {
    if (modo) iniciarPlotTwist(modo);
  });

  window.__qwertyFootballIniciarPlotTwist = iniciarPlotTwist;
})();

/* ==========================================================================
   Copa da Via Láctea: Hub do Torneio (8 Planetas) + Motor Real de Partida
   ========================================================================== */

(function wireCopaViaLactea() {
  const tela = document.getElementById("tela-copa-galaxia");
  const campeaoBanner = document.getElementById("galaxia-campeao-banner");
  const proximoCard = document.getElementById("galaxia-proximo-card");
  const chaveEl = document.getElementById("galaxia-chave");
  const btnJogar = document.getElementById("btn-galaxia-jogar");
  const btnSimular = document.getElementById("btn-galaxia-simular");
  const btnNova = document.getElementById("btn-galaxia-nova");
  const btnVoltar = document.getElementById("btn-galaxia-voltar");

  if (!tela) return;

  /** @type {ReturnType<typeof criarEstadoCopaViaLactea> | null} */
  let galaxiaEstado = null;

  function clonarElencoParaPartida(time) {
    return {
      titulares: time.titulares.map((j) => ({ ...j })),
      reservas: time.reservas.map((j) => ({ ...j })),
    };
  }

  function renderJogoCard(est, j) {
    const tH = est.timesPorId[j.homeId];
    const tA = est.timesPorId[j.awayId];
    const card = document.createElement("div");
    card.className =
      "galaxia-jogo-card" +
      (j.homeId === "terra" || j.awayId === "terra" ? " galaxia-jogo-card--terra" : "");

    const fmtPlacar = (g, pen) => {
      if (g == null) return "—";
      return pen != null ? `${g} (${pen})` : String(g);
    };

    const mkLinha = (t, g, pen, venceu) => {
      const div = document.createElement("div");
      div.className = "galaxia-jogo-linha" + (venceu ? " galaxia-jogo-linha--vencedor" : "");
      div.innerHTML = `<span><img src="${t.flag}" alt="" width="24" height="16" />${escapeHtml(t.nome)}</span><span class="galaxia-jogo-placar">${fmtPlacar(g, pen)}</span>`;
      return div;
    };

    card.append(
      mkLinha(tH, j.gh, j.penGh, j.winnerId === j.homeId),
      mkLinha(tA, j.ga, j.penGa, j.winnerId === j.awayId),
    );
    return card;
  }

  function pintarHubGalaxia() {
    if (!galaxiaEstado) galaxiaEstado = criarEstadoCopaViaLactea();
    const est = galaxiaEstado;

    if (chaveEl) {
      chaveEl.replaceChildren();
      const fases = [
        { tit: "Quartas de Final", jogos: est.quartas },
        { tit: "Semifinais", jogos: est.semi },
        { tit: "Final Galáctica", jogos: est.final },
      ];
      for (const f of fases) {
        const col = document.createElement("div");
        col.className = "galaxia-fase-col";
        const h = document.createElement("h3");
        h.className = "galaxia-fase-tit";
        h.textContent = f.tit;
        col.appendChild(h);
        if (f.jogos && f.jogos.length) {
          for (const j of f.jogos) col.appendChild(renderJogoCard(est, j));
        } else {
          const vazio = document.createElement("div");
          vazio.className = "galaxia-jogo-card";
          vazio.innerHTML = `<span style="font-size:0.8rem;color:var(--muted)">A definir…</span>`;
          col.appendChild(vazio);
        }
        chaveEl.appendChild(col);
      }
    }

    const prox = jogoAtualTerraCopaGalaxia(est);
    if (campeaoBanner) {
      if (est.fase === "fim" && est.campeaoId) {
        const camp = est.timesPorId[est.campeaoId];
        campeaoBanner.hidden = false;
        campeaoBanner.innerHTML =
          est.campeaoId === "terra"
            ? `🏆 <strong>SELEÇÃO DA TERRA CAMPEÃ DA VIA LÁCTEA!</strong> O planeta está salvo!`
            : `🛸 <strong>${escapeHtml(camp.nome)}</strong> conquistou a Copa da Via Láctea!`;
      } else {
        campeaoBanner.hidden = true;
      }
    }

    if (proximoCard) {
      if (prox) {
        const tH = est.timesPorId[prox.homeId];
        const tA = est.timesPorId[prox.awayId];
        const faseLab =
          est.fase === "quartas"
            ? "Quartas de Final"
            : est.fase === "semi"
              ? "Semifinal"
              : "Final Galáctica";
        proximoCard.hidden = false;
        proximoCard.innerHTML = `
          <span class="arb-estilo-pill">${faseLab}</span>
          <span class="galaxia-proximo-time"><img src="${tH.flag}" alt="" width="30" height="20" />${escapeHtml(tH.nome)}</span>
          <span style="color:var(--muted);font-weight:700">×</span>
          <span class="galaxia-proximo-time"><img src="${tA.flag}" alt="" width="30" height="20" />${escapeHtml(tA.nome)}</span>`;
      } else {
        proximoCard.hidden = true;
      }
    }

    if (btnJogar) btnJogar.hidden = !prox;
    if (btnSimular) btnSimular.hidden = !prox;
    if (btnNova) btnNova.hidden = est.fase !== "fim";
  }

  function abrirHubGalaxia(forcarNova = false) {
    if (forcarNova || !galaxiaEstado) {
      galaxiaEstado = criarEstadoCopaViaLactea();
    }
    esconderTodasTelasMenu();
    if (els.jogoRoot) {
      els.jogoRoot.setAttribute("hidden", "");
      els.jogoRoot.style.display = "none";
      els.jogoRoot.classList.remove("modo-galaxia");
    }
    tela.removeAttribute("hidden");
    tela.style.removeProperty("display");
    pintarHubGalaxia();
    window.scrollTo(0, 0);
  }

  function entrarPartidaCopaGalaxia() {
    if (!galaxiaEstado) galaxiaEstado = criarEstadoCopaViaLactea();
    const prox = jogoAtualTerraCopaGalaxia(galaxiaEstado);
    if (!prox) return;
    const cpuId = prox.homeId === "terra" ? prox.awayId : prox.homeId;
    const tTerra = galaxiaEstado.timesPorId.terra;
    const tAlien = galaxiaEstado.timesPorId[cpuId];

    tipoModoJogo = "galaxia";
    timeJogador = clonarElencoParaPartida(tTerra);
    timeCpu = clonarElencoParaPartida(tAlien);
    snapshotElencoLimpo();
    metaSelecaoJogador = {
      id: tTerra.id,
      nome: tTerra.nome,
      sigla: tTerra.sigla,
      iso: "xx",
      flagUrl: tTerra.flag,
    };
    metaSelecaoCpu = {
      id: tAlien.id,
      nome: tAlien.nome,
      sigla: tAlien.sigla,
      iso: "xx",
      flagUrl: tAlien.flag,
    };
    aplicarCabecalhosPainelSelecoes();
    esconderTodasTelasMenu();
    if (els.jogoRoot) {
      els.jogoRoot.removeAttribute("hidden");
      els.jogoRoot.style.removeProperty("display");
    }
    golsJogador = 0;
    golsCpu = 0;
    placarPenaltisPosDecisao = null;
    golsPorJogadorNaPartida.clear();
    fluxoForaDePartida = "pre_jogo";
    partidaAtiva = false;
    estadoGlobal = { minuto: 0, posseJogador: true, proximaZona: null };
    renderEscalacoes(null);
    atualizarPlacar();
    atualizarSubsHud();
    if (els.relogio) els.relogio.textContent = "0′";
    if (els.etapaTempo) els.etapaTempo.textContent = "—";
    if (els.log) {
      els.log.innerHTML = "";
      appendLog(
        `<strong>🛸 Copa da Via Láctea:</strong> ${tTerra.nome} × ${tAlien.nome} — valendo vaga na próxima fase galáctica!`,
      );
    }
    setZonaVisual(null);
    atualizarBtnCentroRodada();
    window.scrollTo(0, 0);
  }

  function finalizarJogoGalaxiaERetornarHub() {
    if (!galaxiaEstado) {
      abrirHubGalaxia(true);
      return;
    }
    const prox = jogoAtualTerraCopaGalaxia(galaxiaEstado);
    if (prox) {
      const terraEhHome = prox.homeId === "terra";
      const gh = terraEhHome ? golsJogador : golsCpu;
      const ga = terraEhHome ? golsCpu : golsJogador;
      prox.gh = gh;
      prox.ga = ga;
      if (gh > ga) {
        prox.winnerId = prox.homeId;
      } else if (ga > gh) {
        prox.winnerId = prox.awayId;
      } else {
        // Desempate por pênaltis cósmicos se empatou no tempo regulamentar
        let pH = 4;
        let pA = 4;
        const terraVencePen = Math.random() < 0.55;
        if (terraEhHome) {
          if (terraVencePen) pH = 5;
          else pA = 5;
        } else {
          if (terraVencePen) pA = 5;
          else pH = 5;
        }
        prox.penGh = pH;
        prox.penGa = pA;
        prox.winnerId = pH > pA ? prox.homeId : prox.awayId;
      }
      simularCpuFaseCopaGalaxia(galaxiaEstado, false);
      avancarFaseCopaGalaxia(galaxiaEstado);
    }
    abrirHubGalaxia(false);
  }

  btnJogar?.addEventListener("click", entrarPartidaCopaGalaxia);
  btnSimular?.addEventListener("click", () => {
    if (!galaxiaEstado) return;
    simularCpuFaseCopaGalaxia(galaxiaEstado, true);
    avancarFaseCopaGalaxia(galaxiaEstado);
    pintarHubGalaxia();
  });
  btnNova?.addEventListener("click", () => abrirHubGalaxia(true));
  btnVoltar?.addEventListener("click", () => {
    if (els.jogoRoot) els.jogoRoot.classList.remove("modo-galaxia");
    esconderTodasTelasMenu();
    if (els.telaInicio) {
      els.telaInicio.removeAttribute("hidden");
      els.telaInicio.style.removeProperty("display");
    }
    window.scrollTo(0, 0);
  });

  document.getElementById("btn-campanha-copa-galaxia")?.addEventListener("click", () => {
    abrirHubGalaxia(false);
  });

  window.__qwertyFootballAbrirCopaViaLactea = () => abrirHubGalaxia(false);
  window.__qwertyFootballFinalizarJogoGalaxia = finalizarJogoGalaxiaERetornarHub;
})();
