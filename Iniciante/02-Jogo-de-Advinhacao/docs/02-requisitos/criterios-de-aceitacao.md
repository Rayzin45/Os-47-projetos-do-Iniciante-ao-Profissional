# Critérios de aceitação (CA)
    Utilizaremos uma versão simplificada do formato BDD — Behavior Driven Development, com a estrutura Dado, Quando e Então.
    - Dado: condição inicial.
    - Quando: ação executada.
    - Então: resultado esperado.
    Esses critérios servirão posteriormente como referência para a criação dos testes automatizados.
 * Catálogo de critérios de aceitação
    25 critérios
    Expanda cada história para consultar seus cenários.
    
HU01 — Navegação pelo menu

3 critérios de aceitação

CA01.1

Dado: A aplicação foi iniciada.

Quando: O menu principal é apresentado.

Então: O jogador visualiza as opções disponíveis.

CA01.2

Dado: O jogador está no menu principal.

Quando: Seleciona uma opção inexistente.

Então: O sistema informa o erro e mantém o menu disponível.

CA01.3

Dado: O jogador está no menu principal.

Quando: Seleciona sair.

Então: A aplicação é encerrada corretamente.

HU02 — Configuração do intervalo3 critérios de aceitação

CA02.1

Dado: Uma partida está sendo configurada.

Quando: O jogador informa mínimo 1 e máximo 100.

Então: O intervalo é aceito.

CA02.2

Dado: Uma partida está sendo configurada.

Quando: O jogador informa mínimo 100 e máximo 1.

Então: O intervalo é rejeitado.

CA02.3

Dado: Uma partida está sendo configurada.

Quando: O jogador informa texto, decimal ou limites iguais.

Então: O sistema solicita uma configuração válida.

HU03 — Seleção de dificuldade2 critérios de aceitação

CA03.1

Dado: Um intervalo válido foi definido.

Quando: O jogador seleciona uma dificuldade.

Então: O sistema apresenta a quantidade sugerida de tentativas.

CA03.2

Dado: O mesmo intervalo é utilizado.

Quando: As dificuldades são comparadas.

Então: A dificuldade fácil oferece mais tentativas que a média, e a difícil oferece menos.

HU04 — Tentativas personalizadas2 critérios de aceitaçãoCA04.1

Dado: O jogador está configurando as tentativas.

Quando: Informa um número inteiro positivo.

Então: A quantidade é aceita.

CA04.2

Dado: O jogador está configurando as tentativas.

Quando: Informa zero, número negativo, decimal ou texto.

Então: O valor é rejeitado sem consumir tentativas.

HU05 — Realização de palpites4 critérios de aceitação

CA05.1

Dado: O segredo é 42.

Quando: O jogador informa 20.

Então: O sistema informa que o palpite é baixo.

CA05.2

Dado: O segredo é 42.

Quando: O jogador informa 60.

Então: O sistema informa que o palpite é alto.

CA05.3

Dado: O segredo é 42.

Quando: O jogador informa 42.

Então: O sistema encerra a partida com vitória.

CA05.4

Dado: O intervalo é de 1 a 100.

Quando: O número secreto é sorteado.

Então: O segredo é um inteiro entre 1 e 100, inclusive.

HU06 — Controle de tentativas3 critérios de aceitação

CA06.1

Dado: Uma partida com sete tentativas foi iniciada.

Quando: O jogador realiza um palpite válido.

Então: O sistema registra uma tentativa utilizada e seis restantes.

CA06.2

Dado: Resta apenas uma tentativa.

Quando: O jogador erra o palpite.

Então: O sistema encerra a partida com derrota.

CA06.3

Dado: Resta apenas uma tentativa.

Quando: O jogador acerta o segredo.

Então: O sistema encerra a partida com vitória.

HU07 — Validação e repetição3 critérios de aceitação

CA07.1

Dado: Uma partida está em andamento.

Quando: O jogador informa abc.

Então: O sistema avisa sobre a entrada inválida e consome uma tentativa.

CA07.2

Dado: O intervalo é de 1 a 100.

Quando: O jogador informa 101.

Então: O sistema avisa sobre o valor inválido e consome uma tentativa.

CA07.3

Dado: O jogador já informou 20 anteriormente.

Quando: Informa 20 novamente.

Então: O sistema avisa sobre a repetição, compara o palpite e consome uma tentativa.

HU08 — Desistência1 critérios de aceitação

CA08.1

Dado: Uma partida está em andamento.

Quando: O jogador seleciona desistir.

Então: A partida é encerrada, o segredo é revelado e nenhuma tentativa adicional é consumida.

HU09 — Resultado da partida2 critérios de aceitação

CA09.1

Dado: Uma partida foi encerrada.

Quando: O resultado é apresentado.

Então: O sistema informa o estado final e a quantidade de tentativas utilizadas.

CA09.2

Dado: O jogador perdeu a partida.

Quando: O resultado é apresentado.

Então: O número secreto é revelado.

HU10 — Reinício e retorno2 critérios de aceitaçãoCA10.1

Dado: Uma partida foi encerrada.

Quando: O jogador seleciona jogar novamente.

Então: Uma nova partida é inicializada com contador zerado, histórico vazio e novo sorteio.

CA10.2

Dado: Uma partida foi encerrada.

Quando: O jogador seleciona retornar.

Então: O menu principal é apresentado.