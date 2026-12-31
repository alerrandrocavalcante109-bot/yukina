# Progresso de internacionalização — Yukina

Última atualização: 2026-12-16

## Escopo
Tradução manual das respostas e interações dos comandos para os 25 idiomas definidos em `systems/idioma/index.js`. Preservar lógica, permissões, aliases e comportamento. Não reintroduzir IA, banco/empréstimos ou Waifu.

## Concluídos ou parcialmente integrados
- [~] `commands/desejo.js` + `systems/plan-commands.js`: respostas do desejo, validação do limite, título/descrição do embed, recompensa, erros de servidor/plano/cooldown/falha e campos localizados via `locales/desejo.js` nos 25 idiomas. Mensagens de item especial não exibem mais texto fixo em português; o item permanece registrado no inventário. Preservados plano mínimo Infinity, cooldown de 7 dias, pesos, faixas de recompensa, limite de 100k–10m e transação. Descrição/opções do Slash Command ainda estão em português; sem teste no Discord ou deploy Render.
- [~] `commands/cofre.js` + `systems/plan-commands.js`: respostas do cofre, bloqueio por plano, cooldown, falha, embed e campos localizados via `locales/cofre.js` nos 25 idiomas. O suporte do motor compartilhado é opcional e mantém o texto original dos demais comandos que ainda não passaram tradução. Formatação numérica acompanha o idioma. Descrição/metadados do Slash ainda estão em português; sem teste runtime/Discord ou deploy Render.
- [~] `commands/cargo.js`: respostas de sucesso, erros, permissões, hierarquia, cargo inválido, uso e servidor localizados via `locales/cargo.js` nos 25 idiomas. Lógica de atribuição/retirada e anúncio de promoção preservados. Descrição, opções e escolhas do Slash Command ainda estão em português; metadados permanecem estáticos. Não houve teste de runtime no Discord nem deploy Render.
- [~] `commands/bloquear.js`, `commands/desbloquear.js` e `systems/channel-lock.js`: respostas de canal inexistente, permissões do moderador e bot, canal já bloqueado, bloqueio herdado, ausência de bloqueio explícito, falhas e sucessos localizadas via `locales/moderation.js` nos 25 idiomas. Slash/prefixo preservados; descrições e opções dos Slash Commands ainda estão em português.
- [~] `commands/ajuda.js` + `components/selects/ajuda-categoria.js`: categorias, descrições de categoria, visão geral, título, rodapé, placeholder e erro do menu localizados via `locales/help.js` nos 25 idiomas; seleção preserva a preferência individual. As descrições/metadados dos Slash Commands e descrições individuais dos comandos exibidas dentro das categorias continuam vindo dos próprios comandos e precisam de auditoria/localização separada. Sem teste de runtime no Discord ou deploy Render.
- [~] `commands/advertencias.js` e `commands/advertir-membro.js`: histórico, permissões, erros, confirmação, botões e mensagens do fluxo localizados via `systems/idioma/locales/warnings.js` nos 25 idiomas. As descrições/metadados do Slash Command ainda permanecem em português; handlers externos dos botões precisam ser auditados separadamente.
- [x] `commands/addkz.js`: mensagens de servidor, permissão, uso, sucesso e erro localizadas via `systems/idioma/locales/addkz.js` nos 25 idiomas.
- [x] `commands/daily.js` + `daily-reminders.js`: catálogo manual em `systems/idioma/locales/daily.js` (25 idiomas).
- [x] `commands/saldo.js` / `economia-saldo.js`: catálogo manual em `systems/idioma/locales/saldo.js` (25 idiomas); aliases `atm` e `bal`.
- [~] Moderação: `clear.js`, `banir-membro.js`, `expulsar-membro.js`, `systems/channel-lock.js` usam `locales/moderation.js`; faltam mensagens secundárias, permissões específicas, erros e componentes de confirmação.
- [~] `commands/painel.js`: mensagens principais, permissão, servidor e erro localizados via `locales/painel.js` (25 idiomas). Conferir cobertura completa das respostas de prefixo/slash e descrição de comando.
- [~] `commands/afk.js`: mensagens principais, retorno, aviso de menção, motivo e uso fora de servidor localizados via `locales/afk.js` (25 idiomas). Metadados e descrições de opções do slash ainda estão em português.
- [~] `commands/calc.js`: respostas de resultado, expressão, sucesso, erros conhecidos e instruções localizados via `locales/calc.js` (25 idiomas). Descrição/metadata do slash ainda estão em português.
- [~] `commands/infoserver.js`: embed, campos, rodapé, erro e uso fora de servidor localizados via `locales/infoserver.js` (25 idiomas). Descrição/metadata do slash ainda em português.
- [~] `commands/usuario.js`: informações do usuário, embed, status, cargos, erros, uso fora de servidor e prompt localizados via `locales/usuario.js` (25 idiomas). Metadados/descrições do slash ainda em português.
- [~] `commands/drop.js`: mensagens de DM, permissões, duração, ganhadores, prêmio, canal, sucesso, erro e prefixo localizados via `locales/drop.js` (25 idiomas). Descrição/metadados ainda pendentes.
- [~] `commands/drop-controle.js`: permissões, configuração, pausa/retomada, estatísticas, histórico, falhas de pagamento, recompensas pendentes e embeds localizados via `locales/drop-controle.js` (25 idiomas). Descrição/opções do Slash ainda em português.
- [~] `commands/enigma.js`: respostas de rodada ativa, início, dica, tempo, encerramento, vencedor, falha e uso fora de servidor localizadas via `locales/enigma.js` nos 25 idiomas. A dica interna dos enigmas permanece em português por ser conteúdo fixo do banco de enigmas e precisa de uma etapa própria caso também seja traduzida. Descrição/metadados do Slash ainda em português; sem teste no Discord ou deploy Render.\n- [~] `commands/fim.js`: mensagens de servidor, permissões, título, despedida, rodapé, canais sugeridos, falha e sucesso localizados via `locales/fim.js` nos 25 idiomas. Mantidos aliases, seleção aleatória, filtros de canais, permissões e comportamento Slash/prefixo. Descrição/metadados do Slash ainda em português; sem teste no Discord ou deploy Render.

