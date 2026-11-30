# Módulos de Clientes e Motos

## 1. Visão geral

O módulo de **Clientes** mantém os dados cadastrais dos proprietários e informa quantas motos estão vinculadas a cada um. O módulo de **Motos** mantém os veículos utilizados nos demais fluxos da oficina.

O relacionamento é **um-para-muitos**: um cliente pode possuir várias motos, enquanto cada moto deve possuir exatamente um cliente, identificado por `clienteId`.

## 2. Arquitetura

### Componentes compartilhados

| Arquivo | Responsabilidade |
| --- | --- |
| `app/_components/table-actions-menu.tsx` | Renderiza o menu visual compartilhado. A ação **Copiar ID** é obrigatória; **Editar** e **Deletar** aparecem somente quando os respectivos callbacks são fornecidos. Não contém regras de Clientes ou Motos. |
| `app/_components/ui/data-table.tsx` | Renderiza tabelas genéricas com TanStack Table a partir dos dados e das definições de colunas. |

### Módulo de Clientes

| Arquivo | Responsabilidade |
| --- | --- |
| `clientes/page.tsx` | Busca os clientes no servidor e monta o cabeçalho, o botão de cadastro e a tabela. |
| `clientes/_components/table-columns.tsx` | Define as colunas de nome, telefone, CPF, cidade, quantidade de motos e ações. Também formata telefone e CPF. |
| `clientes/_components/client-table-actions.tsx` | Coordena as ações de uma linha: copia o ID, controla os diálogos de edição e exclusão e prepara os valores do cliente para edição. |
| `clientes/_components/create-client-button.tsx` | Controla o diálogo de cadastro de cliente. |
| `clientes/_components/upsert-dialog-content.tsx` | Implementa o formulário compartilhado por cadastro e edição. Executa `upsertClient`, apresenta mensagens e fecha o diálogo após sucesso. |
| `clientes/_components/delete-dialog-content.tsx` | Exibe a confirmação e executa `deleteClient`. |

### Módulo de Motos

| Arquivo | Responsabilidade |
| --- | --- |
| `motos/page.tsx` | Busca, em paralelo, as motos e as opções de clientes; monta o cabeçalho, o cadastro e a tabela. |
| `motos/_components/motos-table.tsx` | Mantém no lado cliente a montagem das colunas que dependem das opções de proprietários. |
| `motos/_components/table-columns.tsx` | Define as colunas de modelo, placa, proprietário, cor, ano e ações. |
| `motos/_components/moto-table-actions.tsx` | Coordena a cópia do ID e o diálogo de edição. Converte `ano` e `cilindrada` do DTO para strings antes de preencher o formulário. |
| `motos/_components/create-moto-button.tsx` | Controla o diálogo de cadastro de moto. |
| `motos/_components/upsert-moto-dialog-content.tsx` | Implementa o formulário compartilhado por cadastro e edição, incluindo a seleção do proprietário. Executa `upsertMoto` e fecha o diálogo após sucesso. |

### Server Actions e schemas

As Server Actions ficam em `app/_actions/client/`, apesar de também existirem ações de Moto nesse diretório.

| Ação | Schema | Comportamento |
| --- | --- | --- |
| `upsertClient` | `upsertClientSchema` | Usa `Prisma.cliente.upsert` para cadastrar ou atualizar e revalida `/clientes` e `/`. |
| `deleteClient` | `deleteClientSchema` | Valida o UUID, impede a exclusão quando há motos vinculadas, exclui o cliente e revalida `/clientes`. |
| `upsertMoto` | `upsertMotoSchema` | Usa `Prisma.moto.upsert` para cadastrar ou atualizar e revalida `/motos`. |

Os schemas Zod validam os dados antes das operações no banco. Em Clientes, nome, telefone, endereço, número e cidade possuem validações específicas; CPF, complemento e observação são opcionais. Em Motos, `clienteId` deve ser UUID, modelo, placa, chassi e cor são obrigatórios, enquanto ano e cilindrada aceitam campo vazio e são transformados em `number | null`.

### Data Access

As funções de leitura são marcadas com `server-only` e acessam o Prisma diretamente:

- `getClientes`: retorna `ClientDto` com os dados cadastrais e `quantidadeMotos`, calculada com `_count.motos`.
- `getMotos`: retorna `MotoDto` com os dados necessários para listagem e edição, incluindo o nome do proprietário.
- `getClientesOptions`: retorna apenas `id` e `nome`, ordenados por nome, para o seletor de proprietário das motos.

## 3. Fluxos implementados

### Listagem

As páginas são Server Components e carregam os dados pelas funções de Data Access. Os DTOs são enviados para componentes cliente, que utilizam o `DataTable` e as definições de `table-columns.tsx`.

### Cadastro

1. O botão de criação abre um `Dialog`.
2. O formulário utiliza React Hook Form e o schema Zod correspondente.
3. A Server Action recebe os dados validados e executa um `upsert` sem ID existente, criando o registro.
4. Após sucesso, a rota é revalidada, uma mensagem é exibida e o diálogo é fechado.

### Edição

1. `ClientTableActions` ou `MotoTableActions` recebe o DTO da linha.
2. A opção **Editar** do `TableActionsMenu` abre o diálogo.
3. O mesmo formulário do cadastro recebe `defaultValues`, incluindo o `id`.
4. A Server Action executa o ramo de atualização do `upsert`.

Os formulários sincronizam seus valores quando os dados recebidos mudam. No formulário de Moto, `ano` e `cilindrada` permanecem como strings na interface e são convertidos pelo schema no servidor.

### Exclusão

- **Clientes:** implementada com diálogo de confirmação. A Server Action conta as motos vinculadas e rejeita a exclusão quando a quantidade é maior que zero.
- **Motos:** não existe opção de exclusão, diálogo ou Server Action implementada atualmente.

## 4. Autenticação e validação

- O layout de `(dashboard)` usa `getServerSession` e redireciona usuários sem sessão para `/login`, protegendo as páginas de Clientes e Motos.
- `actionClient` padroniza a execução das ações e converte erros do servidor em mensagens para a interface.
- `authenticatedActionClient` estende `actionClient`, consulta a sessão novamente no servidor e rejeita a ação sem usuário autenticado.
- Atualmente, `upsertMoto` usa `authenticatedActionClient`. `upsertClient` e `deleteClient` usam apenas `actionClient`; portanto, não possuem a mesma verificação de sessão dentro da própria Server Action.
- React Hook Form controla valores, erros e submissão. `zodResolver` integra os schemas Zod aos formulários.
- O formulário de Moto usa `raw: true` para manter os valores HTML como strings no cliente; a Server Action valida novamente o schema e transforma ano e cilindrada antes de chamar o Prisma.
- O Prisma executa os `findMany`, `count`, `upsert` e `delete` no PostgreSQL.

## 5. Regras de negócio atuais

- Todo Cliente e toda Moto possuem ID UUID gerado pelo banco.
- Uma Moto deve estar vinculada a um Cliente por `clienteId`.
- Um Cliente pode possuir várias Motos.
- Placa e chassi são únicos no modelo `Moto`; a unicidade é garantida pelo banco.
- Ano e cilindrada são inteiros opcionais no banco.
- Um Cliente com motos vinculadas não pode ser excluído. A regra é verificada pela Server Action e reforçada pela relação com `onDelete: Restrict`.
- A relação entre Moto e Ordem de Serviço também usa `onDelete: Restrict`; o schema impede remover uma moto que possua ordens vinculadas, embora a exclusão de motos ainda não esteja implementada na aplicação.
