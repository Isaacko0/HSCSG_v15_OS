# deer-flow — Backup & Análisis de Repositorio Fuente

## Información General

| Campo | Valor |
|-------|-------|
| **Repositorio** | https://github.com/bytedance/deer-flow |
| **Owner** | bytedance |
| **Estrellas** | 83.8k |
| **Forks** | 11.7k |
| **Licencia** | MIT |
| **Versión actual** | 2.0 (ground-up rewrite, no comparte código con v1.x) |
| **Commits** | 4,088 (main) |
| **Contribuidores clave** | Daniel Walnut (hetaoBackend), Henry Li (magiccube) |

## Stack Tecnológico

| Componente | Tecnología |
|------------|------------|
| **Backend** | Python 3.12+, FastAPI, LangGraph, LangChain, uv (package manager) |
| **Frontend** | Node.js 22+, TypeScript, React, Vite |
| **Database** | SQLite (default) / PostgreSQL (production) |
| **Sandbox** | AIO (Docker containers), LocalSandboxProvider, E2B, BoxLite, Tenki, OpenSandbox |
| **MCP** | stdio + HTTP/SSE transport, OAuth token flows, durable background tasks |
| **Memory** | DeerMem (default, Markdown + SQLite FTS5), mem0, honcho, openviking backends |
| **Deployment** | Docker Compose v2.24+, Helm (Kubernetes), Makefile |
| **CI/CD** | GitHub Actions, ruff, pytest, parametrized skill frontmatter validation |

## Estructura del Repositorio

```
deer-flow/
├── README.md / README_zh.md / README_ja.md / README_fr.md / README_ru.md / README_pt.md
├── CHANGELOG.md / CHANGELOG_zh.md
├── CLAUDE.md / AGENTS.md / CONTRIBUTING.md / SECURITY.md / CODE_OF_CONDUCT.md
├── LICENSE (MIT)
├── Install.md / RELEASING.md
├── Makefile
├── config.example.yaml / extensions_config.example.json
├── .env.example
├── .dockerignore / .gitignore / .gitattributes
├── .pre-commit-config.yaml
├── deer-flow.code-workspace
├── backend/
│   ├── pyproject.toml / uv.lock
│   ├── Dockerfile / docker-compose.yaml / docker-compose-dev.yaml
│   ├── scripts/ (serve.sh, migrate_memory_markdown.py, export_claude_code_oauth.py, etc.)
│   ├── tests/ (unit, integration, benchmark, skill evaluation)
│   ├── docs/ (CONFIGURATION.md, MCP_SERVER.md, API.md, CAPABILITY_CENTER.md, etc.)
│   ├── packages/harness/deerflow/ (core agent runtime)
│   │   ├── agents/ (lead_agent, subagents, memory, tools, skills)
│   │   ├── agents/memory/backends/ (deermem, mem0, honcho, openviking)
│   │   ├── agents/tools/ (web_search, web_fetch, file ops, bash, browser, etc.)
│   │   ├── agents/skills/ (skill loader, validator, skill_scan, reviewer)
│   │   ├── agents/subagents/ (SubagentRuntime, batch_task, delegation)
│   │   ├── sandbox/ (AIO, Local, E2B, provisioner)
│   │   └── extensions/ (plugin API, capability center)
│   └── .deer-flow/ (runtime data: db, users, threads, memory, secrets)
├── frontend/
│   ├── package.json / tsconfig.json / vite.config.ts
│   ├── src/ (React app: chat, workspace, capability center, settings)
│   └── Dockerfile
├── docker/ (nginx, lark-cli-init, lark-cli-broker)
├── deploy/helm/deer-flow/ (Kubernetes Helm chart)
├── skills/
│   ├── public/ (30+ built-in skills: deep-research, data-analysis, report-generation, slide-creation, web-page, image-generation, video-generation, podcast-generation, music-generation, code-documentation, academic-paper-review, newsletter-generation, github-deep-research, chart-vercel-deploy, vercel-deploy, ppt-generation, frontend-design, web-design-guidelines, consulting-analysis, systematic-literature-review, find-skills, skill-creator, skill-reviewer, surprise-me, claude-to-deerflow, bootstrap)
│   └── .agent/ (4 internal SOP skills: blocking-io-guard, deerflow-maintainer-orchestrator, engineer-system-change, smoke-test)
├── .agent/skills/ (same as skills/.agent/)
├── examples/ (deerflow-extension-bookmarks, deerflow-extension-agent-teams, deerflow-extension-example)
├── plans/ (implementation plans for major features)
├── contracts/ (JSON schemas: run_event_stream_contract.json, skill_review/, etc.)
├── docs/ (task-continuity.md, capability-center.md, full-stack-plugins.md, OPENVIKING.md, agents/maintainer-sop.md)
└── tests/skills/ (skill evaluation fixtures)
```