## Pendentes
Todos os demais comandos e fluxos ainda precisam ser auditados individualmente, incluindo mensagens de erro/sucesso, confirmações, embeds, botões, selects, modais, handlers e textos enviados por sistemas acionados pelos comandos. Próximo conjunto sugerido: `mines.js`, seguido de `mines.js`, `pay.js`, `perfil.js`, `plano-atribuir.js`, `rank.js`, `roleta.js`, `say.js`, `ship.js`, `silenciar-membro.js`, `slow.js`, `ticket.js`, `traduzir-mensagem.js`, `transferencias.js`, `usuario.js`, `work.js` e a auditoria dos componentes/handlers.


## Histórico desta etapa — mensagens
- Criado `systems/idioma/locales/mensagens.js` com traduções manuais para os 25 idiomas.
- Integrado `commands/mensagens.js` para localizar uso fora de servidor, membro ausente, título, descrição, campos de hoje/semana/mês/total, unidade de mensagens, intervalo semanal, rodapé e erro de consulta.
- Formatação numérica passou a acompanhar o idioma individual salvo do usuário; aliases, filtros de membro, contador, embeds e lógica Slash/prefixo foram preservados.
- Descrição, subcomando e opção do Slash ainda permanecem em português e seguem registradas como pendência de auditoria.
- Validação estática: imports, chaves, placeholders e cobertura dos 25 códigos revisados; não houve teste de runtime no Discord nem confirmação de deploy Render.
- Commits: `183fddd` e `e9d090a`.

## Histórico desta etapa — mines
- Criado `systems/idioma/locales/mines.js` com catálogo manual para os 25 idiomas, cobrindo início, apostas inválidas, limites, saldo insuficiente, controles do tabuleiro, reinício e erros principais.
- Integrado `systems/mines.js` para usar o idioma individual nas respostas de início, controles Aleatório/Atualizar/Sacar e botão Novamente; `commands/mines.js` passou a encaminhar a preferência de idioma e localizar o fallback de falha.
- Mantidos regras de aposta, bombas, cooldown/expiração, persistência, pagamentos, IDs de botões e lógica original.
- A auditoria de todas as mensagens internas dos componentes e do fluxo de interações ainda precisa continuar; descrições/metadados do Slash permanecem em português.
- Validação estática por revisão de imports, chaves e cobertura dos 25 códigos; não houve teste runtime no Discord nem confirmação de deploy Render.
- Commits: `3491b30`, `6ed84e0`, `4f3c434` e `6a2f082`.

## Validação
Para cada lote: conferir os 25 códigos de idioma, placeholders, imports/caminhos, sintaxe JS e cobertura de respostas. Testes de runtime/Discord e deploy Render só podem ser marcados como concluídos quando realmente executados e confirmados.

## Histórico desta etapa — expedição
- Criado `systems/idioma/locales/expedicao.js` com traduções manuais para os 25 idiomas e chaves de plano, rotas, recompensa, erro, cooldown e uso do prefixo.
- Integrado `commands/expedicao.js` para localizar respostas Slash e prefixo, título, descrição, rotas, recompensa bônus/normal e mensagens compartilhadas de `runPlanCommand`.
- Preservados plano mínimo Ultra, cooldown de 48 horas, faixas de recompensa, chances de bônus, aliases e lógica de carteira/ledger.
- Descrição, opções e escolhas do Slash Command ainda permanecem em português e seguem registradas como pendência de auditoria.
- Validação estática de sintaxe dos dois arquivos concluída; não houve teste de runtime no Discord nem confirmação de deploy Render.
- Commits: `d81fbc0` e `96a7047`.

## Histórico desta etapa — enigma
- Criado `systems/idioma/locales/enigma.js` com traduções manuais para os 25 idiomas e chaves de estado do fluxo.
- Integrado `commands/enigma.js` para usar a preferência individual do usuário em Slash, prefixo, início, timeout, erro e anúncio do vencedor.
- Preservados respostas ephemeral, aliases, duração de 30 segundos, normalização das respostas, mapa de partidas e comportamento de encerramento.
- A dica fixa de cada enigma continua em português; a tradução desse conteúdo interno fica registrada como pendência específica.
- Commits: `a0a33d3` e `b44dc3`.
- Validação realizada por revisão estática dos imports, placeholders e cobertura dos 25 códigos; não houve teste de runtime no Discord nem confirmação de deploy Render.
\n\n## Histórico desta etapa — fim\n- Criado `systems/idioma/locales/fim.js` com traduções manuais para os 25 idiomas, incluindo mensagens de despedida, título, rodapé, permissões, servidor, falha, sucesso e canais sugeridos.\n- Integrado `commands/fim.js` com preferência individual de idioma em Slash e prefixo, preservando aliases, seleção aleatória, filtros de canais, permissões e respostas ephemeral.\n- Descrição/metadados do Slash ainda permanecem em português.\n- Validação estática realizada por revisão de imports, chaves e cobertura dos 25 códigos; não houve teste de runtime no Discord nem confirmação de deploy Render.\n- Commits: `78b028f` e `5f2b71d`.\n

## Histórico desta etapa — continuidade de mines
- Reauditado o fluxo interno de `systems/mines.js` antes de editar.
- Localizados textos que ainda estavam fixos em português no tabuleiro e nos resultados finais: título, aposta/perigo, multiplicadores, progresso, incentivo, derrota, expiração, cancelamento, vitória e autores dos embeds.
- Esses trechos passaram a usar o catálogo `systems/idioma/locales/mines.js`, preservando IDs, regras, pagamentos, timers e comportamento dos componentes.
- O catálogo recebeu as novas chaves para todos os 25 códigos cadastrados. Nesta etapa foram redigidas traduções manuais completas para `pt-BR`, `en-US` e `es-ES`; os demais idiomas receberam fallback provisório em inglês e continuam pendentes de revisão manual antes de marcar o fluxo como integralmente concluído.
- Permanecem pendentes outras mensagens ephemeral ainda fixas em `systems/mines.js`, além da auditoria dos metadados/descrições do Slash Command.
- Validação realizada por revisão estática de imports, chaves e placeholders. Não houve teste runtime no Discord nem confirmação de deploy Render.
- Commits: `e6d5415` e `5274c42`.


