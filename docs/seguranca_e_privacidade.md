# Segurança e privacidade

## Dados de demonstração

Os cadastros, exames e laudos são fictícios. A figura de endoscopia foi fornecida como imagem ilustrativa obtida na internet e aparece identificada como material de demonstração, sem relação com os registros ou finalidade diagnóstica. A fonte e a licença não estão registradas. Antes de qualquer publicação, documentar a referência e confirmar a permissão de uso. Evitar identificadores de pacientes e dados reais em exemplos, capturas ou testes.

## Versão local

Por padrão, a aplicação é publicada no endereço de loopback e o MongoDB não tem porta publicada no host. A seleção de perfil apenas muda a apresentação. O banco está sem autenticação para a demonstração isolada e usa somente registros fictícios. O formulário restringe pacientes e médicos a catálogos fixos. O arquivo `.env.example` define as opções de porta e endereço de publicação e `.env` é excluído do Git e da construção da imagem.

## Autenticação e perfis planejados

Prever contas individuais, senhas armazenadas como hash e sessões autenticadas. A autorização será aplicada pelo servidor em cada operação, inclusive leitura de imagens e abertura da segunda via. A hipótese a validar com a instituição é que a secretaria cadastre e localize exames, consulte e imprima laudos salvos, e que o médico elabore e altere seus laudos. A visibilidade entre médicos e o alcance de consulta da secretaria dependem de revisão.

## Credenciais e riscos

Configurar segredos por variáveis de ambiente ou pelo mecanismo de segredos da hospedagem. Versionar apenas um modelo com nomes e valores ilustrativos. Manter o banco em rede interna e usar HTTPS na demonstração online. Revisar especialmente contas compartilhadas, permissões excessivas, links de arquivos acessíveis sem autorização e dados registrados em logs.

## Antes de qualquer uso real

Qualquer uso real dependeria de avaliação institucional, técnica, jurídica, de segurança e de privacidade, incluindo conformidade com a LGPD, autorização institucional e validação dos processos. A avaliação deve abranger controle de acesso, responsabilidades, tratamento e retenção de dados, registro de atividades, resposta a incidentes, backup do banco e das imagens e testes de restauração. Também precisaria validar o fluxo com os profissionais envolvidos e avaliar integrações com equipamentos.

## Acesso pelo telefone e cache

A publicação padrão usa o loopback. Para teste pelo telefone pode-se publicar somente a aplicação no IPv4 de uma rede privada, pelo tempo do teste. O MongoDB continua sem porta publicada. O HTTP pelo IPv4 local não fornece o contexto seguro exigido para registrar o service worker. Use a exceção de loopback no computador, encaminhamento USB no Android ou HTTPS local confiável no dispositivo para validar o PWA.

O cache do service worker contém exclusivamente a página genérica de contingência. Exames, laudos e dados de usuários não são armazenados no cache offline. As páginas de exames são enviadas com `Cache-Control: no-store`.
