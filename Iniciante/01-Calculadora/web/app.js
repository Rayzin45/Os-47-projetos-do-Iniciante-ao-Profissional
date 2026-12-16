import {
  somar,
  subtrair,
  multiplicar,
  dividir,
  porcentagem,
} from "../src/operacoes.js";

const visor = document.querySelector("#visor");

const numeros = document.querySelectorAll(".numero");

const operadores = document.querySelectorAll(".operador");

const controles = document.querySelectorAll(".controle");

let valorAtual = "0";

let primeiroOperando = null;

let operadorSelecionado = null;

let aguardandoSegundoOperando = false;

let ocorreuErro = false;

let resultadoExibido = false;

function formatarResultado(resultado) {
  return String(Number(resultado.toPrecision(12)));
}

function adicionarNumero(numero) {
  if (ocorreuErro) {
    limparVisor();
  }

  if (aguardandoSegundoOperando || resultadoExibido) {
    valorAtual = "0";
    aguardandoSegundoOperando = false;
    resultadoExibido = false;
  }

  if (numero === "." && valorAtual.includes(".")) {
    return;
  }

  if (valorAtual === "0" && numero !== ".") {
    valorAtual = numero;
  } else {
    valorAtual += numero;
  }

  atualizarVisor();
}

function atualizarVisor() {
  visor.value = valorAtual;
}

function limparVisor() {
  valorAtual = "0";
  primeiroOperando = null;
  operadorSelecionado = null;
  aguardandoSegundoOperando = false;
  ocorreuErro = false;
  resultadoExibido = false;

  atualizarVisor();
}

function apagarDigito() {
  if (ocorreuErro) {
    limparVisor();
    return;
  }

  if (aguardandoSegundoOperando) {
    return;
  }

  if (valorAtual.includes("e")) {
    valorAtual = "0";
    resultadoExibido = false;
    atualizarVisor();
    return;
  }

  valorAtual = valorAtual.slice(0, -1);

  if (valorAtual === "" || valorAtual === "-") {
    valorAtual = "0";
  }

  resultadoExibido = false;

  atualizarVisor();
}
function selecionarOperador(operador) {
  if (ocorreuErro) {
    return;
  }

  if (aguardandoSegundoOperando) {
    operadorSelecionado = operador;
    return;
  }

  if (primeiroOperando !== null && operadorSelecionado !== null) {
    calcular();

    if (ocorreuErro) {
      return;
    }
  }

  primeiroOperando = Number(valorAtual);
  operadorSelecionado = operador;
  aguardandoSegundoOperando = true;
  resultadoExibido = false;
}

function calcular() {
  if (
    primeiroOperando === null ||
    operadorSelecionado === null ||
    aguardandoSegundoOperando
  ) {
    return;
  }

  const segundoOperando = Number(valorAtual);

  resultadoExibido = false;

  try {
    let resultado;

    switch (operadorSelecionado) {
      case "+":
        resultado = somar(primeiroOperando, segundoOperando);
        break;
      case "-":
        resultado = subtrair(primeiroOperando, segundoOperando);
        break;
      case "*":
        resultado = multiplicar(primeiroOperando, segundoOperando);
        break;
      case "/":
        resultado = dividir(primeiroOperando, segundoOperando);
        break;
      case "%":
        resultado = porcentagem(primeiroOperando, segundoOperando);
        break;

      default:
        throw new Error("Operador inválido");
    }

    if (!Number.isFinite(resultado)) {
      throw new Error("Resultado inválido!");
    }

    valorAtual = formatarResultado(resultado);

    resultadoExibido = true;

    primeiroOperando = null;
    operadorSelecionado = null;
    aguardandoSegundoOperando = false;

    atualizarVisor();
  } catch (error) {
    exibirErro(error.message);
  }
}

function exibirErro(mensagem) {
  limparVisor();

  ocorreuErro = true;

  visor.value = mensagem;
}

numeros.forEach((botao) => {
  botao.addEventListener("click", () => {
    adicionarNumero(botao.dataset.value);
  });
});

operadores.forEach((botao) => {
  botao.addEventListener("click", () => {
    selecionarOperador(botao.dataset.value);
  });
});

controles.forEach((botao) => {
  botao.addEventListener("click", () => {
    const acao = botao.dataset.action;

    switch (acao) {
      case "calcular":
        calcular();
        break;

      case "limpar":
        limparVisor();
        break;

      case "apagar":
        apagarDigito();
        break;
    }
  });
});
