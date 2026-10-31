# deer-flow — Integración HSCSG v15 OS (Triple Perspectiva)

## 1. Perspectiva Usuario: ¿Qué quiere lograr en su nodo?

El usuario (Isaac Ko / Isaacko0) opera **HSCSG_v15_OS** — un "sistema operativo comunitario postmonetario" local (React + Zustand + Tailwind, sin backend) que asimila repos externos como **módulos vivos** (pantalla navegable + estado persistido en localStorage).

**Objetivos concretos para deer-flow:**
- Tener un **módulo "Agente Super-Harness / Investigación Profunda / Automatización Compleja"** accesible desde el `Aside.tsx` (icono `Brain` o `Zap`)
- Poder **orquestar tareas de larga duración** (minutos a horas): investigación profunda, análisis de código, generación de reportes/slides/web/pages, pipelines de datos
- Usar **sub-agentes especializados** (research, coding, analysis, creative) con context isolation + structured handoff
- Aprovechar **memoria persistente cross-session** (DeerMem: user profile, preferences, accumulated knowledge)
- Ejecutar código en **sandboxes aislados** (AIO Docker, E2B, Local) con filesystem completo
- Controlar **navegador real** (Playwright via browser tool group) para sitios JS-heavy
- Conectar **MCP servers** (Burp Suite, anything-analyzer, custom) + **IM channels** (Telegram, Slack, Feishu, WeCom)
- Gestionar **modelos multi-proveedor** (OpenAI, Anthropic, DeepSeek, Qwen, GLM, Ollama, vLLM, Codex CLI, Claude Code OAuth) con thinking/reasoning support
- **Extender con skills** (30+ built-in + custom skill creator + skill reviewer quality gate)
- Operar **offline/local-first** (default) o **conectado** (API keys en `.env`, Docker/Helm para producción)
- **CaaS alignment**: acceso por contribución real (skills, precedents, memory) — no por suscripción

**Casos de uso del usuario:**
- "Investiga el estado del arte en X y genera reporte" → `deep-research` skill + sub-agents
- "Analiza este repo y documenta arquitectura" → `code-documentation` + `github-deep-research` + sandbox file ops
- "Crea presentación sobre Y" → `slide-creation` + `image-generation` + `chart-visualization`
- "Genera podcast técnico desde paper" → `academic-paper-review` → `podcast-generation` (Volcengine/MiniMax TTS)
- "Pentest esta app web" → browser automation + `pentest-tools` (via MCP) + `attack-chain` (via reverse-skill integration)
- "Revisa mis skills custom" → `skill-reviewer` (read-only quality gate)
- "Onboarding personalizado" → `bootstrap` skill → SOUL.md template
- "Tarea recurrente via Telegram" → IM channel + scheduled tasks + notifications

## 2. Perspectiva LLM: ¿Qué asimilar (lógica pura) y qué extirpar (infra ajena)?

### ASIMILAR — Lógica pura, portable a HSCSG (TypeScript/Zustand)

