import { ZONE_LABEL, ZONES } from "./constants.js";

/** @typedef {(j: { nome: string }) => string} FmtNome */

/** @type {'normal' | 'galaxia'} */
let temaNarrativaAtual = "normal";

/** @param {'normal' | 'galaxia'} tema */
export function setTemaNarrativa(tema) {
  temaNarrativaAtual = tema === "galaxia" ? "galaxia" : "normal";
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const GALAXIA_ZONA_LABEL = {
  [ZONES.DEFESA_JOGADOR]: "Setor orbital defensivo",
  [ZONES.MEIO_CAMPO]: "Círculo gravitacional central",
  [ZONES.ATAQUE_JOGADOR]: "Área de plasma rival",
};

/**
 * Contexto do lance: sempre alinha “quem tem a bola” com a ação descrita.
 * `jogador` / `adversario` vêm de escolherDuelistas (meio: meia×meia; área: defesa sempre zagueiro, ataque 60% ata / 30% mei / 10% zag).
 * @param {object} p
 * @param {string} p.zona
 * @param {object} p.jogador
 * @param {object} p.adversario
 * @param {boolean} p.jogadorComBola
 * @param {FmtNome} [fmtNome]
 */
export function textoContextoPrimario(p, fmtNome = (j) => j.nome) {
  const eu = fmtNome(p.jogador);
  const ele = fmtNome(p.adversario);

  if (temaNarrativaAtual === "galaxia") {
    const setor = GALAXIA_ZONA_LABEL[p.zona] || "Estádio orbital";
    if (p.zona === ZONES.DEFESA_JOGADOR) {
      if (p.jogadorComBola) {
        return pick([
          `${setor}. ${eu} domina a esfera em gravidade 0.3G na saída; ${ele} dispara com propulsores para pressionar!`,
          `${setor}. ${eu} tenta sair jogando sob baixa gravidade enquanto ${ele} fecha o ângulo com quatro braços!`,
        ]);
      }
      return pick([
        `${setor}. ${ele} se teletransporta para a entrada da área com a bola; ${eu} recua no limite para travar o avanço alienígena!`,
        `${setor}. ${ele} desliza pelo gramado luminoso buscando o chute de plasma; ${eu} fecha o corredor defensivo!`,
      ]);
    }
    if (p.zona === ZONES.MEIO_CAMPO) {
      if (p.jogadorComBola) {
        return pick([
          `${setor}. ${eu} conduz a bola flutuando no meio-campo orbital; ${ele} estica os tentáculos tentando o desarme!`,
          `${setor}. ${eu} dita o ritmo terráqueo no centro da nave-estádio; ${ele} gruda na marcação com sensores ligados!`,
        ]);
      }
      return pick([
        `${setor}. ${ele} distribui passes telepáticos no meio-campo; ${eu} pressiona para cortar a transmissão alienígena!`,
        `${setor}. ${ele} flutua com a posse no círculo central; ${eu} fecha os espaços em gravidade reduzida!`,
      ]);
    }
    if (p.zona === ZONES.ATAQUE_JOGADOR) {
      if (p.jogadorComBola) {
        return pick([
          `${setor}. ${eu} encara ${ele} na área alienígena — um drible orbital abre caminho livre para o gol a laser!`,
          `${setor}. ${eu} parte pra cima de ${ele} desviando de tentáculos na entrada da área rival!`,
        ]);
      }
      return pick([
        `${setor}. ${ele} tenta sair da defesa acionando o campo de força; ${eu} aperta a marcação lá na frente!`,
        `${setor}. ${ele} prepara lançamento interplanetário da defesa; ${eu} tenta roubar a bola no campo ofensivo!`,
      ]);
    }
    return `${setor}. ${eu} e ${ele} colidem num duelo cósmico decisivo!`;
  }

  const setor = ZONE_LABEL[p.zona] || p.zona;

  if (p.zona === ZONES.DEFESA_JOGADOR) {
    if (p.jogadorComBola) {
      return `${setor}. ${eu} tem a bola na saída da defesa; ${ele} avança da linha de ataque para pressionar e tentar roubar.`;
    }
    return `${setor}. ${ele} desce com a bola buscando infiltrar na última linha; ${eu} recua para fechar espaço e cortar a jogada.`;
  }

  if (p.zona === ZONES.MEIO_CAMPO) {
    if (p.jogadorComBola) {
      return `${setor}. ${eu} comanda o meio com a posse; ${ele} gruda na marcação e disputa cada toque.`;
    }
    return `${setor}. ${ele} organiza o jogo com a bola no miolo; ${eu} pressiona, fecha linhas de passe e força o duelo.`;
  }

  if (p.zona === ZONES.ATAQUE_JOGADOR) {
    if (p.jogadorComBola) {
      return `${setor}. ${eu} encara ${ele} na referência da área rival, com opção de arrastar ou tocar na profundidade.`;
    }
    return `${setor}. ${ele} tenta progressão com a bola na zona alta; ${eu} volta na marcação para travar a subida.`;
  }

  return `${setor}. ${eu} e ${ele} se encontram no lance decisivo.`;
}

/**
 * Resultado do duelo coerente com posse: vitória do humano = sucesso na ação que o QTE representa (ataque ou defesa).
 * @param {object} p
 * @param {boolean} p.venceu
 * @param {boolean} p.jogadorComBola
 * @param {FmtNome} [fmtNome]
 */
export function textoResultadoPrimario(p, fmtNome = (j) => j.nome) {
  const j = fmtNome(p.jogador);
  const a = fmtNome(p.adversario);
  const com = p.jogadorComBola;

  if (temaNarrativaAtual === "galaxia") {
    if (p.zona === ZONES.DEFESA_JOGADOR) {
      if (com) {
        return p.venceu
          ? `${j} dá um chapéu em gravidade zero sobre ${a} e limpa o setor defensivo da Terra!`
          : `${a} intercepta a saída com um tentáculo elástico e rouba a bola perto da área!`;
      }
      return p.venceu
        ? `Carrinho cósmico perfeito! ${j} antecipa o teletransporte de ${a} e corta o ataque alienígena!`
        : `${a} ativa propulsores extras, deixa ${j} para trás e invade a área terráquea!`;
    }
    if (p.zona === ZONES.MEIO_CAMPO) {
      if (com) {
        return p.venceu
          ? `${j} vence a disputa gravitacional contra ${a} e lança a Seleção da Terra ao ataque!`
          : `${a} captura a bola num feixe trator e vira o contra-ataque intergaláctico!`;
      }
      return p.venceu
        ? `${j} corta o passe telepático de ${a} e recupera o controle para a humanidade!`
        : `${a} flutua acima da marcação de ${j} e mantém o domínio alienígena no meio!`;
    }
    if (p.zona === ZONES.ATAQUE_JOGADOR) {
      if (com) {
        return p.venceu
          ? `${j} dá nó nos tentáculos de ${a} e abre clareira espacial para finalizar!`
          : `${a} ergue um paredão orbital, desarma ${j} e afasta o perigo!`;
      }
      return p.venceu
        ? `${j} pressiona os sensores de ${a}, força o erro e retoma a posse no ataque!`
        : `${a} escapa da pressão de ${j} em velocidade de dobra e sai jogando!`;
    }
    return p.venceu
      ? `${j} vence o duelo cósmico contra ${a}!`
      : `${a} leva a melhor na disputa orbital sobre ${j}!`;
  }

  if (p.zona === ZONES.DEFESA_JOGADOR) {
    if (com) {
      if (p.venceu) {
        return `${j} se livra da pressão de ${a}, protege a bola e acha a saída — a defesa respira.`;
      }
      return `${a} acerta o bote, desarma ${j} e recupera a posse na entrada da área.`;
    }
    if (p.venceu) {
      return `${j} antecipa o lance, fecha o corredor e corta a infiltração de ${a}.`;
    }
    return `${a} protege a bola na disputa, ganha o corpo e mantém o ataque vivo em campo.`;
  }

  if (p.zona === ZONES.MEIO_CAMPO) {
    if (com) {
      if (p.venceu) {
        return `${j} vence o mano a mano com a posse e impõe o ritmo no meio.`;
      }
      return `${a} desarma ${j}, rouba no miolo e vira o campo de ataque.`;
    }
    if (p.venceu) {
      return `${j} recupera no combate, tira a bola de ${a} e devolve o controle ao time.`;
    }
    return `${a} segura a marcação de ${j}, conduz de lado e mantém o comando no meio.`;
  }

  if (p.zona === ZONES.ATAQUE_JOGADOR) {
    if (com) {
      if (p.venceu) {
        return `${j} ganha o corpo, abre ângulo e deixa ${a} para trás — a defesa rival pede cobertura.`;
      }
      return `${a} fecha bem a porta, desarma ${j} e afasta o perigo da área.`;
    }
    if (p.venceu) {
      return `${j} pressiona com critério, força o erro de ${a} e mata o avanço na lateral do ataque.`;
    }
    return `${a} sustenta a posse na subida, segura o duelo e segue na progressão.`;
  }

  if (p.venceu) {
    return `${j} leva a melhor no lance e redefine o duelo.`;
  }
  return `${a} prevalece no mano a mano e muda o rumo da jogada.`;
}

/**
 * @param {boolean} chuteJogador
 * @param {{ penalti?: boolean }} [opts]
 */
export function textoTransicaoGoleiro(chuteJogador, opts) {
  const penalti = opts?.penalti === true;
  if (temaNarrativaAtual === "galaxia") {
    if (penalti) {
      return chuteJogador
        ? "Pênalti intergaláctico para a Terra — cobrança em 0.3G contra o goleiro alienígena!"
        : "Pênalti orbital para os alienígenas — o goleiro da Terra tenta salvar o planeta!";
    }
    return chuteJogador
      ? "A defesa alienígena entrou em pane — sobra cara a cara com o goleiro de três cabeças!"
      : "Escudo defensivo rompido! O atacante extraterrestre prepara o disparo de plasma!";
  }
  if (penalti) {
    if (chuteJogador) {
      return "Pênalti a favor — cobrança × goleiro.";
    }
    return "Pênalti do adversário — duelo goleiro × cobrador.";
  }
  if (chuteJogador) {
    return "A zaga não conteve — sobra finalização cara a cara com o goleiro.";
  }
  return "A defesa cedeu espaço: o atacante entra na grande área para bater no gol.";
}

/** @param {FmtNome} [fmtNome] */
export function textoFaltaMarcada(j, fmtNome = (x) => x.nome) {
  if (temaNarrativaAtual === "galaxia") {
    return `${fmtNome(j)} comete uma infração espacial fora das leis da gravidade!`;
  }
  return `${fmtNome(j)} comete uma falta.`;
}

/** @param {FmtNome} [fmtNome] */
export function textoCartaoAmarelo(j, fmtNome = (x) => x.nome) {
  if (temaNarrativaAtual === "galaxia") {
    return `Advertência galáctica — ${fmtNome(j)} recebe cartão amarelo de plasma!`;
  }
  return `Segunda falta no jogo — ${fmtNome(j)} recebe cartão amarelo.`;
}

/** @param {FmtNome} [fmtNome] */
export function textoExpulsao(j, fmtNome = (x) => x.nome) {
  if (temaNarrativaAtual === "galaxia") {
    return `Expulsão orbital! ${fmtNome(j)} é enviado para a câmara de descompressão — o time perde 7% em ataque e defesa pelo restante do jogo!`;
  }
  return `Terceira falta — ${fmtNome(j)} é expulso. O time fica um jogador a menos e o elenco perde 7% em ataque e defesa pelo restante da partida.`;
}

/**
 * Após falta do zagueiro na área (tecla errada ou infração equivalente).
 * @param {FmtNome} [fmtNome]
 */
export function textoPenaltiMarcadoPorFalta(j, fmtNome = (x) => x.nome) {
  if (temaNarrativaAtual === "galaxia") {
    return `Dentro da área de plasma, a falta de ${fmtNome(j)} é punida com pênalti intergaláctico!`;
  }
  return `Dentro da área, a infração de ${fmtNome(j)} é punida com pênalti.`;
}

/** Quem sofreu a falta fica lesionado e precisa sair de campo. @param {FmtNome} [fmtNome] */
export function textoLesaoPorFalta(j, fmtNome = (x) => x.nome) {
  if (temaNarrativaAtual === "galaxia") {
    return `${fmtNome(j)} sofre sobrecarga gravitacional no choque e precisa ser teletransportado para a enfermaria!`;
  }
  return `${fmtNome(j)} sente o choque da entrada e não pode continuar — lesão; precisa ser substituído.`;
}

/**
 * Pós-jogo (Copa): previsão de retorno. `nomeJaEscapado` = nome já sanitizado para HTML.
 * @param {number} partidasFora quantos jogos não pode ser titular (0 = ok no próximo)
 */
export function textoPronosticoLesaoCopa(partidasFora, nomeJaEscapado) {
  if (partidasFora <= 0) {
    return `${nomeJaEscapado} — após exames, fica liberado para o próximo jogo (só precisou sair desta partida).`;
  }
  if (partidasFora === 1) {
    return `${nomeJaEscapado} — ficará pelo menos um jogo de fora; só poderá ficar no banco até cumprir o prazo.`;
  }
  return `${nomeJaEscapado} — ficará pelo menos ${partidasFora} jogos de fora; só no banco até cumprir o prazo.`;
}

/**
 * @param {object} p
 * @param {boolean} p.venceu
 * @param {boolean} p.chuteJogador você no ataque (chute) ou no gol (defesa)
 * @param {boolean} [p.penalti]
 * @param {FmtNome} [fmtNome]
 */
export function textoDueloGoleiro(p, fmtNome = (j) => j.nome) {
  const at = fmtNome(p.atacante);
  const gl = fmtNome(p.goleiro);
  const pen = p.penalti === true;

  if (temaNarrativaAtual === "galaxia") {
    if (p.chuteJogador) {
      if (p.venceu) {
        return pen
          ? `${at} desloca ${gl} em câmera lenta orbital — GOLAÇO DA TERRA na rede a laser!`
          : `${at} manda uma bomba supersônica! ${gl} tenta se teletransportar pro canto, mas a bola explode no fundo do gol!`;
      }
      return pen
        ? `${gl} estica um tentáculo de 4 metros e agarra o pênalti de ${at}!`
        : `${gl} ativa o escudo magnético e defende a queima-roupa o chute de ${at}!`;
    }
    if (p.venceu) {
      return pen
        ? `DEFESA CÓSMICA! ${gl} voa em 0.3G e espalma o pênalti de plasma de ${at}!`
        : `${gl} fecha o ângulo com luvas de amianto e salva a Terra do chute de ${at}!`;
    }
    return pen
      ? `${at} dispara um raio da marca penal; ${gl} quase alcança, mas é gol alienígena!`
      : `${at} acerta um chute gravitacional indefensável — bola no ângulo de ${gl}!`;
  }

  if (p.chuteJogador) {
    if (p.venceu) {
      if (pen) {
        return `${at} cobra com calma da marca da cal; ${gl} parte para um canto, mas a bola vai no outro — gol.`;
      }
      return `${at} enche o pé; o goleiro ${gl} ainda reage, mas não alcança — bola no fundo das redes.`;
    }
    if (pen) {
      return `${gl} lê a batida e encaixa a defesa na hora — pênalti defendido.`;
    }
    return `${gl} fecha o ângulo, estica o braço e encaixa a defesa. O estádio segura o grito.`;
  }

  if (p.venceu) {
    if (pen) {
      return `No pênalti, ${gl} vai firme ao canto e empurra a finalização de ${at} — defesa.`;
    }
    return `${gl} sai no contrapé, fecha o arco e nega o gol a ${at}.`;
  }
  if (pen) {
    return `${at}, da marca dos onze metros, bate seco; ${gl} ainda desvia, mas a bola entra — gol.`;
  }
  return `${at} converte: a bola passa raspando as luvas de ${gl} e entra.`;
}

/**
 * Após vencer o QTE contra o goleiro, o chute ainda pode sair ruim.
 * @param {{ nome: string }} atacante
 * @param {FmtNome} [fmtNome]
 */
export function textoChuteParaForaAposDuelo(atacante, fmtNome = (j) => j.nome) {
  const at = fmtNome(atacante);
  if (temaNarrativaAtual === "galaxia") {
    return `${at} já tinha vencido o goleiro, mas pegou forte demais na gravidade zero — a bola entrou em órbita rumo a Saturno!`;
  }
  return `${at} tinha o goleiro batido, mas a finalização sobe demais — bola na arquibancada.`;
}
