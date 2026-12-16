# Calculadora — Projeto 01 | V4.0

Primeiro projeto da jornada de aprendizado **Do Iniciante ao Profissional**. Uma calculadora desenvolvida progressivamente com JavaScript e Node.js, com uma versão para terminal (CLI), uma versão web e testes unitários automatizados.

## Funcionalidades

- Terminal: adição, subtração, multiplicação, divisão, validação de entradas e execução contínua até escolher sair.
- Web: quatro operações básicas, porcentagem (B% de A), números decimais, limpeza (C), exclusão do último dígito (DEL) e operações consecutivas.
- Tratamento de divisão por zero e recuperação de erros na interface web.
- Módulos matemáticos reutilizados entre terminal e navegador.

A versão web calcula operações consecutivas da esquerda para a direita, sem aplicar precedência matemática. Os resultados exibidos são formatados com até 12 algarismos significativos; não é uma calculadora de precisão financeira ou científica.

## Tecnologias

- JavaScript (ES Modules)
- Node.js, npm e Readline
- HTML5 e CSS3 (DOM, eventos, Flexbox, Grid e responsividade)
- Node Test Runner (`node:test`) e `node:assert/strict`
- Git e GitHub

## Pré-requisitos

- Node.js 22 ou superior recomendado (com npm).
- Git, se desejar clonar o repositório.
- Navegador moderno.
- Servidor HTTP local para a versão web. Pode ser o Live Server do VS Code ou o pacote `serve`, executado por meio do npx.

Verifique as instalações:

```bash
node -v
npm -v
git --version
```

## Estrutura do projeto

Estrutura de referência, considerando os arquivos apresentados no desenvolvimento e o diretório `test` usado na execução dos testes:

```text
01-Calculadora/
├── src/
│   ├── index2.1.js      # Entrada da versão de terminal
│   ├── interface.js    # Menu e entrada/saída no terminal
│   ├── operacoes.js    # Funções matemáticas compartilhadas
│   └── validacoes.js   # Validação de entradas e opções do terminal
├── web/
│   ├── index3.0.html   # Interface da calculadora
│   ├── style.css       # Estilização
│   └── app.js          # Eventos, estado e integração com as operações
├── test/
│   ├── operacoes.test.js
│   └── validacoes.test.js
├── package.json
└── README.md
```

Se os nomes das pastas ou arquivos forem diferentes no seu repositório, ajuste os caminhos dos comandos abaixo.

## Como acessar o projeto

Caso ainda não possua o repositório, clone-o usando a URL HTTPS disponível no GitHub:

```bash
git clone <URL_DO_REPOSITORIO>
cd Os-47-projetos-do-Iniciante-ao-Profissional
cd Iniciante/01-Calculadora
```

Substitua o marcador `<URL_DO_REPOSITORIO>` pela URL real. Se já tiver os arquivos no computador, basta abrir o terminal na pasta `01-Calculadora`.

## 1. Executar no terminal

Na raiz da calculadora:

```bash
node src/index2.1.js
```

O arquivo `package.json` deve possuir `"type": "module"`, pois a aplicação utiliza ES Modules.

Opcionalmente, para configurar um comando de inicialização:

```bash
npm pkg set "type=module"
npm pkg set "scripts.start=node src/index2.1.js"
npm start
```

Exemplo de utilização:

```text
[1] Adição
[2] Subtração
[3] Multiplicação
[4] Divisão
[0] Sair

Escolha uma operação: 1
Digite o primeiro número: 10
Digite o segundo número: 5
Resultado: 15
```

Escolha a opção 0 para encerrar a aplicação.

## 2. Executar no navegador

### Opção A — Servidor HTTP com npx

Na raiz de `01-Calculadora`, execute:

```bash
npx serve .
```

Se o npm solicitar a instalação do pacote, confirme. É necessário acesso à internet na primeira execução caso o pacote ainda não esteja disponível localmente.

Abra no navegador a URL informada pelo terminal, seguida de `/web/index3.0.html`. Exemplo:

```text
http://localhost:3000/web/index3.0.html
```

Se a porta 3000 estiver ocupada, utilize a porta indicada pelo servidor. Pressione Ctrl+C no terminal para encerrar o servidor.

### Opção B — Live Server (VS Code)

1. Abra a pasta `01-Calculadora` no VS Code.
2. Instale a extensão Live Server, caso ainda não a possua.
3. Abra `web/index3.0.html`.
4. Clique com o botão direito e escolha **Open with Live Server**.

**Importante:** o servidor deve disponibilizar tanto a pasta `web` quanto a pasta `src`, porque o JavaScript da interface importa o módulo matemático de `../src/operacoes.js`. Não abra a página diretamente com `file://`.

## 3. Testes automatizados

Os testes utilizam apenas módulos nativos do Node.js. Não é necessário instalar Jest, Vitest ou outras bibliotecas.

Na raiz da calculadora, se os scripts ainda não estiverem configurados:

```bash
npm pkg set "scripts.test=node --test"
npm pkg set "scripts.test:coverage=node --test --experimental-test-coverage"
```

Execute a suíte completa:

```bash
npm test
```

Execute um arquivo individual:

```bash
node --test test/operacoes.test.js
node --test test/validacoes.test.js
```

Verifique a cobertura:

```bash
npm run test:coverage
```

### Resultado validado

| Grupo | Testes |
| --- | ---: |
| Adição | 5 |
| Subtração | 5 |
| Multiplicação | 5 |
| Divisão | 7 |
| Porcentagem | 5 |
| Validação de entradas | 12 |
| Validação de operações do terminal | 9 |
| **Total** | **48** |

Na execução final informada pelo autor: 48 testes aprovados, nenhuma falha e 7 suítes. Os módulos `operacoes.js` e `validacoes.js` atingiram 100% de cobertura de linhas, ramificações e funções no relatório gerado.

A cobertura se limita aos dois módulos testados; não representa 100% da aplicação e não substitui testes no navegador.

## Histórico de evolução

| Versão | Desenvolvimento |
| --- | --- |
| V1.0 | Calculadora CLI com Readline, funções matemáticas e callbacks. |
| V1.1 | Refatoração para Promises e async/await, menu contínuo e tratamento de exceções. |
| V2.0 | Modularização com CommonJS. |
| V2.1 | Migração para ES Modules e melhoria das validações. |
| V3.0 | Interface web, manipulação do DOM, eventos, porcentagem e gerenciamento de estado. |
| V4.0 | 48 testes unitários, análise de cobertura e documentação. |

## Autor

Rayllan Guilherme — estudante de Sistemas de Informação, com foco em desenvolvimento backend utilizando JavaScript e Node.js.

Projeto educacional desenvolvido para praticar programação, organização de código, versionamento e qualidade de software, com apoio de IA nas revisões e na elaboração dos testes automatizados.
