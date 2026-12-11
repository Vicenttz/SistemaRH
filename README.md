# SistemaRH

Aplicação de Recursos Humanos em **Angular** (standalone, zoneless, sem SSR) com **TailwindCSS**.
UC: Tecnologia Frontend III — Prof. Vitor H. V. Reis.

## Estrutura

| Pasta | Finalidade |
| --- | --- |
| `src/app/components/` | Componentes das telas (login, cadastro, lista-funcionarios, formulario-funcionarios, enderecos, contatos) |
| `src/app/services/` | Serviços que se comunicam com a API (`auth`, `colaboradores`, `enderecos`, `contatos`) |
| `src/app/models/` | Modelos dos dados (`login-request`, `login-response`, `cadastro-request`, `colaborador`, `endereco`, `contato`) |
| `src/app/guards/` | `authGuard`: bloqueia telas internas para quem não fez login |
| `src/app/interceptors/` | `authInterceptor`: envia `Authorization: Bearer <token>` |
| `src/environments/` | Configurações por ambiente (URL da API) |

## Rotas

| Caminho | Componente | Acesso |
| --- | --- | --- |
| `/login` | Login | público |
| `/cadastro` | Cadastro (`POST /auth/register`) | público |
| `/lista-funcionarios` | ListaFuncionarios (tela "Colaboradores", `GET /usuarios`) | logado |
| `/formulario-funcionarios` | FormularioFuncionarios: cadastra (`POST /auth/register`); com `?colaborador=ID` edita (`GET` e `PUT /usuarios/:id`) | logado |
| `/enderecos` | Enderecos (aceita `?colaborador=id`) | logado |
| `/contatos?colaborador=ID` | Contatos do colaborador (`GET` e `POST /usuarios/:id/contatos`) | logado |

O caminho vazio e qualquer caminho inexistente redirecionam para `/login`. Os caminhos antigos `/funcionarios` e `/funcionarios/novo` redirecionam para as rotas atuais.

## Funcionalidades

- Login com a API (`POST /auth/login`); o token é guardado em memória, sessionStorage, localStorage e cookie.
- Menu que muda conforme o login, com destaque da opção ativa e botão **Sair**.
- Lista de colaboradores com estados de carregando, erro e lista vazia.
- Cadastro de conta com formulário reativo e confirmação de senha.
- **Contatos:** formulário de novo contato no topo e, abaixo, a lista dos contatos do colaborador escolhido; ao cadastrar, a lista é atualizada.
- **Endereços:** tabela (carregando, erro, vazio) lida de `GET /usuarios`, filtrável por colaborador.
- Ações por linha: **Editar** (abre o formulário), **Excluir** (`DELETE /usuarios/:id`), **Contatos** e **Endereços**.

## Como rodar

```bash
npm install
npm start        # http://localhost:4200
npm test
```

> Use apenas credenciais de teste e mantenha tokens fora de prints e commits.
