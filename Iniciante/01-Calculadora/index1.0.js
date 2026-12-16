
    const readline = require('readline/promises');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });


    function somar(a, b) {
        if (isNaN(a) || isNaN(b)) {
            throw new Error("Erro: Entrada inválida! Por favor, insira números válidos.");
        }
        
        return a + b;
    }
    function subtrair(a, b) {
        if (isNaN(a) || isNaN(b)) {
            throw new Error("Erro: Entrada inválida! Por favor, insira números válidos.");
        }
        return a - b;
    }
    function multiplicar(a, b) {
        if (isNaN(a) || isNaN(b)) {
            throw new Error("Erro: Entrada inválida! Por favor, insira números válidos.");
        }
        return a * b;
    }
    function dividir(a, b) {
        if (isNaN(a) || isNaN(b)) {
            throw new Error("Erro: Entrada inválida! Por favor, insira números válidos.");
        }
        if (b === 0) {
            throw new Error("Erro: Divisão por zero!");
        }
        return a / b;
    }

    process.stdout.write("==========================" + "\n     Calculadora V1.0    " + "\n==========================")

    process.stdout.write("\n[1] Adição: +\n[2] Subtração: -\n[3] Multiplicação: *\n[4] Divisão: /\n[0] Sair\n");

    rl.question("Escolha uma operação: ", function calcular(op) {
        switch (op) {
            case "1":
                rl.question("Digite o primeiro número: ", function (num1) {
                    rl.question("Digite o segundo número: ", function (num2) {
                        try {
                            const resultado = somar(parseFloat(num1), parseFloat(num2));
                            process.stdout.write(`Resultado: ${resultado}\n`);
                        } catch (error) {
                            process.stdout.write(`${error.message}\n`);
                        }
                        rl.close();
                    });
                });
                break;
            case "2":
                rl.question("Digite o primeiro número: ", function (num1) {
                    rl.question("Digite o segundo número: ", function (num2) {
                        try {
                            const resultado = subtrair(parseFloat(num1), parseFloat(num2));
                            process.stdout.write(`Resultado: ${resultado}\n`);
                        } catch (error) {
                            process.stdout.write(`${error.message}\n`);
                        }
                        rl.close();
                    });
                });
                break;
            case "3":
                rl.question("Digite o primeiro número: ", function (num1) {
                    rl.question("Digite o segundo número: ", function (num2) {
                        try {
                            const resultado = multiplicar(parseFloat(num1), parseFloat(num2));
                            process.stdout.write(`Resultado: ${resultado}\n`);
                        } catch (error) {
                            process.stdout.write(`${error.message}\n`);
                        }
                        rl.close();
                    });
                });
                break;
            case "4":
                rl.question("Digite o primeiro número: ", function (num1) {
                    rl.question("Digite o segundo número: ", function (num2) {
                        try {
                            const resultado = dividir(parseFloat(num1), parseFloat(num2));
                            process.stdout.write(`Resultado: ${resultado}\n`);
                        } catch (error) {
                            process.stdout.write(`${error.message}\n`);
                        }
                        rl.close();
                    });
                });
                break;
            case "0":
                process.stdout.write("Saindo...\n");
                rl.close();
                break;
            default:
                process.stdout.write("Operação inválida!\n");
                rl.close();
        }
    });