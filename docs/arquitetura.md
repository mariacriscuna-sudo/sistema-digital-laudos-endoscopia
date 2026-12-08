# Arquitetura

## Implementação local

O FastAPI renderiza páginas Jinja em português e serve uma folha CSS com regras de impressão. Não há processo de compilação do frontend. O PyMongo lê e grava a coleção `endoscopia_demo.exames`. O Compose inicia o FastAPI depois que o MongoDB responde ao healthcheck, mantém os exames em volume nomeado e publica somente a aplicação no loopback.

A versão usa um único documento por exame, com nomes e tipo escolhidos de listas fixas, data em formato ISO e texto fictício de laudo. Essa opção evita coleções auxiliares nesta etapa. A página de segunda via utiliza a impressão do navegador para dispensar geração de PDF no servidor. Os perfis são selecionados por parâmetro de navegação e não alteram permissões. O template do laudo inclui a imagem ilustrativa apenas quando o tipo é Endoscopia. O arquivo fica em `app/static/imagens/`, fora do MongoDB, e não integra o cache offline.

O código está em `app/main.py`, os templates em `app/templates/`, os estilos em `app/static/` e os serviços em `compose.yaml`.

## Evolução planejada

## Componentes previstos

- Navegador para cadastro, busca, consulta e impressão. A proposta inicial é usar páginas renderizadas pelo FastAPI.
- Aplicação Python com FastAPI para validação, autorização e acesso aos dados.
- MongoDB para pacientes, usuários, exames, tipos, laudos e referências de imagens.
- Armazenamento de arquivos separado do MongoDB, inicialmente um diretório de imagens sintéticas no ambiente de demonstração.
- Docker Compose para iniciar aplicação e banco localmente. GitHub para versionamento.

O navegador envia as solicitações ao FastAPI. A aplicação verifica a sessão e as permissões antes de ler ou gravar no MongoDB. Quando uma imagem é solicitada, o FastAPI consulta a referência no banco e, após verificar autorização para o exame, lê o arquivo no armazenamento. O MongoDB deve ficar acessível à aplicação na rede interna do ambiente local.

## Estrutura

`README.md` apresenta o projeto e `docs/` reúne a documentação. As etapas seguintes preveem `app/` para a aplicação, `demo/imagens/` para o acervo sintético, `Dockerfile` e `compose.yaml` para execução, além de `.env.example` e `.gitignore` para apoiar a configuração local.

A demonstração online dependerá da escolha de hospedagem, configuração de HTTPS, forma de acesso, persistência do banco e disponibilidade do acervo de imagens.

## Decisões técnicas

### Definidas

| Decisão | Alternativa considerada | Justificativa |
|---|---|---|
| FastAPI, MongoDB e Docker Compose | Aplicação sem serviço de banco separado ou configuração manual de cada ambiente. | A pilha planejada permite demonstrar uma aplicação centralizada e reproduzir o ambiente local. |
| Manter imagens como arquivos | Armazenar imagens dentro dos documentos do MongoDB. | Preserva a separação entre registros pesquisáveis e arquivos. |
| Dados fictícios e imagem ilustrativa de referência | Associar imagens clínicas aos registros de demonstração. | A distinção entre os registros fictícios e a imagem de referência é explícita na interface. |
| GitHub para versionamento | Controlar revisões por cópias locais. | Permite acompanhar a evolução do código e dos documentos. |

### Propostas em revisão

- Uma interface separada e a geração de PDF no servidor podem ser avaliadas em etapas futuras se o fluxo exigir.
- Catálogo inicial carregado por configuração. Confirmar se haverá cadastro de novos tipos pela interface e quem poderá fazê-lo.
- Acervo sintético pré-carregado. Confirmar se haverá envio de arquivos.
- Validar com a instituição a hipótese de edição pelo médico responsável e de cadastro, consulta e impressão pela secretaria. Confirmar também o acesso a laudos de outros médicos e o alcance da consulta pela secretaria.
- Um laudo atual por exame, com autoria da criação e última alteração. Confirmar se algum requisito futuro exige histórico de versões.
- Definir autenticação e, se houver decisão de publicar outra demonstração, avaliar hospedagem e persistência online.

## Identidade visual

Vermelho escuro (`#781526`) no cabeçalho e vermelho (`#a61c2c`) nas ações remetem à paleta associada ao Corpo de Bombeiros. O laranja (`#a94710`) serve de destaque, e o fundo branco favorece a leitura em tela e papel. A folha CSS, os ícones, o manifesto e a página offline acompanham a paleta do protótipo acadêmico independente.

O cabeçalho compartilhado em `app/templates/base.html` usa `app/static/imagens/emblema-bombeiros.png` com proporção original e base branca. Em telas estreitas, `app/static/estilos.css` separa a marca e a navegação de perfis em duas linhas.

## Interface móvel e PWA

A mesma tabela de resultados se apresenta em cartões abaixo de 860 pixels, preservando a tabela no computador. Os formulários se reorganizam em colunas flexíveis e a segunda via mantém o botão de impressão com alternativa pelo menu do dispositivo.

O manifesto em `app/static/` declara os ícones e o modo de janela independente. O FastAPI serve o service worker em `/sw.js` para controlar as navegações da aplicação. O worker busca páginas na rede e guarda somente o HTML genérico de contingência. O servidor envia `Cache-Control: no-store` nas páginas de exames. A aplicação mantém os dados no MongoDB e o cadastro depende da rede.

O Compose usa `127.0.0.1:8001` como padrão. Para teste temporário por Wi-Fi, `APP_BIND_ADDRESS` permite publicar somente a aplicação no IPv4 escolhido. Consulte o README para os requisitos de instalação e retorno ao acesso local.
