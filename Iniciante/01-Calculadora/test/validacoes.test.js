import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { validarEntrada, validarOperacao } from "../src/validacoes.js";

describe("Validação de entradas numéricas", () => {
    test("converte texto contendo um inteiro para number", () => {
        assert.equal(validarEntrada("25"), 25);
    });

    test("aceita um número negativo e decimal", () => {
        assert.equal(validarEntrada("-5.5"), -5.5);
    });

    test("aceita zero", () => {
        assert.equal(validarEntrada("0"), 0);
    });

    test("aceita espaços ao redor de um número válido", () => {
        assert.equal(validarEntrada("  12.5  "), 12.5);
    });

    test("rejeita uma entrada vazia", () => {
        assert.throws(() => validarEntrada(""), /Preencha o número/i);
    });

    test("rejeita uma entrada contendo apenas espaços", () => {
        assert.throws(() => validarEntrada("   "), /Preencha o número/i);
    });

    test("rejeita texto não numérico", () => {
        assert.throws(() => validarEntrada("abc"), /Entrada inválida/i);
    });

    test("rejeita uma entrada parcialmente numérica", () => {
        assert.throws(() => validarEntrada("10abc"), /Entrada inválida/i);
    });

    test("rejeita Infinity", () => {
        assert.throws(() => validarEntrada("Infinity"), /Entrada inválida/i);
    });

    test("rejeita -Infinity", () => {
        assert.throws(() => validarEntrada("-Infinity"), /Entrada inválida/i);
    });

    test("rejeita NaN", () => {
        assert.throws(() => validarEntrada("NaN"), /Entrada inválida/i);
    });

    test("rejeita valores maiores que o limite de Number", () => {
        assert.throws(() => validarEntrada("1e309"), /Entrada inválida/i);
    });
});

describe("Validação de operações do terminal", () => {
    test("aceita a opção de adição", () => {
        assert.equal(validarOperacao("1"), true);
    });

    test("aceita a opção de subtração", () => {
        assert.equal(validarOperacao("2"), true);
    });

    test("aceita a opção de multiplicação", () => {
        assert.equal(validarOperacao("3"), true);
    });

    test("aceita a opção de divisão", () => {
        assert.equal(validarOperacao("4"), true);
    });

    test("rejeita uma operação inexistente", () => {
        assert.equal(validarOperacao("9"), false);
    });

    test("rejeita a operação vazia", () => {
        assert.equal(validarOperacao(""), false);
    });

    test("não considera a opção de sair uma operação matemática", () => {
        assert.equal(validarOperacao("0"), false);
    });

    test("rejeita um número quando o contrato exige uma string", () => {
        assert.equal(validarOperacao(1), false);
    });

    test("rejeita símbolos da interface web no menu do terminal", () => {
        assert.equal(validarOperacao("+"), false);
    });
});