| Componente deer-flow | Módulo HSCSG destino | Qué extraer |
|---------------------|---------------------|-------------|
| `config.example.yaml` schema | `src/core/lib/deerflowConfig.ts` | Config types: models[], sandbox, memory, subagents, token_budget, extensions, channels |
| `skills/public/*/SKILL.md` frontmatter | `src/core/state/deerflowSkills.ts` | Skill registry: name, description, allowed-tools[], required-secrets[], compatibility, argument-hint |
| `skill-creator` skill logic | `src/core/lib/skillCreator.ts` | Natural language → SKILL.md generation (template + validation) |
| `skill-reviewer` / `review_skill_package` | `src/core/lib/skillReviewer.ts` | Read-only quality gate: frontmatter validation, SkillScan facts, review contract JSON |
| `SubagentRuntime` delegation logic | `src/core/lib/subagentOrchestrator.ts` | `task` tool: context_mode (isolated/snapshot), max_concurrent, batch_task, provenance receipts |
| `DeerMem` memory architecture | `src/core/lib/memorySystem.ts` | Markdown facts + user/history summaries, scope classification, FTS5 retrieval, hybrid eviction, debounced writes |
| `sandbox` provider abstraction | `src/core/lib/sandboxProvider.ts` | Provider interface: AIO/Local/E2B/Provisioner, filesystem mount map, network policy, warm pool |
| `browser` tool group (Playwright) | `src/core/lib/browserControl.ts` | Live session: navigate, snapshot([ref]), click, type, get_text, back, screenshot, close |
| `MCP` client + `extensions_config.json` | `src/core/lib/mcpClient.ts` | Server registry, stdio/HTTP/SSE, OAuth flows, tool prefixing, durable background tasks |
| `IM channels` config | `src/core/lib/imChannels.ts` | Channel registry: transport, session settings, inbound queue, notifications |
| `ExtensionRuntimeDeps.run_evidence_reader` | `src/core/lib/extensionAudit.ts` | Read-only audit interface: changed-run cursor, paged events, run status |
| `task_continuity` (goals, compaction, notes) | `src/core/lib/taskContinuity.ts` | `/goal`, `/compact`, notes (8 slots), history_read/search, goal evaluator |
| `SkillScan` deterministic analyzer | `src/core/lib/skillScan.ts` | Phase 1: CRITICAL findings (keys, shell exec, remote downloads); Phase 2: LLM review |
| `skill` discovery (deferred, ranked) | `src/core/lib/skillDiscovery.ts` | Unicode-normalized intent-term coverage, exact `select:`, required `+prefix` |
| `run_event_stream_contract.json` | `src/core/contracts/runEventStream.ts` | Event schema: token usage, checkpoint, tool calls, sub-agent results, artifacts |
| `contracts/skill_review/` | `src/core/contracts/skillReview.ts` | Versioned JSON contracts for skill review output |

### EXTIRPAR — Infra ajena, NO portar a HSCSG

| Componente | Por qué extirpar | Sustituto HSCSG |
|------------|------------------|-----------------|
| Python backend (`backend/packages/harness/deerflow/`) | Full FastAPI + LangGraph runtime | HSCSG es React/Zustand local-first; lógica pura en TS |
| `uv` / `pyproject.toml` / Python deps | Python ecosystem | HSCSG usa npm/TypeScript |
| Docker Compose / `Dockerfile` / `docker/` | Container orchestration | HSCSG corre en browser/electron; sandbox = external capability |
| Helm chart (`deploy/helm/deer-flow/`) | Kubernetes deployment | HSCSG no se despliega en K8s |
| `backend/.deer-flow/` runtime data | SQLite/Postgres + user/thread/db | HSCSG usa localStorage (Zustand persist) |
| Frontend React app (`frontend/src/`) | Chat UI, Workspace, Capability Center | HSCSG tiene su propia UI (Aside, screens, components) |
| `nginx` config | Reverse proxy, CORS | HSCSG no necesita proxy |
| `Makefile` / `scripts/` (serve.sh, migrate, etc.) | Dev/prod automation | HSCSG usa sus propios scripts |
| CLI-backed providers (Codex CLI, Claude Code OAuth) | External CLI auth files | HSCSG configura modelos via su propio settings |
| `langchain-openviking`, `mem0`, `honcho` backends | External memory services | HSCSG usa su propio memory system (localStorage) |
| `SkillScan` Python implementation | Semgrep/OpenGrep + LLM scanner | Portar **lógica de detección** a TS (regex/AST patterns) |
| `run_eval.py` / skill evaluation fixtures | Python evaluation harness | HSCSG puede tener su propio eval en TS si necesita |
| `blocking-io-guard` scanner | Python changed-lines scanner | Lógica portable a TS (git diff parsing + pattern matching) |
| `deerflow-maintainer-orchestrator` SOP | Maintainer workflow for deer-flow repo | HSCSG tiene su propia gobernanza |
| `engineer-system-change` SOP | System change workflow for deer-flow | HSCSG usa su propio workflow |
| `smoke-test` skill | Guards `make clean` for deer-flow | HSCSG no tiene `make clean` que borre runtime data |
| `extensions_config.json` atomic writes | Gateway config mutation | HSCSG store maneja atomicidad |
| `channel_connections` OAuth storage | Per-user credential directories | HSCSG no gestiona OAuth para IM channels |
| `lark-cli` integration (binary download + sandbox mount) | Feishu/Lark specific | HSCSG referencia como capability externa si usuario la tiene |

### ADAPTAR — Puente entre mundos

