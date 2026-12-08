# Roteiro para apresentação no auditório

> Este é um protótipo acadêmico, feito com dados fictícios, para demonstrar como o processo poderia ser digitalizado. Ele não está pronto para armazenar ou processar informações reais de pacientes.

## Sequência

1. **Situação atual.** Explicar que os laudos ficam em pastas individuais.
2. **Consequências.** Mostrar como a busca de uma segunda via pode depender do computador ou do médico que produziu o laudo.
3. **Proposta.** Apresentar a centralização dos registros com acesso conforme a autorização de cada perfil.
4. **Demonstração local.** Selecionar um perfil simulado, localizar um exame pré-carregado pelos filtros de paciente, data e tipo, abrir o laudo e acionar a impressão de segunda via. Se houver tempo, cadastrar um segundo exame fictício para mostrar a entrada de dados.
5. **Benefícios esperados.** Relacionar a pesquisa à organização, o registro de autoria à rastreabilidade e a centralização à menor dependência de arquivos locais.
6. **Limites e próximos passos.** Explicar que o fluxo ainda precisa de validação institucional. Incluir na discussão controle de acesso, segurança, privacidade, backups e restauração, integração com equipamentos e autorização institucional.

## Perguntas do público

| Pergunta | Resposta sugerida |
|---|---|
| O sistema já pode receber dados de pacientes? | A demonstração usa dados fictícios. Qualquer uso real exige avaliação e autorização institucional, técnica e jurídica. |
| Quem pode alterar um laudo? | A hipótese para a demonstração é permitir a edição pelo médico responsável. A instituição ainda precisa validar as permissões de médico e secretaria. |
| A proposta elimina o papel? | O efeito sobre o papel depende do fluxo aprovado pela instituição. A demonstração inclui a impressão de segunda via. |
| O que acontece se houver falha ou perda de arquivos? | O ambiente de demonstração pode ser recomposto a partir do conjunto fictício. Para uso real, seria necessário definir rotinas de backup e testar a restauração dos registros e das imagens. |
| O sistema já se comunica com equipamentos? | A integração dependeria de avaliação técnica e institucional em uma etapa posterior. |

## Contingência

Ensaiar o fluxo local em Docker Compose antes da apresentação e deixar os serviços preparados. Se o equipamento ou a aplicação local falhar, usar capturas previamente revisadas e uma segunda via fictícia salva para mostrar a sequência. Se a impressora estiver indisponível, apresentar a prévia de impressão no navegador.

## Ensaio no celular

Use o IPv4 do computador para ensaiar pela mesma rede Wi-Fi. Confira a lista em cartões, o cadastro, o laudo e a prévia da segunda via. O acesso HTTP pela rede local serve para ensaiar o fluxo, enquanto a instalação e a página offline dependem do contexto e do navegador descritos no README. Para o ensaio offline, abra o app no computador pelo loopback, espere a ativação do service worker e simule a perda de conexão com o servidor.
