# Dados demonstrativos

`site/exames.js` fornece um catálogo fixo. Cada objeto tem `id`, `paciente`, `tipo`, `data` em ISO e `medico`. O laudo é um texto genérico compartilhado, sem achados diagnósticos.

| Identificador | Paciente | Tipo | Data |
|---|---|---|---|
| `endoscopia-001` | Paciente Fictício 001 | Endoscopia | 15/10/2026 |
| `colonoscopia-002` | Paciente Fictício 002 | Colonoscopia | 16/10/2026 |
| `cpre-003` | Paciente Fictício 003 | CPRE | 17/10/2026 |

O identificador na URL seleciona um exemplo conhecido. A data é exibida no formato brasileiro. A imagem ilustrativa aparece por tipo, sem vínculo com os registros. Não há tabela, base de dados ou informações individuais persistidas.