| deer-flow concept | HSCSG equivalent | Mapping notes |
|------------------|------------------|---------------|
| `config.yaml` (user-editable) | `deerflow.config` en Zustand store | Persistido en localStorage; `make setup` wizard → HSCSG settings screen |
| `.env` (API keys) | `deerflow.secrets` (encrypted en localStorage) | Nunca en repo; UI settings con masked inputs |
| `threads` (conversations) | `deerflow.threads[]` | Cada thread = session con checkpoints, artifacts, memory scope |
| `checkpoints` (LangGraph) | `deerflow.checkpoints[]` | Append-only, `recursion_limit`, branching via `/compact` + regeneration |
| `artifacts` (`/mnt/user-data/outputs`) | `deerflow.artifacts[]` | File refs con content hash, preview, download, ZIP (2-50 files) |
| `uploads` (`/mnt/user-data/uploads`) | `deerflow.uploads[]` | User inputs, auto-convert Markdown outlines |
| `workspace` (`/mnt/user-data/workspace`) | `deerflow.workspace` | Agent working dir, sandbox-mounted |
| `skills` (enabled/disabled) | `deerflow.enabledSkills[]` | Progressive load, slash activation, allowed-tools policy |
| `MCP servers` (configured) | `deerflow.mcpServers[]` | Tool discovery, prefix, durable tasks, OAuth token state |
| `IM channels` (enabled) | `deerflow.imChannels[]` | Inbound queue, session settings, notifications |
| `extensions` (plugins) | `deerflow.extensions[]` | Admin-only install, authenticated endpoints, host model invoker |
| `sub-agent delegation` | `deerflow.subAgentTasks[]` | Structured results, provenance receipts, context_mode |
| `batch_task` durable workers | `deerflow.batchTasks[]` | SQL persistence (external), restart recovery, JSONL export |
| `memory.json` + `agents/*/facts/` | `deerflow.memory` (user + agent buckets) | Markdown facts, scope classification, FTS5 retrieval |
| `DeerMem` extraction/injection | `deerflow.memoryEngine` | Debounced, scope-gated, hybrid eviction, relevance ranking |

## 3. Perspectiva HSCSG + CaaS: Isomorfismo con Leyes I/II/III y CaaS

### Ley I — No dañar base material / personas
**deer-flow →** `sandbox` **isolation + network policy + scope-gated tools**:
- **Sandbox providers**: AIO (Docker containers, quarantine/recovery), Local (per-thread dirs, host bash disabled), E2B (remote VMs, Redis ownership), Provisioner (K8s pods). **Ningún acceso a host filesystem** sin montaje explícito.
- **Network policy**: `isolated` (sin egress) | `allowlist` (dominios operador + human input card para aprobación temporal). Private/link-loopback/cloud-metadata **unapprovable**.
- **Tool gating**: `allowed-tools` policy por skill (post-slash-activation). `task` tool **not framework-exempt** — skill restrictiva debe listarlo explícitamente.
- **MCP credentials**: solo via `config.context.secrets` (never in run metadata). OAuth token flows con refresh rotation.
- **Extension endpoints**: **ALL require authenticated session** (`deerflow_extension_api.auth`). No public webhooks.
- **PATs** (Personal Access Tokens): scope-narrowed, thread/run lifecycle only, DB backend required.
- **SkillScan**: bloquea `sk-` tokens, private keys, shell execution, remote downloads piped to shell — **antes** de que el skill se ejecute.

**Isomorfismo exacto**: el sandbox + tool policy + network policy + credential handling = "contrato de no dañar" en tiempo de ejecución.

### Ley II — Ganarse la vida soberanizando = AUT × CDS
**deer-flow →** `skills` + `memory` + `sub-agents` + `skill-creator`:
- **AUT (Autonomía)**: `lead agent` planifica, delega sub-agentes (`task` tool), elige tools/MCP/skills. **No hay plataforma central que dicte** — el operador configura `config.yaml` y el agente ejecuta soberano.
- **CDS (Contribución Deseable Soberana)**:
  - **Skills**: `skill-creator` genera skills desde lenguaje natural → usuario **contribuye capability** al nodo. `skill-reviewer` valida calidad (gate determinista + LLM).
  - **Memory**: `DeerMem` extrae facts cross-session → **knowledge accumulation** por contribución real (usage patterns, preferences, technical stack). `fact_dedup` + `hybrid eviction` = curación soberana.
  - **Precedents**: `field-journal` equivalent = `memory` + `skill` history + `artifacts` — reutilizable, anonimizable.
  - **Bootstrap**: `make setup` wizard → config personalizado. Usuario **gana** capability configurando, no pagando.
