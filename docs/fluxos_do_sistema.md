# Fluxos do sistema

## Fluxo disponível localmente

1. Escolher **Médico** ou **Secretaria** para simular o perfil na interface. A seleção não altera o acesso.
2. Selecionar **Novo exame**, escolher paciente, tipo e médico nos catálogos fictícios, informar a data e cadastrar.
3. Escolher um paciente do catálogo, uma data registrada ou uma data pelo calendário e, se desejar, um tipo. **Buscar** com os filtros vazios lista todos os exames. Combinações sem resultados mostram uma mensagem na lista.
4. Abrir o laudo e selecionar **Abrir segunda via** e **Imprimir**. A prévia mantém a marca de demonstração. **Enviar PDF (demonstração)** exibe uma mensagem na página, sem gerar ou transmitir arquivo.

## Fluxos previstos após validação

Os passos seguintes descrevem o comportamento planejado. As permissões descritas para médico e secretaria são hipóteses de trabalho que precisam de validação institucional.

## Médico

1. Autentica-se e localiza um exame fictício vinculado à sua conta.
2. Abre o exame, redige ou atualiza o laudo e associa imagens sintéticas do acervo.
3. Salva o laudo. O sistema registra o autor e a data de criação ou da última alteração, conforme a operação.

## Secretaria

1. Autentica-se, localiza ou cadastra um paciente fictício.
2. Cadastra o exame com data, tipo e médico responsável.
3. Localiza o exame e, conforme a permissão proposta, consulta o laudo salvo ou abre sua versão de impressão.

## Consulta e segunda via

1. Pesquisar por paciente, data e tipo, usando um filtro ou combinando filtros.
2. Selecionar um exame e verificar se há laudo salvo e autorização de consulta.
3. Abrir a visualização de segunda via e imprimir pelo navegador. A página deve identificar a segunda via como demonstrativa. Se o exame ainda estiver sem laudo, a consulta deve indicar essa condição.

## Novo tipo de exame

A proposta inicial é que a equipe de desenvolvimento inclua o tipo no catálogo de configuração, verifique a unicidade de seu código e valide sua exibição no cadastro e na busca. Os três tipos iniciais serão incluídos na carga de demonstração. A inclusão pela interface e o perfil responsável ainda precisam ser decididos.

## Consulta no celular

O fluxo permanece o mesmo. A lista adapta os resultados a cartões, e o cadastro e os filtros se reorganizam em telas estreitas. Na segunda via, use **Imprimir** ou a opção de impressão do navegador. Em contexto seguro, se o servidor estiver inacessível, a página offline informa que a consulta e o cadastro dependem da conexão.
