# Sistema Digital de Laudos de Endoscopia

> Este é um protótipo acadêmico, feito com dados fictícios, para demonstrar como o processo poderia ser digitalizado. Ele não está pronto para armazenar ou processar informações reais de pacientes.

Demonstração local de cadastro de exames fictícios, busca e emissão de segunda via. A aplicação usa Python com FastAPI, páginas HTML renderizadas com Jinja e MongoDB, iniciados pelo Docker Compose.

## Estado atual

- **Implementado.** Layout responsivo, manifesto e página offline genérica em contexto seguro. Lista com três exames iniciais, cadastro com catálogos fictícios, filtros combináveis por paciente, data e tipo, consulta de laudo de exemplo e segunda via para impressão. Os exames ficam em um volume local do MongoDB.
- **Simulado.** Seleção visual de perfil Médico ou Secretaria, sem login ou restrições por perfil. O laudo recebe texto fixo de exemplo. A endoscopia inclui uma imagem ilustrativa obtida na internet.
- **Planejado.** Autenticação, permissões após validação institucional, edição de laudos, autoria e imagens sintéticas associadas. Qualquer demonstração online depende de decisão posterior.

## Imagem e identidade visual

A imagem fornecida em `imagem/endoscopia-ilustrativa.png` foi copiada para `app/static/imagens/endoscopia-ilustrativa.png`. Ela aparece no laudo e na segunda via de endoscopia com a tarja **IMAGEM ILUSTRATIVA — USO DEMONSTRATIVO**. Na tela, o link abaixo da figura abre o arquivo em tamanho original. Os registros são fictícios e a imagem não tem vínculo com o exame nem serve como evidência diagnóstica. Colonoscopia e CPRE não exibem a figura.

A fonte e a licença não estão registradas no projeto. Adicione a referência e confirme a permissão de uso antes de qualquer publicação pública.

A interface usa vermelho escuro (`#781526`) no cabeçalho, vermelho (`#a61c2c`) nas ações e laranja (`#a94710`) nos destaques sobre fundo branco. A combinação remete às cores associadas ao Corpo de Bombeiros e preserva a leitura. A identidade pertence ao protótipo acadêmico independente.

Os arquivos desta atualização incluem o template de laudo, o template base, a folha de estilos, a imagem em `app/static/imagens/`, o manifesto, os três ícones, a página offline, o service worker e a documentação. Para carregar a atualização no Docker, siga os comandos de início abaixo e recarregue a página com **Ctrl+F5**.

O cabeçalho exibe o emblema dos Bombeiros à esquerda, seguido pelo título e pelo subtítulo **Endoscopia • Colonoscopia • CPRE**. Os controles de perfil simulado ficam à direita no computador e passam para uma linha própria em telas estreitas. O arquivo servido é `app/static/imagens/emblema-bombeiros.png`, uma cópia do original `imagem/emblema-bombeiros.png`. A transparência original é preservada sobre uma base branca discreta.

## Pré-requisitos

- Docker Desktop instalado e em execução com contêineres Linux e Docker Compose v2.
- PowerShell e navegador web. A primeira inicialização precisa de acesso à internet para baixar imagens e dependências.

## Iniciar no PowerShell

Execute a partir da pasta do projeto.

1. Confira a instalação do Compose.

   ```powershell
   docker compose version
   ```

2. Inicie os serviços. A primeira execução pode levar alguns minutos.

   ```powershell
   docker compose -p projeto-endoscopia up --build -d --force-recreate app
   docker compose -p projeto-endoscopia ps
   ```

   O MongoDB deve aparecer como saudável e a aplicação deve aparecer em execução, com a porta publicada somente em `127.0.0.1`.

