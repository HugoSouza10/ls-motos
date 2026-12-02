# Módulo de Ordens de Serviço

## Objetivo

O módulo concentra a consulta e, futuramente, a abertura e a manutenção das Ordens de Serviço (OS) da oficina.

Cada OS pertence diretamente a uma **Moto** por meio de `motoId`. O **Cliente** não é armazenado diretamente na OS: ele é obtido pela relação `OrdemServico -> Moto -> Cliente`.

## Estrutura atual

| Arquivo | Responsabilidade atual |
| --- | --- |
| `app/(dashboard)/ordens-servico/page.tsx` | Busca, em paralelo, as ordens, os clientes e as opções de motos. Monta o cabeçalho, o botão de abertura e a tabela. |
| `_components/os-table.tsx` | Recebe `OrdemServicoDto[]`, cria as colunas e entrega os dados ao componente genérico `DataTable`. |
| `_components/table-columns.tsx` | Define as colunas da tabela, formata o número e a data da OS e renderiza `OsTableActions`. |
| `_components/os-table-actions.tsx` | Exibe atualmente apenas a ação de copiar o UUID interno da OS. |
| `_components/create-os-button.tsx` | Controla a abertura do diálogo de nova OS. A integração com as opções de motos ainda está incompleta. |
| `_components/upsert-os-dialog-content.tsx` | Estrutura visual do diálogo. Ainda reutiliza schema, action e campos do cadastro de Moto; portanto, não abre uma OS atualmente. |
| `app/_data-access/ordem-servico/get-ordens-servico.ts` | Consulta as ordens e transforma o resultado do Prisma no DTO usado pela tabela. |
| `app/_data-access/ordem-servico/get-motos-options.ts` | Busca somente `id`, `modelo`, `placa` e `clienteId` das motos, ordenadas por modelo, para uso em seletores. |

## DTO e Data Access

`OrdemServicoDto` é o contrato entre a consulta e a interface da listagem. Ele usa `Pick<OrdemServico, ...>` para reaproveitar os tipos gerados pelo Prisma para os campos próprios da OS:

- `id`: UUID interno;
- `numero`: número sequencial amigável;
- `motoId`: referência da moto;
- `status`;
- `dataAbertura`.

O uso de `Pick` evita duplicar manualmente esses tipos e mantém o DTO alinhado ao modelo Prisma. Os campos derivados `cliente`, `moto` e `placa` são strings prontas para exibição e são adicionados ao DTO porque pertencem às entidades relacionadas.

`getOrdensServico()` executa `findMany()` incluindo `moto` e, dentro dela, `cliente`. Em seguida, achata o resultado para produzir:

- `cliente` a partir de `ordem.moto.cliente.nome`;
- `moto` a partir de `ordem.moto.modelo`;
- `placa` a partir de `ordem.moto.placa`.

`getMotosOptions()` possui uma finalidade diferente: fornecer somente os dados mínimos necessários para identificar, apresentar e relacionar motos em um formulário. O campo `clienteId` permite filtrar as motos pelo cliente selecionado sem carregar o cadastro completo da moto.

## Tabela de Ordens de Serviço

A configuração atual contém as seguintes colunas:

| Coluna | Origem e apresentação |
| --- | --- |
| Número da OS | Usa `numero` e exibe valores como `#0001`. |
| Cliente | Campo derivado do cliente proprietário da moto. |
| Moto | Modelo da moto relacionada. |
| Placa | Placa da moto relacionada. |
| Status | Exibe diretamente o valor atual do enum, sem alteração pela tabela. |
| Data de abertura | Formata `dataAbertura` com `toLocaleDateString("pt-BR")`. |
| Ações | Atualmente permite apenas copiar o UUID da OS. |

O número amigável fica no campo inteiro, único e autoincremental `numero`. Ele é separado de `id`, que continua sendo um UUID e permanece como identificador interno da aplicação.

## Fluxo de abertura de OS

A preparação existente prevê o seguinte fluxo:

1. carregar clientes e opções de motos na página;
2. selecionar um cliente;
3. filtrar, por `clienteId`, as motos pertencentes a esse cliente;
4. selecionar a moto;
5. informar os dados necessários para abrir a OS.

No estado atual, somente o carregamento de clientes e opções de motos está implementado. A filtragem e a seleção de moto ainda não foram conectadas ao diálogo. O formulário continua utilizando os campos e a action de cadastro de Moto, e não existe uma action/schema de abertura de OS no módulo.

## Relacionamentos

- **Cliente 1:N Moto:** um cliente pode possuir várias motos; cada moto possui um cliente.
- **Moto 1:N OrdemServico:** uma moto pode possuir várias ordens; cada OS pertence a uma moto.
- **OrdemServico 1:N ServicoOrdem:** uma OS pode registrar vários serviços.
- **OrdemServico 1:N PecaOrdem:** uma OS pode registrar várias peças utilizadas.

Os modelos de serviços e peças existem no Prisma, mas este módulo ainda não implementa seus fluxos de interface ou regras operacionais.

## Regras importantes

- A OS pertence diretamente a uma Moto.
- O Cliente da OS é obtido pela Moto, sem `clienteId` direto em `OrdemServico`.
- O UUID `id` deve continuar sendo usado nas operações internas.
- O campo `numero` é o identificador amigável apresentado ao usuário.
- O status é somente exibido pela tabela; não há mudança de status implementada nesse fluxo.
- A exclusão de OS não está definida como funcionalidade do módulo atual.

## Pendências atuais

- `page.tsx` passa `motos` para `CreateOsButton`, mas o componente não declara essa propriedade.
- `CreateOsButton` não repassa as motos exigidas por `UpsertOsDialogContent`.
- O diálogo recebe `motos`, porém ainda não as utiliza para filtrar e selecionar uma moto.
- O formulário e a submissão continuam vinculados a `UpsertMotoSchema` e `upsertMoto`, criando ou alterando motos em vez de ordens de serviço.
- Ainda faltam schema e Server Action próprios para abrir uma OS, incluindo ao menos a moto e o problema informado.
- Não há ordenação explícita em `getOrdensServico()`.
- O status é exibido com o valor bruto do enum, sem rótulo amigável.
- O arquivo de diálogo de exclusão existente ainda está relacionado à exclusão de Moto e não é utilizado por `OsTableActions`.