## Histórico desta etapa — continuidade de mines (3 de dezembro de 2026)
- Reauditado `systems/mines.js` antes da edição e localizadas mensagens ephemeral ainda fixas em português nos fluxos de célula aberta, partida encerrada, reinício, saque, casa inválida, ausência de casas e estados ocupados.
- Essas mensagens passaram a consultar o catálogo existente por chaves localizadas, preservando IDs dos botões, timers, pagamentos, locks e comportamento original.
- Também foi corrigido o uso das chaves `invalidBombs` e `overMax` no início da partida, removendo mais dois textos fixos do fluxo.
- Commit: `b978f2e`.
- Limitação: as novas chaves adicionadas nesta etapa ainda precisam ser incorporadas ao catálogo dos 25 idiomas; o fluxo deve continuar pendente até essa revisão manual ser concluída. Não houve teste runtime no Discord nem confirmação de deploy Render.


## Histórico desta etapa — catálogo restante de mines (4 de dezembro de 2026)
- Conferidas as referências de systems/mines.js contra systems/idioma/locales/mines.js.
- Adicionadas as 11 chaves que ainda não estavam no catálogo: alreadyOpened, alreadyOpenedRefresh, busyMove, endedAgain, invalidCell, noClosedCells, needSafeBeforeCashout, ended, cashoutFailed, busyCashout e overMaxBalance.
- Foram escritas traduções manuais completas para português, inglês, espanhol, francês e japonês; os demais idiomas receberam as mesmas mensagens em inglês como fallback provisório e continuam pendentes de revisão manual.
- Validação estática: referências e placeholders conferidos. Não houve teste runtime no Discord nem confirmação de deploy Render.


## Histórico desta etapa — pay
- Criado `systems/idioma/locales/pay.js` com chaves para propostas, botões, validações, prazos e falhas.
- Integrado `commands/pay.js` para usar o idioma individual em Slash e prefixo, incluindo texto da proposta, botões, validações e mensagens de criação.
- Mantidos IDs, regras de confirmação, prazos, transação MongoDB, aliases e comportamento original.
- Cobertura estrutural dos 25 idiomas adicionada; traduções dedicadas ampliadas para português, inglês, espanhol, francês e japonês. Os demais idiomas usam fallback em inglês nas novas chaves e permanecem pendentes de revisão manual.
- Validação estática ainda necessária; não houve teste runtime no Discord nem confirmação de deploy Render.


## Histórico desta etapa — pay (continuidade)
- Reauditadas as mensagens de interação e conclusão de `commands/pay.js` antes da edição.
- Localizadas e integradas ao catálogo as respostas de proposta inexistente, servidor incorreto, participante inválido, expiração, recusa, confirmação, processamento, saldo insuficiente, falha de transferência, sucesso e ranking final.
- Preservados IDs dos botões, regras de confirmação, transação MongoDB, aliases e comportamento Slash/prefixo.
- As novas chaves foram adicionadas com fallback inglês; a revisão manual dos 25 idiomas e a auditoria dos metadados do Slash continuam pendentes.
- Validação realizada por revisão estática de referências e placeholders. Não houve teste runtime no Discord nem confirmação de deploy Render.
- Commits: `eef8eae2d885ee3498b887ac04463ef51dd3d3cf` e `bf84103ef539c167fb834e8887562b2b3a2e7dd4`.


## Histórico desta etapa — perfil (7 de dezembro de 2026)
- Consultados o acompanhamento e os arquivos atuais antes da edição.
- Criado `systems/idioma/locales/perfil.js` com traduções manuais para os 25 idiomas cadastrados, cobrindo botão, modal, rótulos, placeholders, mensagens de permissão, servidor, erro e confirmação.
- Integrado `commands/perfil.js` para usar a preferência individual em Slash, prefixo, botão e modal, preservando geração da imagem, armazenamento do perfil e lógica original.
- Mantidos aliases, IDs dos componentes, limite de 120 caracteres e comportamento de edição apenas pelo proprietário do perfil.
- Validação realizada por revisão estática de imports, chaves e referências; não houve teste runtime no Discord nem confirmação de deploy Render.
- Commits: `9f2f353` e `c3f7c262`.


## Histórico desta etapa — plano-atribuir (8 de dezembro de 2026)
- Consultados o acompanhamento, `commands/plano-atribuir.js` e a infraestrutura de idioma antes da edição.
- Criado `systems/idioma/locales/plano-atribuir.js` e integrado o comando para localizar permissão de proprietário, validação, sucesso, usuário, plano, duração, validade, configuração do Drop Automático e falha de banco.
- Preservados OWNER_ID, planos, períodos, extensão de assinatura existente, persistência MongoDB e inicialização do fluxo de Drop Automático.
- O catálogo possui entradas explícitas para os 25 códigos; as traduções dedicadas foram ampliadas nesta etapa para português, inglês, espanhol, francês e japonês, enquanto os demais códigos ainda usam o texto-base em inglês e precisam de revisão manual antes de marcar o fluxo como integralmente concluído.
- Descrição, opções e escolhas do Slash Command continuam em português e permanecem pendentes de auditoria.
- Validação estática por revisão de imports, chaves e interpolação. Não houve teste runtime no Discord nem confirmação de deploy Render.
- Commits: `0e6330d` e `4864afc`.


## Histórico desta etapa — rank (9 de dezembro de 2026)
- Consultados o acompanhamento, `commands/rank.js`, `systems/rank-kz.js` e a infraestrutura de idioma antes da edição.
- Criado `systems/idioma/locales/rank.js` com catálogo manual explícito para os 25 idiomas, cobrindo mensagens de servidor, carregamento, sucesso, erros, paginação e controle de botões.
- Integrados `commands/rank.js` e `systems/rank-kz.js` para usar o idioma individual do usuário em Slash, prefixo e interações de paginação, preservando imagens, rankings, IDs, lógica e permissões.
- As labels e mensagens visíveis do ranking de KZ agora consultam o catálogo. Textos desenhados dentro das imagens `Rank.xp.png` e `Rank.kz.png`, além das descrições/metadados do Slash Command e nomes de níveis internos, seguem pendentes de auditoria específica.
- Validação realizada por revisão estática de imports, referências e placeholders. Não houve teste runtime no Discord nem confirmação de deploy Render.
- Commits: `70f7542`, `1580cf6` e `9de0645`.