3. Abra [a demonstração local](http://127.0.0.1:8001). A lista inicial deve conter um exame de cada tipo. Cadastre um exame com as opções do formulário, filtre pelo nome escolhido, abra o laudo e selecione **Abrir segunda via** e **Imprimir**. Confira o aviso **DEMONSTRAÇÃO — DADOS FICTÍCIOS** na prévia.

### Testar filtros e segunda via

- Em **Paciente fictício**, escolha um nome do catálogo ou deixe **Todos**. Em **Datas com exames**, escolha uma data registrada, ou use **Data pelo calendário** para escolher qualquer data. Combinar paciente, data e tipo restringe os resultados aos exames que atendem a todos os critérios.
- Clique em **Buscar** com os filtros vazios para listar todos os exames. Uma combinação sem correspondências mostra uma mensagem na própria lista.
- Abra um laudo e selecione **Abrir segunda via**. **Enviar PDF (demonstração)** mostra uma mensagem local. O botão não gera arquivo nem transmite dados. **Imprimir** continua disponível.

## Testar no telefone pela mesma rede Wi-Fi

1. No PowerShell, execute `ipconfig` e copie o **Endereço IPv4** do adaptador **Wi-Fi** do computador. Use o endereço do adaptador conectado à mesma rede que o telefone, por exemplo `192.168.1.42`.
2. Na pasta do projeto, publique temporariamente somente a aplicação nesse endereço. Substitua o IPv4 de exemplo pelo seu.

   ```powershell
   $env:APP_BIND_ADDRESS = '192.168.1.42'
   docker compose -p projeto-endoscopia up -d app
   docker compose -p projeto-endoscopia ps
   ```

   A saída deve mostrar o IPv4 escolhido, seguido de `:8001->8000/tcp`. Durante esse teste, use esse endereço também no computador. O MongoDB continua na rede interna do Compose. Use uma rede privada de confiança, sem encaminhar portas no roteador. Se a rede isolar dispositivos ou o firewall bloquear a conexão, use uma rede privada que permita comunicação entre eles ou uma regra de entrada restrita à porta 8001 e à sub-rede local no perfil Privado, se você administrar o firewall.
3. No navegador do telefone, digite `http://192.168.1.42:8001`, substituindo pelo IPv4 encontrado. `127.0.0.1` no telefone aponta para o próprio telefone. Percorra lista, filtros, cadastro com dados fictícios, laudo e segunda via. Em **Imprimir**, use a impressão do dispositivo. Se o botão não abrir a caixa de impressão, procure **Imprimir** no menu ou no compartilhamento do navegador.
4. Ao terminar, restaure a publicação somente no computador e volte a usar `http://127.0.0.1:8001`.

   ```powershell
   Remove-Item Env:APP_BIND_ADDRESS
   docker compose -p projeto-endoscopia up -d app
   ```

   Se você personalizou `.env`, mantenha `APP_BIND_ADDRESS=127.0.0.1` nele para restaurar o padrão. O Compose pode recriar o contêiner da aplicação ao mudar a publicação, preservando o volume do MongoDB.

## Instalação e modo offline

- **Computador.** No Chrome ou Edge, abra `http://127.0.0.1:8001` com os serviços em execução. Se aparecer o ícone de instalação na barra ou a opção **Instalar aplicativo** no menu, selecione-a e confirme. O suporte e a disponibilidade da opção variam por navegador.
- **Android.** No Chrome, abra o menu e procure **Instalar aplicativo** ou **Adicionar à tela inicial**. Em HTTP pelo IPv4 do Wi-Fi, a opção pode criar apenas um atalho. Para testar a PWA em um contexto seguro sem publicação, use o [encaminhamento USB do Chrome DevTools](https://developer.chrome.com/docs/devtools/remote-debugging/local-server). No computador, mantenha a publicação padrão, abra `chrome://inspect/#devices` e encaminhe a porta `8001` do telefone para `127.0.0.1:8001` do computador. No Chrome do Android, abra `http://localhost:8001`.
- **iPhone.** No Safari, use **Compartilhar → Adicionar à Tela de Início**. Quando disponível, selecione **Abrir como App da Web** e confirme. Em HTTP pelo IPv4 local, adicionar o ícone não habilita o service worker. Para testar o modo offline no iPhone, é necessário HTTPS local com certificado válido e confiável no dispositivo, via um proxy HTTPS na rede privada. Esse ambiente não vem configurado nesta demonstração. [Instruções do Safari no iPhone](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/27/ios/27)
- **Contexto seguro.** HTTP pelo IP do Wi-Fi permite testar o fluxo completo no navegador, mas o service worker exige HTTPS ou a exceção de loopback no próprio dispositivo. [Requisitos de instalação](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)
- **Offline.** Após uma visita em contexto seguro e a ativação do service worker, uma navegação sem conexão apresenta apenas uma página genérica. O modo offline não permite consultar, buscar, cadastrar ou imprimir exames. O cache offline guarda apenas essa página, sem exames, laudos ou dados de usuários. Cadastros offline não são enfileirados.

### Conferir a página offline no computador

Abra a demonstração no Chrome ou Edge e confirme em **Ferramentas do desenvolvedor → Application → Service Workers** que o worker está ativo. No PowerShell, execute `docker compose -p projeto-endoscopia stop app`. Recarregue a lista no navegador e confira a página **Sem conexão com a demonstração**. Depois, execute `docker compose -p projeto-endoscopia start app` e volte à lista.

## Parar os serviços

```powershell
docker compose -p projeto-endoscopia stop app mongo
```

O comando para os serviços mantendo os contêineres e o volume local de exames. Ao reiniciar com `--force-recreate app`, o Compose recria a aplicação com a imagem atualizada, preservando o volume do MongoDB.

## Problemas comuns

| Sintoma | O que verificar |
|---|---|
| Docker indisponível ou acesso negado | Abra o Docker Desktop, espere o motor iniciar e confirme que `docker version` apresenta as seções Client e Server. |
| Endereço ou porta inesperados | A porta padrão da endoscopia é 8001. Antes de iniciar, confira se `APP_PORT` no PowerShell ou no arquivo `.env` não aponta para outra porta. Confira a publicação efetiva com `docker compose -p projeto-endoscopia config` e `docker compose -p projeto-endoscopia ps`. |
| A página não abre | Execute `docker compose -p projeto-endoscopia ps -a` e `docker compose -p projeto-endoscopia logs --tail=80 app mongo`. Confira se o banco está saudável e se a aplicação concluiu a inicialização. |
| Falha no primeiro download | Verifique a conexão e retente `docker compose -p projeto-endoscopia up --build -d --force-recreate app`. |
| Busca sem resultados | Use **Limpar** para remover todos os filtros. Os filtros preenchidos são combinados. |

## Estrutura e documentação

| Caminho | Conteúdo |
|---|---|
| `app/main.py` | Rotas, validação, catálogo fictício e integração com o MongoDB. |
| `app/templates/` e `app/static/` | Páginas em português e estilos de tela e impressão. |
| `compose.yaml`, `Dockerfile` e `requirements.txt` | Serviços locais, imagem da aplicação e dependências. |
| `.env.example`, `.gitignore` e `.dockerignore` | Configuração opcional da porta e endereço de publicação e exclusão de arquivos locais do Git e da construção da imagem. |
| `docs/` | Especificação, decisões e roteiro de demonstração. |

- [Visão geral](docs/visao_geral.md)
- [Requisitos](docs/requisitos.md)
- [Fluxos do sistema](docs/fluxos_do_sistema.md)
- [Arquitetura e decisões técnicas](docs/arquitetura.md)
- [Modelo de dados](docs/modelo_de_dados.md)
- [Segurança e privacidade](docs/seguranca_e_privacidade.md)
- [Riscos e dificuldades](docs/riscos_e_dificuldades.md)
- [Roteiro de apresentação](docs/apresentacao.md)