- **CaaS (Comunidad como Servicio)**:
  - **Public skills** (30+) = **bienes comunes** montados en `/mnt/skills/public` (read-only en sandbox). Cualquiera puede usar, mejorar, forkar.
  - **Custom skills** = contribución personal → mounted en `/mnt/skills/custom` (user-enabled).
  - **Managed integrations** (Lark CLI) = admin instala once → todos usuarios descubren con enabled state independiente.
  - **SkillScan** = **gate de seguridad comunitaria** — protege a todos de skills maliciosos.

### Ley III — Lucidez, nunca engañar
**deer-flow →** `checkpoints` + `run_event_stream` + `provenance receipts` + `memory classification`:
- **Append-only checkpoints**: LangGraph checkpointing + `/compact` summarization (manual, user-triggered). **Nunca** reescribe historia — branching via regeneration desde checkpoint previo.
- **Run event stream contract**: `contracts/run_event_stream_contract.json` — **every token, tool call, sub-agent result, artifact** auditado. `token_usage.enabled` + `token_budget.enabled` = contabilidad transparente.
- **Provenance receipts**: `verification.receipts_enabled` (default true) — deterministic tool receipts cubren `Command` results (sub-agent `task` responses). Context budget aware (retiene newest actions).
- **Memory classification labels** (extraction-only metadata): `scope` (user/agent/thread), `durability` (durable/ephemeral), `authority` (descriptive/constraint/permission). **Write gate fails closed** — solo durable descriptive user-level facts stored.
- **Goal evaluator**: `/goal` continuation solo si `goal_not_met_yet` + checkpointed + no thread change + no-progress breaker. Safety cap: 8 hidden continuations, 2 identical non-progress = stop.
- **Skill activation transparency**: toolbar shows "Skills used" con snapshot captured at load time. Later edits don't rewrite history.
- **MCP tool name prefixing**: `<server_name>_` previene colisiones. Configurable `tool_name_prefix: false` solo si nombres únicos globalmente.
- **Extension load determinism**: `plugins:` load order determinista, `required: true` aborta startup, `enabled: false` skips. Mutations serialized via process lock.

### CaaS — Acceso por contribución real
- **Model access**: Multi-provider (OpenAI, Anthropic, DeepSeek, Qwen, GLM, Ollama, vLLM, OpenRouter, Codex CLI, Claude Code OAuth). **No vendor lock-in** — config.yaml elige. `request_admission` pacing opcional.
- **Tool access**: Core tools (web_search, web_fetch, file ops, bash) + browser group (opt-in) + MCP servers (configured). **Skill `allowed-tools` policy** = capability gate por tarea, no por tier.
- **Sandbox access**: AIO/Local/E2B/Provisioner — **local-first default** (Docker dev). Producción = Linux + Docker + Postgres + Redis.
- **Memory access**: `DeerMem` default local (Markdown + SQLite FTS5). `mem0`/`honcho`/`openviking` opt-in backends. **User owns data** (local filesystem, encrypted catalog).
- **Skill access**: Progressive loading (solo cuando tarea necesita). Slash activation `/skill-name` = explicit consent. `skill-reviewer` = quality gate comunitario.
- **IM channel access**: Telegram/Slack/Feishu/WeChat/WeCom/QQ/DingTalk/Buzz — **user-owned connections** (sidebar/Settings). Admin configura deployment-level, usuario conecta su cuenta.
- **Extension access**: Admin-only install (`POST /api/skills/reload` para shared config). Usuario habilita/deshabilita personal. **Authenticated endpoints only**.

## Mapeo de Módulos HSCSG (Fase 3 — Código)

