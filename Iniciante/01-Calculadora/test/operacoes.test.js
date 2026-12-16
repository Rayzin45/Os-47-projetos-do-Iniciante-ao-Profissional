import { describe, test } from "node:test";
import assert from "node:assert/strict";

import {
    somar,
    subtrair,
    multiplicar,
    dividir,
    porcentagem,
} from "../src/operacoes.js";

describe("Adição", () => {
    test("soma números positivos", () => {
        assert.equal(somar(10, 5), 15);
    });

    test("soma um número negativo e um positivo", () => {
        assert.equal(somar(-10, 5), -5);
    });

    test("soma números decimais", () => {
        assert.equal(somar(2.5, 1.5), 4);
    });

    test("soma dois zeros", () => {
        assert.equal(somar(0, 0), 0);
    });

    test("soma 0.1 e 0.2 respeitando a precisão de ponto flutuante", () => {
        const resultado = somar(0.1, 0.2);
        assert.ok(Math.abs(resultado - 0.3) < 1e-12);
    });
});

describe("Subtração", () => {
    test("subtrai números positivos", () => {
        assert.equal(subtrair(10, 5), 5);
    });

    test("retorna um resultado negativo", () => {
        assert.equal(subtrair(5, 10), -5);
    });

    test("subtrai números negativos", () => {
        assert.equal(subtrair(-5, -3), -2);
    });

    test("subtrai zero", () => {
        assert.equal(subtrair(10, 0), 10);
    });

    test("subtrai números decimais", () => {
        assert.equal(subtrair(5.5, 2.5), 3);
    });
});

describe("Multiplicação", () => {
    test("multiplica números positivos", () => {
        assert.equal(multiplicar(5, 4), 20);
    });

    test("multiplica um negativo por um positivo", () => {
        assert.equal(multiplicar(-5, 4), -20);
    });

    test("multiplica números decimais", () => {
        assert.equal(multiplicar(2.5, 2), 5);
    });

    test("multiplica por zero", () => {
        assert.equal(multiplicar(10, 0), 0);
    });

    test("multiplica dois números negativos", () => {
        assert.equal(multiplicar(-5, -4), 20);
    });
});

describe("Divisão", () => {
    test("divide números positivos", () => {
        assert.equal(dividir(20, 4), 5);
    });

    test("divide um negativo por um positivo", () => {
        assert.equal(dividir(-20, 4), -5);
    });

    test("retorna um resultado decimal", () => {
        assert.equal(dividir(5, 2), 2.5);
    });

    test("divide zero por um número diferente de zero", () => {
        assert.equal(dividir(0, 5), 0);
    });

    test("rejeita divisão de um número por zero", () => {
        assert.throws(() => dividir(10, 0), /Divisão por zero/i);
    });

    test("rejeita zero dividido por zero", () => {
        assert.throws(() => dividir(0, 0), /Divisão por zero/i);
    });

    test("rejeita o divisor -0", () => {
        assert.throws(() => dividir(10, -0), /Divisão por zero/i);
    });
});

describe("Porcentagem", () => {
    // Contrato do projeto: porcentagem(a, b) calcula b% de a.
    test("calcula 10% de 200", () => {
        assert.equal(porcentagem(200, 10), 20);
    });

    test("calcula 0% de um número", () => {
        assert.equal(porcentagem(100, 0), 0);
    });

    test("calcula 50% de 80", () => {
        assert.equal(porcentagem(80, 50), 40);
    });

    test("calcula 100% de um número", () => {
        assert.equal(porcentagem(200, 100), 200);
    });

    test("aceita uma porcentagem decimal", () => {
        assert.equal(porcentagem(200, 2.5), 5);
    });
});
