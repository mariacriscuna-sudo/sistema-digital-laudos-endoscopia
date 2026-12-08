# Requisitos

## Funcionais

| ID | Requisito |
|---|---|
| RF01 | Cadastrar pacientes fictícios. |
| RF02 | Cadastrar exame com tipo, data, médico e paciente. |
| RF03 | Disponibilizar inicialmente endoscopia, colonoscopia e CPRE. |
| RF04 | Elaborar, salvar e atualizar um laudo demonstrativo associado ao exame. |
| RF05 | Associar imagens sintéticas ou referências do acervo de demonstração. |
| RF06 | Buscar exames por paciente do catálogo, datas registradas ou calendário e tipo, com filtros combináveis. Uma busca sem critérios lista todos os exames e uma busca sem correspondências informa o resultado na própria tela. |
| RF07 | Consultar o laudo salvo e imprimir uma segunda via identificada como demonstrativa. A ação **Enviar PDF (demonstração)** só informa que a transmissão é simulada. |
| RF08 | Autenticar usuários e aplicar permissões por perfil. As permissões específicas de médico e secretaria são hipóteses a validar com a instituição. |
| RF09 | Registrar usuário e momento da criação e da última alteração de cada laudo. |

## Não funcionais

- Usar dados fictícios em cadastros, exemplos e materiais de apresentação. Identificar a imagem ilustrativa de endoscopia como material de referência, sem vínculo clínico.
- Armazenar arquivos de imagem separadamente, com metadados e referências no MongoDB.
- Verificar autorização no servidor para operações e acesso a laudos e imagens.
- Manter segredos fora do repositório e preparar um ambiente local reproduzível com Docker Compose.
- Identificar o caráter acadêmico na apresentação e nas saídas de impressão.

## Escopo

A demonstração local implementa RF02, RF03, RF06 e RF07. Usa catálogos fictícios fixos em vez de cadastro de pacientes (RF01). Exibe texto fixo em vez de edição de laudos (RF04), uma imagem ilustrativa fixa por tipo, disponível apenas em endoscopia (RF05) e seleção visual de perfil (RF08). Autenticação, autorização, autoria de laudos (RF09) e eventual demonstração online ficam para avaliação posterior. Estão fora do escopo a migração de dados reais, a integração com equipamentos, a assinatura digital e o uso clínico. O cadastro de tipos pela interface, o envio de imagens e a visibilidade entre médicos estão em revisão.