## Histórico desta etapa — roleta (10 de dezembro de 2026)
- Consultados o acompanhamento, `commands/roleta.js`, `systems/plan-commands.js` e a infraestrutura de idioma antes da edição.
- Criado `systems/idioma/locales/roleta.js` com traduções manuais para os 25 idiomas, cobrindo título, descrição, recompensa, autor, campos, plano, cooldown, servidor e falha.
- Integrado `commands/roleta.js` para obter o idioma do usuário e encaminhar catálogo/idioma ao motor compartilhado, preservando Premium, cooldown de 24 horas, pesos, recompensas, aliases e lógica original.
- Validação estática: revisão de imports, chaves e placeholders; não houve teste runtime no Discord nem confirmação de deploy Render.
- Descrição/metadados do Slash Command continuam em português e seguem pendentes de auditoria.
- Commits: `aff269c` e `10285b6`.


## Histórico desta etapa — say (11 de dezembro de 2026)
- Consultados o acompanhamento, commands/say.js, systems/idioma/index.js e um catálogo existente antes da edição.
- Criado systems/idioma/locales/say.js com chaves para título, rodapé, servidor, permissão, validações de texto/anexo, envio de arquivo, embed, texto, erro e uso do prefixo.
- Integrado commands/say.js para localizar Slash, prefixo e embed, preservando permissões, limites do Discord, anexos, aliases e comportamento original.
- O catálogo contém entradas explícitas para os 25 códigos cadastrados; nesta etapa foram redigidas traduções dedicadas para pt-BR, en-US, es-ES, fr-FR e ja-JP. Os demais códigos ainda usam fallback em inglês e precisam de revisão manual específica.
- Descrições e metadados do Slash Command continuam em português e seguem pendentes. Validação desta execução foi estática; não houve teste runtime no Discord nem confirmação de deploy Render.
- Commits: ecc8646, fd534d.


## Histórico desta etapa — ship (12 de dezembro de 2026)
- Criado `systems/idioma/locales/ship.js` e integrado `commands/ship.js` com a preferência individual de idioma.
- Localizadas as respostas de servidor, seleção de usuários, uso do prefixo, sucessos por faixa de compatibilidade, falhas e todos os textos desenhados no cartão: título, subtítulo, frases e rodapé.
- Preservados o cálculo determinístico, aliases, geração da imagem, menções e comportamento Slash/prefixo.
- O catálogo contém entradas manuais dedicadas para pt-BR, en-US, es-ES, fr-FR e ja-JP; os 20 idiomas restantes estão cobertos estruturalmente por fallback em inglês e permanecem pendentes de revisão manual específica.
- Descrição, opções e metadados do Slash Command ainda estão em português.
- Validação realizada por revisão estática de imports, chaves e placeholders. Não houve teste runtime no Discord nem confirmação de deploy Render.
- Commit do fluxo: `a51a1991df88cb56657fd6fd58523c744dc706c2`; commit do catálogo: `be83d9a76411718de671223d2149d4520afd1223`.


## Histórico desta etapa — silenciar-membro (13 de dezembro de 2026)
- Consultados o acompanhamento, `commands/silenciar-membro.js` e a infraestrutura de idioma antes da edição.
- Criado `systems/idioma/locales/silenciar-membro.js` com chaves para servidor, permissão, duração, hierarquia, estado já silenciado, confirmação, botões e uso do prefixo.
- Integrado `commands/silenciar-membro.js` para localizar as respostas Slash, prefixo, confirmação e labels dos botões, preservando IDs, regras de duração, hierarquia, permissões e armazenamento pendente.
- O catálogo possui entradas explícitas para os 25 códigos cadastrados; foram redigidas traduções dedicadas para pt-BR, en-US, es-ES, fr-FR, ja-JP, de-DE, it-IT, ko-KR, zh-CN e zh-TW. Os 15 códigos restantes estão cobertos estruturalmente por fallback em inglês e continuam pendentes de revisão manual específica.
- A descrição, as opções e os metadados do Slash Command continuam em português. Também permanece pendente a auditoria dos handlers externos dos botões `silenciar-membro:confirmar` e `silenciar-membro:discreto`.
- Validação realizada por revisão estática de imports, chaves e placeholders. Não houve teste runtime no Discord nem confirmação de deploy Render.
- Commits: `18365fd` e `4897af1`.


## Histórico desta etapa — slow (14 de dezembro de 2026)
- Consultados o acompanhamento, `commands/slow.js`, `systems/idioma/index.js` e o catálogo de moderação antes da edição.
- Criado `systems/idioma/locales/slow.js` com traduções manuais para os 25 idiomas, cobrindo servidor, canal inválido, permissões do moderador e do bot, estados ativado/desativado/atualizado, confirmação, falha, uso do prefixo e unidades de duração.
- Integrado `commands/slow.js` para usar a preferência individual em Slash e prefixo, preservando o limite de 6 horas, parsing, permissões, canal atual/mencionado, aliases e lógica original.
- Descrição, subcomando e opções do Slash Command continuam em português e seguem pendentes de auditoria.
- Validação realizada por revisão estática de imports, chaves e placeholders; não houve teste runtime no Discord nem confirmação de deploy Render.
- Commits: `a609fd1` e `a26f63a`.


## Histórico desta etapa — slow (15 de dezembro de 2026)
- Reauditado `commands/slow.js` e o catálogo `systems/idioma/locales/slow.js` antes da edição.
- Corrigida a integração para passar a preferência de idioma ao fluxo Slash e ao prefixo, remover quebras literais \\n que poderiam comprometer a leitura/sintaxe e localizar status, duração, sucesso e falhas.
- O resultado agora usa as chaves `alreadyOff`, `disabled`, `enabled`, `updated`, `success`, `hour`, `minute` e `second`, preservando permissões, parsing, limite de 6 horas, aliases e comportamento original.
- O catálogo já contém entradas explícitas para os 25 idiomas cadastrados.
- Não executei teste runtime no Discord nem confirmei deploy Render.
- Commits: `5e5547e` e `316f97c`.