## Arquitectura Core: Super Agent Harness

### Capas Principales

1. **Gateway API** (FastAPI + LangGraph)
   - `/api/v1/threads/{id}/runs` — ejecución de agentes
   - `/api/v1/admin/*` — gestión de usuarios, modelos, skills, MCP
   - `/api/features` — feature flags (browser, MCP tasks, etc.)
   - WebSocket SSE para streaming

2. **Lead Agent** (LangGraph graph)
   - Modelo configurable (OpenAI, Anthropic, DeepSeek, Qwen, GLM, Ollama, vLLM, OpenRouter, Codex CLI, Claude Code OAuth)
   - `recursion_limit` (default 100), `max_recursion_limit` (1000)
   - Tool groups: core, browser, MCP, custom
   - Sub-agent delegation (`task` tool con `context_mode: isolated|snapshot`)
   - Session goals (`/goal`), manual compaction (`/compact`)

3. **Sub-Agent Runtime** (`SubagentRuntime`)
   - `max_running`, per-run total, bound `task` tool
   - Durable `batch_task` workers (SQL persistence, restart recovery)
   - `batch_repository` para production multi-worker
   - Provenance layer: deterministic tool receipts (context budget aware)

4. **Sandbox Layer** (pluggable providers)
   - **AIO** (Docker containers, warm pool, quarantine/recovery)
   - **LocalSandboxProvider** (per-thread dirs, host bash disabled by default)
   - **E2B** (remote VMs, Redis ownership hash, burst/wait/reject policies)
   - **Provisioner** (Kubernetes pods, init containers for lark-cli runtime)
   - Filesystem: `/mnt/user-data/{uploads,workspace,outputs}` + `/mnt/skills/{public,custom,integrations}`
   - Network policy: `isolated` | `allowlist` (human input card for approval)

5. **Memory System** (DeerMem default)
   - `memory.json` (user/history summaries) + `agents/{name}/facts/*.md` (Markdown facts)
   - Scope-aware: user-global vs agent-scoped, durable vs thread-local
   - Classification labels: scope, durability, authority (extraction-only metadata)
   - FTS5/BM25 retrieval + optional `retrieval_relevance_enabled` (IDF-weighted)
   - Hybrid eviction policy (confidence 65% + confirmation freshness 25% + access heat 10%)
   - Debounced writes (30s quiet period, 300s max wait)

6. **Skill System**
   - `SKILL.md` frontmatter: `name`, `description` (required), `allowed-tools`, `required-secrets`, `compatibility`, `argument-hint`
   - Progressive loading (only when task needs them)
   - Slash activation: `/skill-name` loads as hidden current-turn context
   - `allowed-tools` policy: filters model-visible schemas + execution (after explicit activation)
   - **SkillScan**: deterministic safety scanner (Phase 1: CRITICAL findings — private keys, shell exec, remote downloads; Phase 2: LLM contextual review)
   - Skill review CLI: `review_skill_package` tool, `skill-reviewer` public skill
   - Public skills mounted at `/mnt/skills/public` in sandbox

7. **MCP / Capability Center**
   - `extensions_config.json` (atomic writes, content digest, generation marker)
   - stdio + HTTP/SSE transports, OAuth (`client_credentials`, `refresh_token`)
   - Durable background tasks: `submit`/`status`/`cancel` adapted from MCP tools
   - Tool name prefixing: `<server_name>_` (configurable)
   - Personal vs deployment connections, admin management UI
   - Skill-reviewer uses `review_skill_package` tool (read-only, no activation)

