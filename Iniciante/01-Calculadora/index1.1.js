const readline = require('readline/promises');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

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

    function validarNumeros(a, b) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new Error("Erro: Entrada inválida!");
    }
    }


    function exibirMenu() {
    process.stdout.write(`
==========================
     Calculadora V1.1
==========================

[1] Adição: +
[2] Subtração: -
[3] Multiplicação: *
[4] Divisão: /
[0] Sair

`);
}

    async function solicitarNumeros() {
    const num1 = await rl.question("Digite o primeiro número: ");
    const num2 = await rl.question("Digite o segundo número: ");

    if (num1.trim() === "" || num2.trim() === "") {
        throw new Error("Erro: Preencha os dois números!");
    }

    return [Number(num1), Number(num2)];
    }


    async function calculadora() {

    try { 

        while (true) { 

            exibirMenu();

            const op = (
                await rl.question("Escolha uma operação: ")
            ).trim();

            if (op === "0") {
                process.stdout.write("Saindo da calculadora...\n");
                break;
            }

            if (!["1", "2", "3", "4"].includes(op)) {
                process.stdout.write("Erro: Operação inválida!\n");
                continue;
            }

            try { 

                const [num1, num2] = await solicitarNumeros();
                validarNumeros(num1, num2);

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

                process.stdout.write(`Resultado: ${resultado}\n`);

            } catch (error) {
                process.stdout.write(`${error.message}\n`);
            } 

        } 

    } finally {
        rl.close();
    } 

} 

calculadora().catch(error => {
    process.stderr.write(`${error.message}\n`);
});
    


            
        
