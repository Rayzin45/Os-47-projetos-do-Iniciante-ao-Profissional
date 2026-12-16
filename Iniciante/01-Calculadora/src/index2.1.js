// Modulos nativos do Node.js

import { createInterface } from "node:readline/promises";

// Modulos locais do projeto

import { somar, subtrair, multiplicar, dividir } from "./operacoes.js";

import {
  exibirMenu,
  exibirResultado,
  solicitarNumeros,
  solicitarOperacao,
} from "./interface.js";

import { validarOperacao, validarEntrada } from "./validacoes.js";

// Configuração da interface

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Função principal da calculadora

async function calculadora() {
  try {
    while (true) {
      exibirMenu();

      const op = await solicitarOperacao(rl);

      if (op === "0") {
        process.stdout.write("Saindo da calculadora...\n");
        break;
      }

      if (!validarOperacao(op)) {
        process.stdout.write("Erro: Operação inválida!\n");
        continue;
      }

      try {
        const [entrada1, entrada2] = await solicitarNumeros(rl);

        const num1 = validarEntrada(entrada1);
        const num2 = validarEntrada(entrada2);

        let resultado;

        switch (op) {
          case "1":
            resultado = somar(num1, num2);
            break;

          case "2":
            resultado = subtrair(num1, num2);
            break;

          case "3":
            resultado = multiplicar(num1, num2);
            break;

          case "4":
            resultado = dividir(num1, num2);
            break;
        }

        exibirResultado(resultado);
      } catch (error) {
        console.error(error.message);
      }
    }
  } finally {
    rl.close();
  }
}

calculadora().catch((error) => {
  process.stderr.write(`${error.message}\n`);
});
