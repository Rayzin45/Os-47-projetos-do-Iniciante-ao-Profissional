# Requisitos não funcionais (RNF)
   - Os requisitos não funcionais descrevem como o sistema deve se comportar e quais características de qualidade deve possuir.
        ID	Categoria	Requisito
        RNF01	Usabilidade	Apresentar mensagens claras e compreensíveis em português.
        RNF02	Confiabilidade	Não encerrar inesperadamente devido a entradas inválidas.
        RNF03	Manutenibilidade	Separar a lógica do jogo da interface CLI.
        RNF04	Testabilidade	Permitir testar o sorteio sem depender de resultados aleatórios.
        RNF05	Testabilidade	Permitir testar a lógica sem interação manual com o terminal.
        RNF06	Portabilidade	Executar em ambientes compatíveis com a versão Node.js adotada.
        RNF07	Integridade	Impedir estados inconsistentes, como tentativas restantes negativas.
        RNF08	Consistência	Reinicializar corretamente o estado de cada nova partida.
        RNF09	Documentação	Disponibilizar instruções de instalação, execução e testes.
        RNF10	Legibilidade	Utilizar nomes significativos e responsabilidades bem definidas.
        A ISO/IEC 25010 será nossa referência conceitual para as características de qualidade.