8. **IM Channels** (Telegram, Slack, Feishu/Lark, WeChat, WeCom, QQ, DingTalk, Buzz)
   - Long-polling / WebSocket / Socket Mode / Nostr relay
   - Inbound queue + concurrency limits, graceful shutdown
   - Per-channel session settings (assistant_id, thinking, subagent_enabled)
   - Scheduled-task notifications via Feishu/WeCom

9. **Extension System** (Full-stack plugins)
   - Python backend services + browser frontend modules
   - `ExtensionRuntimeDeps.run_evidence_reader` (read-only audit interface)
   - Host model invoker (bounded admission, schema validation)
   - Authenticated endpoints only (`deerflow_extension_api.auth`)
   - Deterministic load order, `required: true` aborts startup

## Skills Públicas Destacadas (30+)

| Skill | Descripción | Herramientas clave |
|-------|-------------|-------------------|
| `deep-research` | Investigación profunda multi-paso, sub-agentes | web_search, web_fetch, task delegation |
| `data-analysis` | Análisis de datos, CSV/TSV/JSON, benchmarking | python, bash, file ops |
| `report-generation` | Reportes profesionales, templates | write_file, read_file |
| `slide-creation` | Presentaciones (Marp/Reveal.js) | write_file, image-generation |
| `web-page` | Páginas web estáticas | write_file, browser_navigate |
| `image-generation` | Gemini, MiniMax, OpenAI-compatible | image_generation tool |
| `video-generation` | Gemini Veo, aspect-ratio support | video_generation tool |
| `podcast-generation` | Volcengine TTS, MiniMax | podcast_generation tool |
| `music-generation` | MiniMax music skill | music_generation tool |
| `code-documentation` | README, API docs, Mermaid diagrams | read_file, write_file, web_fetch |
| `academic-paper-review` | Peer-review NeurIPS/ICML/ACL, 3-phase | web_fetch, task delegation |
| `newsletter-generation` | Daily/weekly/deep-dive, tone adaptation | web_search, task delegation |
| `github-deep-research` | GitHub API client (stdlib HTTP) | web_fetch, github API |
| `chart-visualization` | Mermaid/Graphviz/PlantUML charts | write_file |
| `vercel-deploy` | Deploy a Vercel | bash, vercel CLI |
| `ppt-generation` | PowerPoint generation | python-pptx, write_file |
| `frontend-design` | UI/UX design specs | write_file, image-generation |
| `web-design-guidelines` | Design system guidelines | read_file, write_file |
| `consulting-analysis` | Consulting frameworks | web_search, task |
| `systematic-literature-review` | SLR APA/BibTeX/IEEE, subagent metadata extraction | web_search, task, academic-paper-review routing |
| `find-skills` | Discover agent skills | describe_skill |
| `skill-creator` | Create skills from natural language | write_file, read_file, skill_scan |
| `skill-reviewer` | Read-only skill quality gate | review_skill_package |
| `surprise-me` | Creative random tasks | various |
| `claude-to-deerflow` | Migration helper | read_file, write_file |
| `bootstrap` | Personalized onboarding, SOUL.md template | various |

## Skills Internas (.agent/skills) — SOPs para Contribuidores

| Skill | Propósito |
|-------|-----------|
| `blocking-io-guard` | SOP para detectar blocking I/O en código (FILE_IO, HTTP, SUBPROCESS, SLEEP) — changed-lines scanner + union selection over diff |
| `deerflow-maintainer-orchestrator` | Review workflow: confidence×severity gate, batch clustering, competing PR comparison, green-CI discipline, fork head resolution |
| `engineer-system-change` | First-principles system change workflow + verification/verdict mapping |
| `smoke-test` | Guards `make clean` (deletes runtime data: db, users, threads, uploads, memory, secrets) |

## Configuración Clave (`config.yaml` / `config.example.yaml`)

