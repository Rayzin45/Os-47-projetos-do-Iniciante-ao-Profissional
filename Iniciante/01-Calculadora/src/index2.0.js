
// Modulos nativos do Node.js

const readline = require('readline/promises');

// Molulos locais do projeto

const { somar, subtrair, multiplicar, dividir } = require("./operacoes");

const { exibirMenu, solicitarNumeros } = require("./interface");

const { validarNumeros } = require("./validacoes");

// Configuração da interface 

 const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });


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

                const [num1, num2] = await solicitarNumeros(rl);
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
                console.error(error);
             }

        } 

    } finally {
        rl.close();
    } 

} 

calculadora().catch(error => {
    process.stderr.write(`${error.message}\n`);
});

