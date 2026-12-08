# Modelo de dados

## Demonstração local

A coleção `endoscopia_demo.exames` armazena `_id` (ObjectId), `paciente`, `medico`, `tipo`, `data` (texto ISO `AAAA-MM-DD`) e `laudo` (texto fixo fictício). Pacientes, médicos e tipos vêm de listas na aplicação. Três documentos iniciais usam IDs fixos e são inseridos somente se estiverem ausentes. O volume do Compose mantém os exames cadastrados entre inicializações. O template acrescenta uma imagem estática aos laudos do tipo Endoscopia. A figura fica fora do MongoDB e é independente dos registros fictícios.

## Modelo planejado

As coleções e os campos abaixo são propostas para MongoDB. Cada documento terá um `_id`. Campos terminados em `_id` referenciam o identificador da coleção correspondente.

| Coleção | Campos previstos além de `_id` |
|---|---|
| `pacientes` | `codigo`, `nome`, `criado_em` |
| `usuarios` | `login`, `nome_exibicao`, `perfil`, `senha_hash`, `ativo` |
| `tipos_exame` | `codigo`, `nome`, `ativo` |
| `exames` | `paciente_id`, `medico_id`, `tipo_exame_id`, `data_exame`, `criado_por`, `criado_em` |
| `laudos` | `exame_id`, `texto`, `criado_por`, `criado_em`, `alterado_por`, `alterado_em` |
| `imagens` | `exame_id`, `chave_arquivo`, `legenda`, `tipo_midia`, `associado_por`, `associado_em` |

Um paciente pode ter vários exames. Cada exame vincula um paciente, um usuário médico e um tipo. A proposta é permitir até um laudo por exame, com índice único em `laudos.exame_id`, e várias imagens por exame. A última alteração pode ficar vazia até a primeira edição. Os registros de autoria referenciam usuários da aplicação. Os bytes das imagens ficam fora do banco.

Para apoiar a pesquisa, prever índices sobre paciente, data e tipo de exame e validar combinações conforme as consultas da aplicação. O código do paciente, o código do tipo e o login devem ser únicos.

## Exemplo fictício

O paciente `DEMO-001`, com nome de exibição **Paciente Fictício 001**, tem uma endoscopia em 15/10/2026 vinculada ao usuário `medico_demo`. O laudo guarda o texto **Laudo fictício para teste de impressão** e referencia `medico_demo` como autor. A imagem associada usa a chave `figura-sintetica-01.png` e a legenda **Ilustração gerada para demonstração**. Os códigos e logins deste exemplo facilitam a leitura. O vínculo no banco usará identificadores.
