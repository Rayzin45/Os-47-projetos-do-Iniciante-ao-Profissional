# Regras de negócio (RN)
   - As regras de negócio determinam as condições e restrições que governam o funcionamento do jogo, independentemente da tecnologia utilizada.
       
       * RN01 a RN06 — Configuração da partida

        ID	    Regra
        RN01	O intervalo deve ser composto por números inteiros seguros.
        RN02	O limite máximo deve ser maior que o limite mínimo.
        RN03	Os limites mínimo e máximo fazem parte do intervalo válido.
        RN04	O jogador poderá escolher entre fácil, médio e difícil.
        RN05	A quantidade sugerida de tentativas será calculada conforme o intervalo e a dificuldade.
        RN06	A quantidade personalizada de tentativas deverá ser inteira e maior que zero.

       * RN07 a RN15 — Execução da partida
       
        ID	    Regra
        RN07	O número secreto deverá ser sorteado no início de cada partida.
        RN08	O número secreto permanecerá inalterado durante a partida.
        RN09	A contagem de tentativas utilizadas começará em zero.
        RN10	Cada palpite válido consumirá uma tentativa.
        RN11	Cada entrada inválida enviada como palpite consumirá uma tentativa e exibirá um aviso.
        RN12	Palpites fora do intervalo serão considerados inválidos.
        RN13	Palpites válidos repetidos deverão gerar um aviso e consumir uma tentativa.
        RN14	Um palpite menor que o segredo deverá indicar que o jogador precisa tentar um número maior.
        RN15	Um palpite maior que o segredo deverá indicar que o jogador precisa tentar um número menor.

       * RN16 a RN23 — Encerramento
        
        ID	    Regra
        RN16	A partida será vencida quando o palpite for igual ao segredo.
        RN17	A partida será perdida quando as tentativas se esgotarem sem um acerto.
        RN18	Acertar na última tentativa deverá resultar em vitória.
        RN19	A desistência não deverá consumir uma tentativa.
        RN20	O segredo deverá ser revelado em caso de derrota ou desistência.
        RN21	Uma partida encerrada não poderá receber novos palpites.
        RN22	Após o encerramento, o jogador poderá jogar novamente ou retornar ao menu principal.
        RN23	Uma nova partida deverá realizar um novo sorteio, zerar o contador e limpar o histórico de palpites.

       * RN24 a RN26 — Controle da aplicação
        
        ID	    Regra
        RN24	Entradas inválidas durante a configuração ou navegação do menu não consumirão tentativas.
        RN25	A quantidade de tentativas restantes nunca poderá ser negativa.
        RN26	A aplicação deverá encerrar quando o jogador selecionar a opção de saída no menu principal.
   
   -  As regras RN18, RN19 e RN24 merecem atenção especial. Elas tratam situações que não foram explicitamente detalhadas no planejamento, mas que precisamos definir para evitar comportamentos ambíguos.