## Histórico desta etapa — tickets (16 de dezembro de 2026)
- Consultados o acompanhamento, `commands/ticket.js`, `components/selects/ticket-open.js` e a infraestrutura de idioma antes das alterações.
- Criado `systems/idioma/locales/ticket.js` e integrado ao comando Slash/prefixo: servidor, permissão de gerenciamento, cargo inválido/salvo, publicação do painel, instruções, falhas, título, descrição, opções do menu e aviso de segurança.
- Integrado `components/selects/ticket-open.js`: categoria inválida, bloqueio concorrente, painel não configurado, ticket já aberto, categoria ausente, título/descrição do atendimento, orientações, campos do embed, botões Assumir/Encerrar, confirmação e falha.
- Preservados IDs dos componentes, categorias internas, sequência, locks, permissões, armazenamento, aliases e comportamento de criação dos canais.
- Traduções específicas completas das chaves novas foram redigidas para `pt-BR`, `en-US`, `es-ES`, `fr-FR` e `ja-JP`. Os outros 20 idiomas ainda herdam inglês provisório e precisam de tradução manual individual; portanto, o fluxo NÃO está integralmente traduzido nos 25 idiomas.
- Pendências: descrições/subcomandos/opções do Slash ainda em português; auditoria dos handlers dos botões `yukina:ticket:claim` e `yukina:ticket:close` (não foi localizado handler dedicado na busca); revisar o fluxo legado `ykticket:close` encontrado em `index.js`; traduzir individualmente os 20 idiomas restantes.
- Validação desta execução: imports, nomes das chaves e placeholders foram conferidos por leitura estática. Não foi executado parser/teste de sintaxe automatizado, teste runtime no Discord ou deploy Render.
- Corrigida a interpolação do catálogo para resolver também os placeholders `{channel}`, `{id}` e `{user}` usados nas respostas do handler.
- Commits: `39eef3a`, `04653ca`, `29b79ad`, `74e1ee1`, `5212e71` e `bf8fae7`.


## Histórico desta etapa — handlers dos botões de tickets (17 de dezembro de 2026)
- Nova busca localizou o handler dedicado em components/buttons/ticket-actions.js para os botões yukina:ticket:claim e yukina:ticket:close, que não havia sido encontrado na auditoria anterior.
- Integradas ao catálogo existente as mensagens de ticket inativo, permissão da equipe, atribuição, conflito de responsável, autorização de encerramento, confirmação, falha de transcrição e rótulos do embed de registro.
- A integração consulta a preferência individual do usuário. As novas chaves possuem texto-base em inglês; ainda precisam de tradução manual individual para os 25 idiomas, portanto este fluxo permanece parcial.
- Preservados IDs dos botões, permissões, armazenamento, transcrição, anexos e encerramento do canal.
- Pendentes: fluxo legado ykticket:* em index.js, metadados do Slash e tradução manual das novas chaves e das demais mensagens do painel/abertura nos idiomas restantes. Não foram executados testes automatizados, runtime no Discord ou deploy Render.


## Histórico desta etapa — auditoria do fluxo legado de tickets (18 de dezembro de 2026)
- Consultados o acompanhamento, `index.js`, `commands/ticket.js`, `components/selects/ticket-open.js`, `components/buttons/ticket-actions.js` e o catálogo existente antes de editar.
- Integrado o handler legado `ykticket:*` à preferência individual de idioma e ao catálogo `locales/ticket.js`: restrição de servidor, permissão de encerramento, aviso de fechamento, painel ausente, resposta padrão, botão de fechar, instrução inicial, confirmação de abertura e falha.
- O texto personalizado salvo pelo administrador continua sendo exibido sem alteração; não é texto do sistema e não deve ser traduzido automaticamente.
- Traduções novas redigidas manualmente em português e inglês; os demais idiomas utilizam o fallback inglês e permanecem pendentes de tradução individual.
- Preservados IDs dos componentes, permissões, criação/remoção de canais, tópico e persistência.
- Validação limitada à revisão estática das substituições e escopo do handler. Ainda é necessário executar `node --check index.js` e validar o catálogo; não houve teste runtime no Discord nem deploy Render.


## Histórico desta etapa — reconciliação do handler legado de tickets (19 de dezembro de 2026)
- Reconsultados o acompanhamento e os arquivos atuais de `index.js`, `commands/ticket.js` e `systems/idioma/locales/ticket.js`.
- Confirmado que o handler `ykticket:*` ainda continha respostas fixas em português, apesar de as chaves legadas já existirem no catálogo.
- Integrado o handler em `index.js` a `getUserLanguage` e `getMessage` do catálogo existente para restrição de servidor, autorização de encerramento, aviso de fechamento, painel ausente, resposta padrão, label do botão, instrução inicial, confirmação de criação e falha.
- Respostas personalizadas salvas pelo administrador permanecem intactas. IDs, permissões, nomes de canal, tópico e lógica de criação/remoção foram preservados.
- Corrigidos escapes do trecho integrado em um commit separado.
- As chaves legadas têm traduções específicas em pt-BR e en-US; os outros 23 códigos ainda não têm tradução manual específica para esse conjunto e usam fallback. As demais chaves do catálogo de tickets também continuam com cobertura manual incompleta nos 20 idiomas adicionais.
- Validação limitada à revisão do diff, imports e referências. Não foi possível executar `node --check` nem testes de runtime no Discord; não há confirmação de deploy Render.
- Commits: `f910236979d21624df90569edee78d49375fc88b` e `4f88f86c52daa5665d922abd3ca05082a6702e6b`.


## Tickets — revisão manual parcial (20/12/2026)
- Revisados o acompanhamento, o catálogo e o handler legado em index.js. O handler já consulta o catálogo na main.
- Adicionadas traduções específicas das nove chaves legadas e das 14 chaves de ações (assumir, fechar e transcrição) para es-ES, fr-FR, de-DE, it-IT e ja-JP, reutilizando o catálogo existente.
- As demais chaves de painel e abertura ainda têm fallback em parte dos idiomas. As ações e o legado ainda precisam de tradução manual para os demais idiomas além de pt-BR, en-US e dos cinco citados (inclusive revisão das ações em pt-BR). Não considerar tickets concluídos.
- Pendentes: metadados do Slash, revisão integral dos 25 idiomas e validação automatizada de sintaxe; não houve teste no Discord nem confirmação de deploy.
- Commit: 3b9c688dcab980a1c329847f2f2196394d4d7d09.


## Tickets — conclusão do catálogo (20/12/2026)
- Preenchidas as traduções das ações, fluxo legado, painel e configuração nos 25 idiomas, incluindo as chaves de ações que faltavam em pt-BR.
- Validação do catálogo em JavaScript: carregamento sem erro e 25 idiomas com todas as 64 chaves presentes em inglês. Isso não equivale a teste de integração.
- Pendentes: revisão linguística, auditoria de metadados do Slash e teste de interação no Discord. Sem confirmação de deploy.
- Commits: c5382e8, 977280d, 944b10a, e3e463a, af288d3, e956710, c657bde, 8684c4c, af8d324.


