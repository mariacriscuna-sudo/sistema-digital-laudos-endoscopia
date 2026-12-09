# Arquitetura

A demonstração é um site estático. A pasta `site/` é a raiz que a Vercel deve servir. O HTML abre diretamente no navegador com caminhos relativos, inclusive pelo sistema de arquivos. Não há etapa de compilação ou dependências de execução.

| Arquivo | Responsabilidade |
|---|---|
| `site/index.html` e `site/lista.js` | Lista e filtros executados no navegador. |
| `site/laudo.html` e `site/laudo.js` | Seleção de exemplo pelo identificador na URL, laudo, segunda via e impressão. |
| `site/exames.js` | Os três registros, o texto fixo do laudo e a formatação de datas. |
| `site/estilos.css` | Paleta aprovada, cartões no celular, tabela no computador e estilos de impressão. |
| `site/imagens/` | Emblema fornecido, imagem ilustrativa rotulada e ícone do site. |
| `site/vercel.json` | Configuração estática, sem instalação de dependências nem build. |

O parâmetro `via=2` abre a segunda via do mesmo exemplo. O DOM guarda somente o estado visual da página. Não há backend, API, banco de dados, localStorage, sessionStorage, autenticação ou sincronização. O PWA foi retirado. A documentação e os originais locais ficam fora de `site/`.