| deer-flow module | HSCSG Screen | Icon (lucide) | State key | Lib key |
|-----------------|--------------|---------------|-----------|---------|
| Config / Setup Wizard | `DeerflowConfig` | `Settings` | `deerflowConfig` | `deerflowConfig` |
| Lead Agent Chat | `DeerflowChat` | `MessageSquare` | `deerflowChat` | `chatEngine` |
| Sub-Agent Orchestration | `DeerflowSubAgents` | `GitBranch` | `deerflowSubAgents` | `subagentOrchestrator` |
| Sandbox Filesystem | `DeerflowSandbox` | `HardDrive` | `deerflowSandbox` | `sandboxProvider` |
| Browser Control | `DeerflowBrowser` | `Monitor` | `deerflowBrowser` | `browserControl` |
| Memory System | `DeerflowMemory` | `Database` | `deerflowMemory` | `memorySystem` |
| Skills Catalog | `DeerflowSkills` | `Package` | `deerflowSkills` | `deerflowSkills` |
| Skill Creator | `DeerflowSkillCreator` | `PlusCircle` | `deerflowSkillCreator` | `skillCreator` |
| Skill Reviewer | `DeerflowSkillReviewer` | `CheckCircle` | `deerflowSkillReviewer` | `skillReviewer` |
| MCP Servers | `DeerflowMCP` | `Server` | `deerflowMCP` | `mcpClient` |
| IM Channels | `DeerflowChannels` | `Send` | `deerflowChannels` | `imChannels` |
| Extensions | `DeerflowExtensions` | `Puzzle` | `deerflowExtensions` | `extensionSystem` |
| Artifacts / Outputs | `DeerflowArtifacts` | `FolderOpen` | `deerflowArtifacts` | `artifactManager` |
| Task Continuity (Goals/Notes/Compaction) | `DeerflowContinuity` | `Target` | `deerflowContinuity` | `taskContinuity` |
| Token Budget / Usage | `DeerflowTokens` | `Activity` | `deerflowTokens` | `tokenBudget` |

## Arquitectura de Integración (Anfibio — Postmonetario / Conectado)

Siguiendo el **principio anfibio** (HSCSG v15): misma lógica de cálculo opera en modo **postmonetario** (ZNU/CaaS, default offline) o **conectado** (USD/USDC vía oráculo `priceParity`, Nivel 3 ReFi); el render decide la etiqueta, la lógica es agnóstica a la unidad.

- **Modo postmonetario (default)**: 
  - Modelos: Ollama local, vLLM self-hosted, OpenRouter free tier, Codex CLI (local auth)
  - Sandbox: LocalSandboxProvider (host dirs) o AIO Docker (local containers)
  - Memory: DeerMem local (Markdown + SQLite FTS5 en localStorage)
  - Skills: 30+ public skills (bundled, zero-cost)
  - MCP: stdio servers locales (burp-mcp-full, anything-analyzer, custom)
  - IM: Telegram/Slack/Feishu (user-owned, free tiers)
  - Extensions: custom skills + local plugins
  - **Costo marginal ≈ 0** (hardware + electricidad del usuario)

- **Modo conectado (opt-in)**:
  - Modelos: API keys (OpenAI, Anthropic, DeepSeek, etc.) → `priceParity` oracle convierte a ZNU equivalente para display
  - Sandbox: E2B (cloud VMs) / Provisioner (K8s) → facturación por uso
  - Memory: mem0/honcho hosted → subscription
  - MCP: HTTP/SSE remoto con OAuth → possible costs
  - **Nunca requerido para operar** — solo expande capabilities

## Integración Cross-Repo: deer-flow + reverse-skill

**Sinergia natural**: deer-flow = **orchestration harness** (plan, delegate, remember, sandbox) + reverse-skill = **specialist domain skills** (RE, pentest, malware, firmware, CTF).

| deer-flow capability | reverse-skill capability | Combined workflow |
|---------------------|-------------------------|-------------------|
| `deep-research` skill | `apk-reverse` / `malware-analysis` / `firmware-pentest` | Research task → deer-flow spawns sub-agent → reverse-skill module executes → evidence/findings/paths → deer-flow synthesizes report |
| `task` sub-agent delegation | `attack-chain` (lead) + `pentest-tools` + `api-security` | Multi-stage pentest: deer-flow lead → reverse-skill specialists (cie/cpe/cre roles) |
| `browser` automation | `js-reverse` + `browser-extension-reverse` | Live browser session → CDP capture → JS reverse analysis |
| `MCP` servers | `burp-mcp-full` (78 tools) + `pentest-tools` MCP | Burp history → Intruder attack → findings → evidence chain |
| `memory` (DeerMem) | `field-journal` precedents | Cross-session: reverse-skill precedents → deer-flow memory → available for future tasks |
| `skill-creator` | New reverse-skill modules | "Create skill for X RE technique" → generates SKILL.md → skill-reviewer validates → added to catalog |
| `artifacts` + `report-generation` | `docs-generator` + `diagram-generator` | Evidence → Finding → Path → auto-generate pentest report + attack path diagrams |