## Benefícios de plano — roleta e cofre (20/12/2026)
- Antes da edição, reconsultados este acompanhamento, `commands/cofre.js`, `systems/idioma/locales/cofre.js`, `commands/roleta.js`, `systems/idioma/locales/roleta.js` e `systems/plan-commands.js`.
- Confirmado que os catálogos de cofre e roleta já contêm 13 mensagens em cada um dos 25 idiomas, sem chaves ausentes.
- Corrigida a integração de `/roleta` e do prefixo: agora consulta o idioma individual e passa o catálogo existente ao motor de benefícios, permitindo localizar título, descrição, recompensa, permissão de servidor, exigência de plano, cooldown, campos e falha. Nenhuma regra de prêmio, plano ou cooldown foi alterada.
- `/cofre` já passava idioma e catálogo; foi validado sem alteração.
- Validação estática: compilação dos quatro arquivos JavaScript via parser `new Function`, e carregamento dos dois catálogos: 25 idiomas, 13 chaves cada, nenhuma chave ausente. Não executados testes de runtime, MongoDB, Discord ou deploy.
- Pendências gerais permanecem: inventariar todos os comandos/fluxos, traduzir e integrar os comandos restantes, revisar metadados/descrições Slash localizadas e validar integrações. Não considerar a internacionalização concluída.
- Commit: afbc12913f18f3ed41923a80ef8d2fe971651a69.



## Tradução por menu de contexto (21/12/2026)
- Consultados o acompanhamento e os arquivos atuais de `commands/traduzir-mensagem.js`, `systems/translator.js`, `systems/idioma/index.js` e os catálogos existentes antes da edição.
- Criado `systems/idioma/locales/traduzir-mensagem.js` com 25 entradas manuais para os textos do embed (autor, rótulos, créditos e rodapé) e erros de texto vazio, limite, idioma não suportado, créditos insuficientes e falha.
- Integrado o comando de contexto para consultar o idioma individual; o motor reutiliza o catálogo no embed e nas mensagens de erro. O serviço de tradução já existente, detecção de idioma de origem, cobrança/devolução de créditos e destino em português foram mantidos sem alteração.
- Pendências: nome do menu de contexto `Traduzir para português` continua estático por ser metadado do comando; revisar compatibilidade com o registro de comandos e cobertura de exceções não previstas. O recurso externo de tradução não foi alterado nem criado.
- Validação: revisão estática dos imports, nomes de chaves e placeholders. Não foi possível executar `node --check`, testes automatizados, runtime no Discord ou deploy Render nesta execução.
- Commits: `ceae517`, `c2524d9` e `500c18b`.


## Continuidade de pay — 21/12/2026
- Consultados o acompanhamento, commands/pay.js, o catálogo pay e a infraestrutura de idioma na main.
- Localizados os textos fixos da proposta e da recusa; corrigida a expressão de interpolação de variáveis no catálogo. Traduções manuais desses três textos nos 25 idiomas; botões e mensagem de sucesso ampliados nos demais idiomas.
- Preservados IDs, regras de confirmação, prazos e transação. Ainda NÃO concluído: diversas mensagens de validação, erros, saldo, confirmação, expiração e resultado continuam em inglês por fallback nos idiomas sem tradução dedicada. Auditar também metadados do Slash e idioma da expiração após reinício.
- Validação estática por revisão de referências; sintaxe automatizada, runtime Discord e deploy Render não executados nesta etapa.
- Commits: a8c0d2e, 3b4332b, 9bb9da7.

- Correção adicional: inicialização do catálogo en-US antes de Object.assign (commit 310a543). Catálogo executado isoladamente no ambiente de validação: 25 idiomas carregados e interpolação de botão de-DE verificada. Sintaxe de commands/pay.js e locales/pay.js compilada com Function; não equivale a teste do bot. Pay continua pendente de tradução integral.


## Auditoria de Pay — 22/12/2026
- Reconsultados o progresso, `commands/pay.js` e `systems/idioma/locales/pay.js` antes da edição.
- Confirmada integração do idioma salvo na proposta e reutilização nas interações; mensagens de proposta e recusa, botões e mensagens públicas já têm traduções dedicadas em parte dos idiomas.
- O catálogo contém 25 idiomas e 38 chaves, mas a auditoria comparativa encontrou várias chaves ainda iguais ao inglês em 23 idiomas (incluindo erros de validação, saldo insuficiente, falhas de processamento e respostas privadas). Portanto, Pay NÃO está completo. O catálogo não deve ser marcado como 25/25 traduzido apenas por conter as chaves herdadas.
- Corrigida a inicialização defensiva do override en-US para a mensagem de recusa (commit 50446bf).
- Validação executada: compilação sintática de `commands/pay.js` e `systems/idioma/locales/pay.js` via `new Function`; catálogo carregado com 25 idiomas e 38 chaves. Comparação com en-US identificou as chaves ainda herdadas. Não executados testes de runtime, banco MongoDB, Discord ou deploy Render.
- Próximo passo: traduzir manualmente as chaves restantes para cada idioma, depois localizar metadados do Slash Command e verificar o caminho de expiração após reinício.


## Pay — continuidade (23/12/2026)
- Reconsultados o acompanhamento, commands/pay.js e o catálogo na main.
- Adicionadas traduções manuais alemãs e italianas para as respostas restantes de validação, saldo, propostas, confirmações, falhas e processamento. Reutilizado o catálogo existente; lógica de pagamento não alterada.
- Commits: eb865feb51e3bf65d9d9819446a023dc3088d572 e bef7d1e007cc68f3272c6af0b4f3d67882552531.
- Sintaxe do catálogo validada por compilação JavaScript antes de cada commit. Não houve teste de runtime, Discord, MongoDB ou confirmação de deploy Render.
- Pay continua parcial: outros idiomas ainda herdam mensagens em inglês; revisar também metadados Slash e expiração após reinício. Demais comandos e fluxos continuam sujeitos à auditoria geral. Automação não concluída.

