function exibirMenu() {
  process.stdout.write(`
    ==========================
        Calculadora V2.1
    ==========================

    [1] Adição: +
    [2] Subtração: -
    [3] Multiplicação: *
    [4] Divisão: /
    [0] Sair

    `);
}

function exibirResultado(resultado) {
  process.stdout.write(`Resultado: ${resultado}\n`);
}

async function solicitarNumeros(rl) {
  const num1 = await rl.question("Digite o primeiro número: ");
  const num2 = await rl.question("Digite o segundo número: ");

  return [num1, num2];
}

async function solicitarOperacao(rl) {
  return (await rl.question("Escolha uma operação: ")).trim();
}

export { exibirMenu, exibirResultado, solicitarNumeros, solicitarOperacao };