```yaml
# Modelos
models:
  - name: gpt-4o
    use: langchain_openai:ChatOpenAI
    api_key: $OPENAI_API_KEY
  - name: claude-sonnet-4.6
    use: deerflow.models.claude_provider:ClaudeChatModel
    max_tokens: 4096
    supports_thinking: true
  - name: codex-cli
    use: deerflow.models.openai_codex_provider:CodexChatModel
  # CLI-backed: Codex CLI (~/.codex/auth.json), Claude Code OAuth

# Sandbox
sandbox:
  use: deerflow.community.aio_sandbox:AioSandboxProvider
  provisioner_url: http://localhost:8002  # para AIO remoto
  network:
    mode: allowlist  # isolated | allowlist
  thread_data_mounts: true  # auto-detect por defecto

# Memory
memory:
  backend_config:
    storage_class: markdown  # JSON legacy
    debounce_seconds: 30
    max_wait_seconds: 300
    fact_dedup_enabled: true
    fact_dedup_similarity_threshold: 0.7
    fact_eviction_policy: hybrid-v1  # confidence | hybrid-v1
    retrieval_relevance_enabled: false

# MCP / Extensions
extensions_config.json:  # atomic, content digest, generation marker
  mcpServers:
    burpsuite:
      command: node
      args: ["/path/to/mcp-bridge.js"]
      tool_name_prefix: true

# Sub-agents
subagents:
  max_total_per_run: 10
  max_concurrent: 3
  batch_repository: postgres  # para durable batch_task

# Token budget
token_budget:
  enabled: true
token_usage:
  enabled: true
```

## Flujo de Trabajo Típico

```
User Task
  → Config (models, sandbox, memory, MCP, channels)
  → Lead Agent (planning, tool calls, sub-agent delegation)
  → Sandbox (file ops, bash, browser control)
  → Memory (DeerMem extraction + injection)
  → Skills (progressive load, slash activation, allowed-tools policy)
  → MCP Servers (stdio/HTTP/SSE, durable background tasks)
  → IM Channels (inbound tasks, notifications)
  → Extensions (full-stack plugins, admin APIs)
  → Output (artifacts, reports, slides, web pages, images, video, audio)
```

## Testing & Quality

- **Backend tests**: `uv run pytest tests/` (unit, integration, benchmark)
- **Skill evaluation**: `run_eval.py` (trigger eval sets, grader expectations)
- **Skill CI validation**: parametrized test `_validate_skill_frontmatter` on all `skills/public/*/SKILL.md`
- **SkillScan**: deterministic analyzer (CRITICAL: private keys, shell exec, remote downloads piped to shell)
- **Context snapshot evaluation**: `backend/scripts/benchmark/context_snapshot/README.md`
- **DeerMem scope-isolation benchmark**: semantic safety across facts/summaries
- **Batch result reader tests**: `test_batch_result_reader.py`
- **Blocking I/O scanner**: `make detect-blocking-io` + findings JSON

## Deployment Sizing

| Target | Starting | Recommended |
|--------|----------|-------------|
| Local eval / `make dev` | 4 vCPU, 8 GB RAM, 20 GB SSD | 8 vCPU, 16 GB RAM |
| Docker dev / `make docker-start` | 4 vCPU, 8 GB RAM, 25 GB SSD | 8 vCPU, 16 GB RAM |
| Long-running server / `make up` | 8 vCPU, 16 GB RAM, 40 GB SSD | 16 vCPU, 32 GB RAM |

**Linux + Docker recomendado para producción**. macOS/Windows = dev/eval only.

## Seguridad

- **Gateway admin = code execution** (explicit warning en README)
- **PATs** (Personal Access Tokens): scope-narrowed, thread/run lifecycle only, DB backend required
- **MCP credentials**: solo via `config.context.secrets` (never in run metadata)
- **Sandbox trust boundary**: Lark credentials mounted read-only but readable by agent processes
- **SkillScan**: blocks embedded `sk-` API tokens, private keys, shell execution
- **CORS**: nginx same-origin by default, `GATEWAY_CORS_ORIGINS` para split-origin
- **Webhook/public endpoints**: OUT OF SCOPE for extensions (all endpoints require auth)