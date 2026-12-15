# Engenharia de requisitos

> 2.1. Descrição do problema
Desenvolver uma aplicação executada no terminal que permita ao usuário realizar operações matemáticas básicas de maneira interativa, apresentando resultados e tratando entradas inválidas.

> 2.2. Requisitos funcionais (RF)
Representam aquilo que o sistema deve fazer.
ID	Requisito	Prioridade
RF01	Exibir menu de operações	Obrigatória
RF02	Receber dois números	Obrigatória
RF03	Realizar adição	Obrigatória
RF04	Realizar subtração	Obrigatória
RF05	Realizar multiplicação	Obrigatória
RF06	Realizar divisão	Obrigatória
RF07	Exibir o resultado	Obrigatória
RF08	Permitir novos cálculos	Obrigatória
RF09	Permitir encerrar o programa	Obrigatória
RF10	Informar entradas inválidas	Obrigatória

> 2.3. Requisitos não funcionais (RNF)
Representam características de qualidade e restrições do sistema.
ID	Requisito
RNF01	Executar em ambiente Node.js
RNF02	Possuir código legível e organizado
RNF03	Utilizar nomes de variáveis significativos
RNF04	Não depender de bibliotecas externas
RNF05	Apresentar mensagens claras ao usuário
RNF06	Utilizar funções para separar responsabilidades
RNF07	Não utilizar eval()

> 2.4. Regras de negócio (RN)
ID	Regra
RN01	Aceitar números inteiros e decimais
RN02	Aceitar números positivos, negativos e zero
RN03	Não permitir divisão por zero
RN04	Não aceitar entradas vazias ou não numéricas
RN05	Não aceitar operações inexistentes
RN06	Uma entrada inválida não deve encerrar o programa
RN07	O programa permanece ativo até o usuário escolher sair
RN08	Utilizar ponto como separador decimal nesta versão

Requisitos da Calculadora V3.0
> 3.0 Requisitos funcionais
ID	Requisito
RF01	Exibir uma interface gráfica
RF02	Exibir os números de 0 a 9
RF03	Permitir adição
RF04	Permitir subtração
RF05	Permitir multiplicação
RF06	Permitir divisão
RF07	Permitir números decimais
RF08	Exibir o resultado no visor
RF09	Limpar a calculadora (AC)
RF10	Apagar o último dígito
RF11	Exibir mensagens de erro
RF12	Permitir novos cálculos sem recarregar a página

> 3.1. Requisitos não funcionais
ID	Requisito
RNF01	Utilizar HTML, CSS e JavaScript puro
RNF02	Utilizar ES Modules
RNF03	Reaproveitar as funções matemáticas existentes
RNF04	Possuir interface responsiva
RNF05	Utilizar nomes de variáveis significativos
RNF06	Não utilizar eval()
RNF07	Não utilizar frameworks nesta versão
RNF08	Manter o código organizado e legível

> 3.3. Regras de negócio
ID	Regra
RN01	Não permitir divisão por zero
RN02	Não permitir dois pontos decimais no mesmo número
RN03	O visor deverá iniciar com zero
RN04	AC deverá reiniciar o estado da aplicação
RN05	Um novo cálculo poderá ser iniciado após o resultado
RN06	Números negativos deverão ser aceitos como resultados
RN07	A aplicação deverá permitir recuperação após um erro
RN08	Não executar uma operação incompleta