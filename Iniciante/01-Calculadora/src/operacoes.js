function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    throw new Error("Erro: Divisão por zero!");
  }

  return a / b;
}

function porcentagem(a, b) {
    return (a * b) / 100;
}

export { somar, subtrair, multiplicar, dividir, porcentagem };
