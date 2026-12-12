# Fabroku CLI

CLI do [Fabroku](https://fabroku.fabricadesoftware.ifc.edu.br/): confere os arquivos de deploy, publica o app, roda migrations e abre o banco pelo terminal.

Documentação completa, com vídeos de cada comando: <https://docs.fabroku.fabricadesoftware.ifc.edu.br/cli/>

## Instalação

```bash
npm i -g fabroku
fabroku login
```

Precisa do Node.js 20.9 ou mais novo. O `login` abre o navegador para entrar com o GitHub.

## Uso

Dentro da pasta do repositório, a CLI descobre o app pelo `git remote`. Fora dela, use `--app <nome>`.

```bash
fabroku verify --fix        # confere e cria Procfile, requirements.txt e .python-version
fabroku deploy              # publica o último commit da branch e acompanha até o fim
fabroku run migrate         # manage.py migrate dentro do app
fabroku db connect          # psql no banco vinculado ao app (sessão auditada)
```

| Comando | O que faz |
|---|---|
| `login`, `logout`, `whoami` | Entra com o GitHub, sai, mostra quem está logado |
| `verify [--fix] [--type backend\|frontend]` | Confere os arquivos de deploy e, com `--fix`, cria ou corrige os que faltam |
| `deploy [--app] [--skip-verify] [--no-wait]` | Dispara o deploy e mostra o progresso |
| `apps [--project <id>]` | Lista os seus apps |
| `run migrate \| createsuperuser \| loaddata \| dumpdata` | Rotinas Django dentro do app |
| `db connect [--service <nome>]` | Sessão SQL num PostgreSQL ou PostGIS do app |
| `webhook [--setup] [--test]` | Diagnostica e configura o deploy automático a cada push |
| `config` | Tema e interface da CLI |
| `mcp` | Servidor MCP local para uma IA operar o Fabroku |

Arquivos que o `verify` confere:

- **Backend** (Django, Flask): `Procfile`, `requirements.txt` e `.python-version` (só o número, ex.: `3.13`).
- **Frontend** (Vue, React): `.buildpacks`, `.static` e `static.json`.

## MCP

`fabroku mcp` sobe um servidor [Model Context Protocol](https://modelcontextprotocol.io/) via `stdio`, com o login e as permissões da CLI. Depois do `fabroku login`, configure o cliente:

```json
{
  "mcpServers": {
    "fabroku": { "command": "fabroku", "args": ["mcp"] }
  }
}
```

A IA consegue listar projetos, apps e serviços, ver status e logs, rodar migrations e pedir redeploy. Valores de variáveis de ambiente e outros segredos não saem pelo MCP.

O redeploy usa o que está no GitHub, então a IA precisa fazer commit e `git push` antes de chamar `fabroku_redeploy` com `confirmed_committed_and_pushed=true`. Código só local não chega ao servidor.

## Configuração

A CLI salva as credenciais em `~/.fabroku/config.json`:

```json
{
  "api_url": "https://fabroku-api.fabricadesoftware.ifc.edu.br",
  "token": "...",
  "user": "seu-usuario"
}
```

### Tema e interface (`fabroku config`)

No terminal, `apps` e `deploy` mostram tabela, etapas com spinner e barra de
progresso, feitas com [Ink](https://github.com/vadimdemedes/ink) e
componentes do [termcn](https://termcn.dev).

```bash
fabroku config                        # tela interativa com prévia do tema
fabroku config set tema tokyo-night   # 41 temas: fabroku config temas
fabroku config set interface simples  # sempre texto simples
fabroku config set animacoes false
fabroku config set unicode nao        # só ASCII
fabroku config reset
```

As opções ficam em `~/.fabroku/config.json`, na chave `ui`. Sem terminal (pipe,
CI, IA rodando a CLI, `fabroku mcp`) a saída é sempre texto simples. Para uma
execução só em texto: `FABROKU_UI=simples fabroku deploy`.

## Desenvolvimento

```bash
cd Fabroku_CLI
npm install
npm run build   # compila tui/ (TSX) para lib/tui/
npm link        # deixa o comando fabroku apontando para esta pasta
npm test        # build do tui/ + testes
```

- `tui/` é o código da interface rica. `components/`, `hooks/`, `lib/` e `providers/`
  vieram do termcn e agora são nossos; para trazer outro componente:
  `npm run termcn:add -- ink/<nome>`.
- `node scripts/tui-demo.mjs apps|deploy|deploy-erro [tema]` mostra as telas com dados de exemplo.
- `npm run typecheck` confere os tipos do `tui/`.
