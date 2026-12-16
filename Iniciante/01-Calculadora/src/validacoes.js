function validarOperacao(op) {
  return ["1", "2", "3", "4"].includes(op);
}

function validarEntrada(entrada) {
  if (entrada.trim() === "") {
    throw new Error("Erro: Preencha o número!");
  }

  const numero = Number(entrada);

  if (!Number.isFinite(numero)) {
    throw new Error("Erro: Entrada inválida!");
  }

  return numero;
}

export { validarOperacao, validarEntrada };