## Pay — ampliação das traduções manuais (23 de dezembro de 2026)
- Reconsultados o acompanhamento, `commands/pay.js` e `systems/idioma/locales/pay.js` na branch `main` antes das alterações.
- Ampliadas as traduções manuais de respostas, validações, estados de proposta, confirmação, expiração, falhas, conclusão, saldo/rank e botões. Foram concluídas as chaves restantes para espanhol, francês, japonês, coreano, chinês simplificado/tradicional, russo, árabe, hindi, bengali, neerlandês, polonês, turco, ucraniano, vietnamita, tailandês, indonésio, malaio, sueco, dinamarquês e finlandês; também foram corrigidos títulos de proposta que ainda herdavam o inglês.
- Auditoria do catálogo: 25 códigos carregados, 38 chaves por idioma; nenhum dos 24 idiomas não-base ficou com texto idêntico ao inglês-base. As 38 chaves referenciadas por `commands/pay.js` existem no catálogo e não foram encontrados placeholders divergentes.
- Sintaxe de `commands/pay.js` compilada e catálogo executado isoladamente com sucesso. Isto não substitui teste de runtime com Discord/MongoDB.
- Ainda pendente no Pay: descrições/metadados do Slash Command e opções continuam em português; conferir se todos os fluxos de expiração/recuperação são exercitados em runtime. Por isso, Pay permanece parcialmente concluído (`[~]`), não marcado como totalmente validado.
- Commits desta etapa: `3d7ecdc85ddfcd5b27a997c43f227911ede70270`, `1203e75ccc38c05f577b019e4dc6dfe80e64b378`, `344c113b160ce1f44a8039ce1a0128e9c7041814`, `1a3d30449ec61c0a1d899e9a44425917c1a86e65`, `9616e33f1aa98a6c244ee2075ccaac5ec4412693`, `c5c4713b111d7a42e4c9ef551e11c763e9b9802a`.
- A auditoria geral dos demais comandos e handlers continua pendente. Não houve teste de runtime no Discord, teste de banco de dados ou confirmação de deploy Render.


## Pay — metadados Slash localizados (24/12/2026)
- Reconsultados o acompanhamento, `commands/pay.js`, `systems/idioma/locales/pay.js` e a infraestrutura de idioma antes da edição.
- Adicionadas localizações nativas do Discord para as descrições do comando `/kizunas`, subcomando `/pagar` e quatro opções (`usuario`, `valor`, `aceitacao`, `tempo`). Textos manuais redigidos para os idiomas disponíveis na enumeração de locales do Discord; os códigos bn-IN e ms-MY não possuem locale correspondente aceito pela API do Discord e permanecem disponíveis nas respostas do bot pelo catálogo normal.
- Preservados nomes, tipos, obrigatoriedade, ordem das opções, aliases, IDs de componentes e lógica financeira. Nenhuma regra de transferência ou expiração foi modificada.
- Validação executada: `commands/pay.js` compilado com `new Function`; revisão das seis posições de descrição e mapeamento de locales. Não foi executado o registro real dos comandos na API do Discord, teste MongoDB/runtime nem deploy Render.
- Pay permanece parcialmente concluído até validação de runtime dos fluxos de expiração/recuperação e revisão do registro de comandos. Próxima etapa geral: continuar auditoria de comandos pendentes, começando por comandos listados no inventário do repositório.
- Commit: `708b01d304585fca7d87055c8410d0dbb4df5a0a`.


## AFK — metadados Slash (25/12/2026)
- Reconsultados o acompanhamento e os arquivos atuais do comando AFK, catálogo e infraestrutura de idioma na branch main.
- O fluxo AFK já utilizava catálogo manual nos 25 idiomas para respostas, avisos automáticos, retorno e motivo; a auditoria desta execução identificou descrições do Slash ainda apenas em português.
- Adicionadas descrições localizadas para o comando raiz, subcomando `afk` e opção `motivo`, com locales suportados pelo Discord. Códigos bn-IN e ms-MY permanecem no catálogo de respostas, mas não são enviados como locales de metadados porque não têm correspondência aceita pela API do Discord.
- Mantidos nomes, aliases, limite de motivo, persistência, hooks e comportamento de desativação. Nenhuma lógica de ausência foi alterada.
- Validação: compilação sintática de `commands/afk.js` com `new Function`; inspeção dos três pontos de descrição e do mapa de locales. Não executados testes de runtime/Discord, nem deploy Render.
- Commit: `be57512760e60e582baa0ecfb34174e2afcf06b1`. AFK permanece parcialmente validado até publicação/sincronização dos metadados no Discord; auditoria geral de comandos pendente.


## Advertências — metadados Slash (26/12/2026)
- Reconsultados o inventário da branch, o progresso, os dois comandos e o catálogo warnings antes da edição. Próximo conjunto escolhido: `advertencias` e `advertir-membro`.
- O catálogo `systems/idioma/locales/warnings.js` já contém 24 mensagens manuais em todos os 25 idiomas; não foi duplicado nem reescrito.
- Adicionadas descrições nativas do Discord localizadas para `/advertencias` e sua opção `usuario`; também para `/advertir membro` e as opções `usuario` e `motivo`. Usados 23 locales aceitos pelo Discord; bn-IN e ms-MY continuam cobertos nas respostas do bot, mas não têm locale correspondente aceito para metadados.
- Preservados nomes, aliases, permissões, limites, botões, IDs, tempos e fluxo de confirmação. Nenhuma lógica de moderação alterada.
- Validação: compilação sintática de ambos os comandos e do catálogo; catálogo carregado com 25 idiomas, 24 chaves e nenhuma chave ausente. Não executados testes de runtime/Discord nem deploy Render.
- Commits: `1f5157409bf967eade3d216ece4b6e095940eebf` e `6ffadc52c2d079e37d7d59bd9814633b7bdb628c`. Auditoria geral permanece pendente; verificar também handlers de botões da advertência e sincronização real dos metadados Slash.


## Auditoria de handlers de advertência — 2026-12-27
- Reconsultados PROGRESS.md, commands/advertencias.js, commands/advertir-membro.js, systems/idioma/locales/warnings.js, interaction.js e components/buttons/advertencia-membro.js antes das alterações.
- Corrigido o handler externo dos botões de advertência: confirmação expirada/usada, permissão de confirmação, hierarquia, processamento, registro discreto/público e falha de banco agora usam o idioma individual do usuário.
- Adicionadas 8 chaves de interação com traduções manuais nos 25 idiomas. Preservados custom IDs, tempo de 5 minutos, verificações de permissão/hierarquia, gravação e contagem dos registros.
- Commits: 106642dff1f49a381591652c0c399b99169a3c16 (catálogo) e 86cbcbe78f05988d814ae55025d222ae30f2468a (handler).
- Validação: compilação JavaScript de warnings.js e advertencia-membro.js; carregamento isolado confirmou 25 idiomas e 8/8 chaves em cada idioma. Não houve runtime Discord/MongoDB nem deploy Render.
- Ainda pendente: auditoria completa de todos os comandos/handlers, metadados Slash de advertencias/advertir e testes reais do fluxo. Não marcar advertências como integralmente concluído ainda.