**Arquitectura conjunta en HSCSG**:
```
src/core/lib/
  ├── reverseSkillRouter.ts      (from reverse-skill routing.json)
  ├── deerflowConfig.ts          (from deer-flow config.yaml)
  ├── subagentOrchestrator.ts    (from deer-flow SubagentRuntime)
  ├── memorySystem.ts            (from deer-flow DeerMem)
  ├── sandboxProvider.ts         (from deer-flow sandbox abstraction)
  ├── mcpClient.ts               (from deer-flow MCP client)
  ├── skillCreator.ts            (from deer-flow skill-creator)
  ├── skillReviewer.ts           (from deer-flow skill-reviewer)
  └── evidenceChain.ts           (from reverse-skill ops/evidence-finding-path.md)

src/app/screens/
  ├── DeerflowChat.tsx           (lead agent + sub-agent cards)
  ├── DeerflowSubAgents.tsx      (delegation management)
  ├── DeerflowSandbox.tsx        (file browser + bash + browser live)
  ├── DeerflowMemory.tsx         (facts, summaries, search)
  ├── DeerflowSkills.tsx         (catalog, creator, reviewer)
  ├── ReverseRouter.tsx          (routing engine)
  ├── ReverseScope.tsx           (case init + auth gate)
  ├── ReverseEvidence.tsx        (E/F/P chain)
  ├── ReverseTimeline.tsx        (append-only + decision_delta)
  ├── ReverseTools.tsx           (tool-index + bootstrap)
  └── ReverseJournal.tsx         (precedents + field-journal)
```

## Próximos Pasos (Fase 3 — Implementación)

1. **Crear tipos base**: `src/core/state/deerflow.ts` (Config, Thread, Checkpoint, Artifact, Skill, MCPServer, IMChannel, Extension, SubAgentTask, BatchTask, MemoryFact, TokenUsage)
2. **Crear lógica pura**: 
   - `deerflowConfig.ts` (config schema + validation)
   - `chatEngine.ts` (lead agent loop, tool calling, streaming)
   - `subagentOrchestrator.ts` (delegation, context_mode, batch_task, provenance)
   - `sandboxProvider.ts` (provider interface, filesystem, network policy)
   - `browserControl.ts` (Playwright session management)
   - `memorySystem.ts` (DeerMem: extraction, injection, classification, retrieval, eviction)
   - `mcpClient.ts` (server registry, stdio/HTTP/SSE, OAuth, durable tasks)
   - `imChannels.ts` (channel registry, inbound queue, notifications)
   - `extensionSystem.ts` (plugin API, evidence reader, host model invoker)
   - `taskContinuity.ts` (goals, compaction, notes, history_read/search)
   - `skillCreator.ts` (NL → SKILL.md, template, validation)
   - `skillReviewer.ts` (read-only quality gate, SkillScan integration)
   - `tokenBudget.ts` (budget tracking, caps, sub-agent aggregation)
3. **Store integration**: `store.ts` → `deerflow: DeerflowState` + `reverseSkill: ReverseSkillState` con `partialize` + `resetAll`
4. **Pantallas**: 14 screens listadas arriba + layout compartido
5. **Nav**: `Aside.tsx` → 2 items: `{ key: 'deerflow', label: 'Agente IA', icon: Brain, color: 'purple', path: '/deerflow' }`, `{ key: 'reverse', label: 'Seguridad/RE', icon: ShieldHalf, color: 'red', path: '/reverse' }`
6. **Rutas**: `App.tsx` → `/deerflow/*` + `/reverse/*` con layouts respectivos
7. **Verificar**: `npx tsc --noEmit` + `npm run build` + `npm run preview` → todas las rutas 200

## Notas de Licencia y Créditos

- **deer-flow**: MIT License → **compatible** con HSCSG (MIT)
- **Submódulos/dependencias**: 
  - LangChain/LangGraph: MIT
  - MCP servers: various (respect each)
  - Sandbox providers: AIO (Apache-2.0), E2B (proprietary API), Local (MIT)
  - Memory backends: mem0 (proprietary API), honcho (proprietary), openviking (Apache-2.0)
- **Attribution**: En `DeerflowChat` screen footer: *"Super Agent Harness derived from deer-flow (bytedance) — MIT License. 30+ public skills included. Sandbox, memory, MCP, IM channels, extensions integrated per HSCSG v15 OS amphibious architecture."*