const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado:
      "1. Como você prefere acompanhar uma partida de futebol?",
    alternativas: [
      {
        texto: "A) No estádio, sentindo a energia da torcida e pulando o jogo inteiro.",
        afirmacoes: ""
      },
            {
        texto: "B) Confortavelmente no sofá de casa, prestando atenção na transmissão e nos replays.",
        afirmacoes: ""
      }
      
    ],
  },

   {
    enunciado:
      "2. Quando o seu time está jogando, qual é a sua atitude principal?",
    alternativas: [
      {
        texto: "A) Totalmente emotivo: grito, comemoro e sofro a cada lance do jogo.",
        afirmacoes: ""
      },
            {
        texto: "B) Analítico e racional: observo a tática do técnico, as substituições e os erros individuais.=",
        afirmacoes: ""
      }
      
    ],
  },

   {
    enunciado:
      "3. O que mais te atrai no mundo do futebol no dia a dia?",
    alternativas: [
      {
        texto: "A) A paixão pelo meu time do coração (só acompanho e me importo com os jogos dele).",
        afirmacoes: ""
      },
            {
        texto: "B) O esporte em geral (gosto de assistir a partidas de várias ligas, campeonatos europeus e acompanhar notícias do mercado de transferências).",
        afirmacoes: ""
      }
      
    ],
  },

  {
    enunciado:
      "4. Como você encara o futebol na sua vida?",
    alternativas: [
      {
        texto: "A) Um espetáculo para assistir, torcer e se entreter nos momentos de lazer.",
        afirmacoes: ""
      },
            {
        texto: "B) Algo praticado ativamente (gosto de jogar uma pelada / futebol com os amigos semanalmente).",
        afirmacoes: ""
      }
      
    ],
  },

    {
    enunciado:
      "5. Qual tipo de vitória traz mais satisfação para você?",
    alternativas: [
      {
        texto: "A) A vitória com direito a show e goleada, jogando de forma bonita e ofensiva.",
        afirmacoes: ""
      },
            {
        texto: "B) A vitória raçuda de 1 x 0 aos 45 minutos do segundo tempo, no sofrimento.",
        afirmacoes: ""
      }
      
    ],
  },

];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  mostraAlternativas();
}

function mostraAlternativas() {
  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativas = document.createElement("button");
    botaoAlternativas.textContent = alternativa.texto;
    botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
    caixaAlternativas.appendChild(botaoAlternativas);
  }
}

function respostaSelecionada(opcaoSelecionada) {
  const afirmacoes = opcaoSelecionada.afirmacoes;
  historiaFinal += afirmacoes + " ";
  atual++;
  mostraPergunta();
}

mostraPergunta();