## Moderação — botões de banimento e expulsão (28/12/2026)
- Reconsultados PROGRESS.md, inventário da branch, comandos banir/expulsar, handlers de botões e catálogo moderation.js antes da edição. Próximo conjunto escolhido: confirmações de banimento e expulsão.
- Adicionadas 8 mensagens comuns de interação (confirmação usada/expirada, responsável, indisponibilidade, hierarquia, processamento, falha e motivo padrão) com traduções manuais nos 25 idiomas em systems/idioma/locales/moderation.js.
- Integrados os handlers components/buttons/banir-membro.js e expulsar-membro.js ao idioma individual do usuário; preservados custom IDs, tokens, prazos, permissões, hierarquia, execução da ação e limpeza de estado.
- Validação sintática por compilação JavaScript de moderation.js e dos dois handlers. Catálogo carregado isoladamente: 25 locales e 15 chaves totais (7 base + 8 novas); amostra japonesa verificada.
- Ainda pendente: textos públicos de resultado (silencioso/normal), mensagens de validação nos comandos, labels de botões e metadados Slash; verificar ainda o comportamento do agendamento de desbanimento após reinicialização. Não foram executados testes de runtime Discord/MongoDB nem deploy Render.
- Commits: c77d29b074a738374a3ea40e387b9325bae8addc, 2e98551c8ad540fe70754b6af721cb8d2bf0f0b6, 87a122fbc4d68d2ca1c5b6f1f706e9b69af14b5c.


## Continuidade da moderação — banimento e expulsão (29/12/2026)
- Reconsultados o acompanhamento, os dois comandos, os dois handlers de botão e o catálogo atual antes da edição.
- Detectado e corrigido bug real em `components/buttons/banir-membro.js`: o handler declarava `tr`, mas chamava `t` em vários ramos, causando ReferenceError ao interagir. Todos esses usos passaram a consultar o helper existente.
- Criadas quatro mensagens finais manuais (`banSilentResult`, `banPublicResult`, `kickSilentResult`, `kickPublicResult`) nos 25 idiomas, reutilizando `moderation.js`; handlers de banimento e expulsão passaram a usar o idioma individual do usuário para os anúncios finais.
- Preservados custom IDs, janela de confirmação, verificações de permissão/hierarquia, ação de banir/expulsar e referências de resposta.
- Commits: `18ee2405ffdc305da88ad77478c50ed400c05d2d` (catálogo), `332eb3416944d1110b54104aedaadd756154c6fc` (handler ban), `9a0b3e349cf2c0ad0b7c004c7b066d95c4bcae89` (handler kick).
- Validação: sintaxe JS compilada para catálogo, comandos e handlers; catálogo executado isoladamente, 25 localidades e as quatro chaves presentes em todas. Não foram executados testes de runtime Discord/MongoDB nem deploy Render.
- Ainda pendente: textos fixos dos comandos de banir/expulsar (permissões, autoban, hierarquia, usuário ausente, duração, uso e conteúdo de confirmação), labels dos botões, metadados Slash, recuperação de banimentos temporários após reinício e fluxos de desbanimento; revisar a cobertura completa dos componentes e demais comandos.


## Histórico desta etapa — limpeza de mensagens
- Reconsultados o acompanhamento e os arquivos atuais de moderação antes da alteração. A árvore atual não contém comando de desbanimento separado; não foi criado um arquivo presumido.
- Adicionadas seis mensagens manuais de validação/permissão/limite/erro do comando `commands/clear.js` ao catálogo `locales/moderation.js`, cobrindo os 25 idiomas.
- Integrado o comando para usar essas chaves em vez de respostas fixas em português. Removida uma propriedade `userId` duplicada no objeto de chamada (sem mudança de valor/comportamento).
- Preservados os limites de 2–100 mensagens, janela de 14 dias, temporização de confirmação, aliases e permissões.
- Validação estática: compilação/sintaxe JavaScript dos dois arquivos e verificação de 25 localidades × 6 mensagens. Não houve teste de runtime/Discord/MongoDB nem confirmação de deploy Render.
- Commits: `d054a69b75a31cb6cabee127981f68c7024ee8b3` e `6b95d08a0a60e69e5a996d87b1f4705a568735f3`.
- Pendências do conjunto: descrição/opções Slash de `/limpar chat` ainda em português; fluxo completo de banir/expulsar ainda contém textos fixos e labels sem localização; auditoria dos demais comandos permanece aberta.


## Auditoria atual de banir/expulsar — 31/12/2026
- Reconsultados o progresso e os arquivos atuais na branch main: `commands/banir-membro.js`, `commands/expulsar-membro.js`, `commands/clear.js`, `systems/idioma/locales/moderation.js` e `systems/idioma/index.js`.
- Confirmado que os handlers externos dos botões receberam traduções, mas os comandos de entrada ainda contêm textos fixos em português: permissão, auto-alvo, dono do servidor, hierarquia, usuário ausente/banido, validação de duração, uso do prefixo, motivo padrão e corpo da confirmação. Os labels dos botões também são estáticos.
- Os metadados Slash de banir/expulsar permanecem apenas em português. `clear.js` também mantém descrição, subcomando e opção em português.
- Não foram feitas alterações nos comandos nesta etapa: o catálogo atual usa uma estrutura combinada de chaves e listas e precisa ser estendido com verificação de todos os 25 idiomas antes de integrar novas mensagens; não é seguro substituir textos por chaves presumidas.
- Próximo trabalho: acrescentar chaves explícitas para validações e confirmação de banir/expulsar, com tradução manual real nos 25 idiomas; depois integrar os comandos e localizar metadados Slash aceitos pelo Discord. Não marcar esses fluxos como concluídos.
- Nenhum teste de runtime/Discord/MongoDB ou deploy Render foi executado nesta etapa.
