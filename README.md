# Sistema Digital de Laudos de Endoscopia

> **DEMONSTRAÇÃO — DADOS FICTÍCIOS.** Protótipo acadêmico. Não inserir nem usar dados de pacientes reais.

Site estático em HTML, CSS e JavaScript para apresentar a consulta e a impressão de laudos fictícios de endoscopia, colonoscopia e CPRE. Toda a interação ocorre no navegador, sem backend, API, banco de dados ou armazenamento pelo site. Não é necessário instalar um aplicativo. O manifesto e o modo offline da PWA anterior foram removidos para simplificar esta versão.

## Abrir localmente

Abra `site/index.html` diretamente no navegador. No PowerShell, a partir da raiz do projeto:

```powershell
Start-Process .\site\index.html
```

1. Clique em **Buscar** com os filtros vazios para ver os três exames.
2. Escolha paciente, data registrada ou data no calendário e tipo. Os critérios podem ser combinados. Uma seleção sem correspondência mostra uma mensagem e **Limpar** volta à lista completa.
3. Abra **Ver laudo → Abrir segunda via → Imprimir**. Confira o aviso de dados fictícios na prévia. **Enviar PDF (demonstração)** exibe uma mensagem local, sem gerar ou transmitir arquivo.

A versão atual é de consulta. O site oferece seleções com opções fixas e calendário, sem formulário de cadastro. Nenhum dado ou volume da instalação anterior é necessário para abrir o site.

## Imagens e identidade visual

A paleta usa vermelho, detalhes laranja e fundo branco. O emblema fornecido aparece no cabeçalho. A imagem de endoscopia obtida na internet aparece somente no laudo de Endoscopia e em sua segunda via, marcada **IMAGEM ILUSTRATIVA — USO DEMONSTRATIVO**. Ela não está vinculada ao paciente ou ao texto fictício. Os arquivos estão em `site/imagens/`, junto de um ícone gráfico do projeto.

A fonte e a licença da imagem ilustrativa não estão registradas. A autorização para uso público do emblema também não foi documentada. Antes de tornar a URL pública com esses arquivos, registre a fonte e a licença e confirme as permissões de uso. A demonstração local pode ser revisada agora.

## Publicar no GitHub Pages

A publicação ainda não foi feita. O workflow `.github/workflows/pages.yml` disponibiliza somente `site/`, sem build. A execução é manual e exige a branch `main`. A documentação fica fora do artefato.

1. Confirme as permissões das duas imagens descritas acima antes de publicar. Depois da revisão, faça commit e push da versão estática e do workflow para a branch `main` do repositório.
2. No GitHub, abra o repositório **flaviodgiko-ai/sistema-digital-laudos-endoscopia**. Em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions**. O modo **Deploy from a branch** oferece a raiz ou `docs/`; o workflow permite publicar diretamente a pasta `site/`. [Configurar a origem do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. Abra **Actions → Publicar demonstração no GitHub Pages → Run workflow**. Selecione `main` e confirme. Após a execução concluir, abra o link mostrado no ambiente **github-pages** ou em **Settings → Pages**.
4. Sem domínio personalizado, a URL esperada é [flaviodgiko-ai.github.io/sistema-digital-laudos-endoscopia/](https://flaviodgiko-ai.github.io/sistema-digital-laudos-endoscopia/). Abra o endereço informado pelo GitHub no computador ou celular. Os caminhos relativos dos recursos e do laudo funcionam sob o prefixo do repositório.
5. Para atualizar o site, envie a versão revisada à `main` e execute o workflow novamente.

Em repositório privado, o GitHub Pages exige um plano compatível, como GitHub Pro, Team ou Enterprise. Confira a disponibilidade em **Settings → Pages**. A privacidade do repositório e a visibilidade do site são independentes. Confira o acesso em uma janela anônima antes de compartilhar. [Disponibilidade do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Pastas e documentação

- `site/` contém as páginas, estilos, dados fictícios, interações, imagens.
- `.github/workflows/pages.yml` configura a publicação manual no GitHub Pages.
- `docs/` contém o material de projeto e fica fora da raiz de publicação.

- [Visão geral](docs/visao_geral.md)
- [Requisitos](docs/requisitos.md)
- [Fluxos](docs/fluxos_do_sistema.md)
- [Arquitetura](docs/arquitetura.md)
- [Dados fictícios](docs/modelo_de_dados.md)
- [Segurança e privacidade](docs/seguranca_e_privacidade.md)
- [Riscos e dificuldades](docs/riscos_e_dificuldades.md)
- [Apresentação](docs/apresentacao.md)
- [Guia anterior de Vercel (referência histórica)](docs/implantacao.md)
