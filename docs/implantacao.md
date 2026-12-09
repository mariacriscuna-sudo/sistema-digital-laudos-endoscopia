# Importação na Vercel

A versão estática aguarda revisão. O repositório GitHub deve continuar privado. A URL de produção pode ter acesso público mesmo com o código privado. Qualquer pessoa com o link público poderá abrir a demonstração e obter os arquivos servidos.

## Antes de importar

Confira os filtros, laudos e a impressão abrindo `site/index.html`. Autorize o envio da conversão à branch `main` antes de importar. Registre a fonte e a licença da imagem ilustrativa e confirme a permissão de uso público do emblema antes de publicar esta versão com as imagens.

## Import Project

1. No painel Vercel, abra **Add New → Project**, conecte a conta GitHub e conceda acesso somente ao repositório privado `flaviodgiko-ai/sistema-digital-laudos-endoscopia`. Na lista **Import Git Repository**, selecione **Import** para esse repositório.
2. Na configuração do projeto, use os campos abaixo.

   | Campo | Valor |
   |---|---|
   | Project Name | `sistema-digital-laudos-endoscopia` ou outro nome disponível |
   | Framework Preset | **Other** |
   | Root Directory | **site** |
   | Build Command | Ative **Override** e deixe vazio |
   | Install Command | Vazio. O projeto não instala dependências. |
   | Output Directory | **.** a partir de `site` |
   | Environment Variables | Nenhuma |
   | Production Branch | `main`. Confira nas configurações Git do projeto. |

   `site/vercel.json` registra os valores de framework, build, instalação e saída. A seleção de **Root Directory** é feita no painel. Assim, `docs/`, o README e demais arquivos externos a `site/` ficam fora do site. [Configuração de build e pasta raiz](https://vercel.com/docs/builds/configure-a-build)
3. Depois de revisar as configurações e confirmar a autorização das imagens, selecione **Deploy**. Abra **Visit** no deploy de produção e copie o endereço HTTPS exibido pela Vercel.
4. Abra o link em uma janela privada no computador ou no navegador do telefone. Se a Vercel pedir login, confira a configuração de proteção do deploy de produção antes de compartilhar. Teste lista, filtro, laudo e segunda via. Use o endereço da Vercel para visitar o site.

O site é aberto no navegador, sem instalação. Uma integração Git ativa pode gerar novos deploys ao enviar novos commits. Revise a configuração de implantação antes de atualizar `main`. [Deploys integrados ao Git](https://vercel.com/docs/builds)
