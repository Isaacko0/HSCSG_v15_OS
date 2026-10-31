# Sinergia DeerFlow + reverse-skill — HSCSG v15 OS

## Resumen Ejecutivo

**DeerFlow** (bytedance/deer-flow, MIT) = **Super Agent Harness**: orchestration, planning, sub-agents, sandbox, memory, MCP, IM channels, skills system.

**reverse-skill** (zhaoxuya520/reverse-skill, MIT) = **Security/RE Router**: 45 specialist skills (APK, binary, firmware, malware, CTF, pentest), Evidence→Finding→Path chain, case management.

**Combinación natural**: DeerFlow provee el **cerebro/orquestador**; reverse-skill provee las **manos/especialistas**.

---

## Flujo de Trabajo Integrado

```
Usuario: "Analiza este firmware de router y busca vulnerabilidades"
    ↓
DeerFlow Lead Agent (deep-research skill)
    ├── Plan: firmware-pentest (OWASP FSTM 9 fases)
    ├── Spawn sub-agent 1: cie (recon) → reverse-skill firmware-pentest/
    │   ├── binwalk extraction → Evidence E-001
    │   ├── EMBA automated analysis → Evidence E-002
    │   └── Firmadyne/QEMU emulation → Evidence E-003
    ├── Spawn sub-agent 2: cre (reverse) → reverse-skill ida-reverse/ + ghidra-reverse/
    │   ├── Static analysis → Finding F-001 (buffer overflow)
    │   └── Dynamic analysis → Finding F-002 (hardcoded creds)
    ├── Spawn sub-agent 3: cpe (pentest) → reverse-skill pwn-chain/
    │   ├── Exploit development → Path P-001 (ROP chain)
    │   └── Stability testing → Evidence E-004
    └── Synthesis: docs-generator + diagram-generator → Report + Attack Path Diagram
```

---

## Mapeo de Capabilities

| DeerFlow Capability | reverse-skill Capability | Punto de Integración HSCSG |
|---------------------|-------------------------|---------------------------|
| `task` sub-agent delegation | `attack-chain` (lead) + specialist skills | `subagentOrchestrator.ts` → `roleMap.ts` (lead/cie/cpe/cre) |
| `browser` automation (Playwright) | `js-reverse` + `browser-extension-reverse` | `browserControl.ts` → CDP capture → `jsReverse.ts` |
| `MCP` servers (stdio/HTTP/SSE) | `burp-mcp-full` (78 tools) + `pentest-tools` MCP | `mcpClient.ts` → tool discovery + durable tasks |
| `memory` (DeerMem) | `field-journal` precedents | `memorySystem.ts` → cross-session RE knowledge |
| `skill-creator` | New reverse-skill modules | `skillCreator.ts` → generates SKILL.md for RE techniques |
| `skill-reviewer` | Quality gate for RE skills | `skillReviewer.ts` → SkillScan + review contract |
| `artifacts` + `report-generation` | `docs-generator` + `diagram-generator` | `artifactManager.ts` → auto pentest reports |
| `sandbox` (AIO/E2B/Local) | `firmware-pentest` (Firmadyne/QEMU) | `sandboxProvider.ts` → provider-specific emulation |
| `task_continuity` (goals/notes/compaction) | `timeline-workitem` (decision_delta) | `taskContinuity.ts` ↔ `timelineWorkitem.ts` unified |

---

## Arquitectura HSCSG Unificada

### Store State (Zustand)

```typescript
// src/core/state/store.ts
interface AppState {
  // ... existing ...
  deerflow: DeerflowState;      // config, chat, subagents, sandbox, memory, skills, MCP, IM, extensions
  reverseSkill: ReverseSkillState; // router, scope, evidence, timeline, roles, tools, journal
  // Cross-repo bridge
  integrated: {
    activeCase: string | null;           // reverse-skill case ID
    deerflowThreadId: string | null;     // deer-flow thread ID
    subAgentMap: Map<string, string>;    // deerflow sub-agent ID → reverse-skill role
    evidenceBuffer: Evidence[];          // unified evidence chain
  };
}
```

### Lib Modules (Pure Logic)

```
src/core/lib/
├── deerflowConfig.ts           # config.yaml schema + validation
├── chatEngine.ts               # lead agent loop + tool calling
├── subagentOrchestrator.ts     # delegation, context_mode, batch_task, provenance
├── sandboxProvider.ts          # provider interface (AIO/E2B/Local/Provisioner)
├── browserControl.ts           # Playwright session management
├── memorySystem.ts             # DeerMem: extraction, injection, classification, retrieval
├── mcpClient.ts                # server registry, stdio/HTTP/SSE, OAuth, durable tasks
├── imChannels.ts               # channel registry, inbound queue, notifications
├── extensionSystem.ts          # plugin API, evidence reader, host model invoker
├── taskContinuity.ts           # goals, compaction, notes, history_read/search
├── skillCreator.ts             # NL → SKILL.md template + validation
├── skillReviewer.ts            # read-only quality gate, SkillScan integration
├── tokenBudget.ts              # budget tracking, caps, sub-agent aggregation
│
├── reverseSkillRouter.ts       # routing.json engine (44 rules R0-R44)
├── scopeContract.ts            # scope.md template, auth gate, network_profile
├── evidenceChain.ts            # Evidence/Finding/Path schemas, SHA-256 fixity
├── roleMap.ts                  # 9 roles → skills, handoff triggers, lead protocol
├── timelineWorkitem.ts         # append-only timeline, decision_delta, coverage
├── bootstrapManifest.ts        # 28 capabilities + install hints
├── toolIndex.ts                # tool detection schema, refresh post-bootstrap
├── caseReview.ts               # read-only graph verification, hash fixity
├── reverseSkillsCatalog.ts     # 45+ modules: ACTION_REQUIRED, tools, workflow
└── fieldJournal.ts             # precedents, auto-evolution, anonymization
```

### Screens (React + Tailwind + lucide)

| Ruta | Pantalla | Icono | Descripción |
|------|----------|-------|-------------|
| `/deerflow` | `DeerflowLayout` | `Brain` | Layout principal DeerFlow |
| `/deerflow/chat` | `DeerflowChat` | `MessageSquare` | Lead agent + sub-agent cards |
| `/deerflow/subagents` | `DeerflowSubAgents` | `GitBranch` | Delegation management |
| `/deerflow/sandbox` | `DeerflowSandbox` | `HardDrive` | File browser + bash + browser live |
| `/deerflow/memory` | `DeerflowMemory` | `Database` | Facts, summaries, search |
| `/deerflow/skills` | `DeerflowSkills` | `Package` | Catalog, creator, reviewer |
| `/deerflow/mcp` | `DeerflowMCP` | `Server` | MCP servers + tool discovery |
| `/deerflow/channels` | `DeerflowChannels` | `Send` | IM channels + notifications |
| `/deerflow/artifacts` | `DeerflowArtifacts` | `FolderOpen` | Outputs, reports, downloads |
| `/deerflow/continuity` | `DeerflowContinuity` | `Target` | Goals, notes, compaction |
| `/reverse` | `ReverseLayout` | `ShieldHalf` | Layout principal Reverse |
| `/reverse/router` | `ReverseRouter` | `ShieldHalf` | Routing engine + PRIMARY |
| `/reverse/scope` | `ReverseScope` | `FileCheck` | Case init + auth gate |
| `/reverse/evidence` | `ReverseEvidence` | `Search` | E/F/P chain editor |
| `/reverse/timeline` | `ReverseTimeline` | `Clock` | Append-only + decision_delta |
| `/reverse/tools` | `ReverseTools` | `Wrench` | Tool-index + bootstrap |
| `/reverse/journal` | `ReverseJournal` | `BookOpen` | Precedents + field-journal |
| `/reverse/apk` | `ReverseApk` | `Smartphone` | APK reverse workspace |
| `/reverse/binary` | `ReverseBinary` | `Cpu` | IDA/Ghidra/Binja/r2 workspace |
| `/reverse/js` | `ReverseJs` | `Code` | JS/frontend reverse |
| `/reverse/malware` | `ReverseMalware` | `Bug` | Malware analysis 6 fases |
| `/reverse/firmware` | `ReverseFirmware` | `HardDrive` | Firmware pentest 9 fases |
| `/reverse/pwn` | `ReversePwn` | `Terminal` | Exploit development |
| `/reverse/attack` | `ReverseAttackChain` | `ArrowRightLeft` | Multi-stage pentest |
| `/reverse/ctf` | `ReverseCtf` | `Flag` | CTF sandbox orchestrator |
| `/reverse/review` | `ReverseCaseReview` | `ClipboardCheck` | Evidence graph review |

---

## Modo Anfibio (Postmonetario / Conectado)

### Postmonetario (Default — ZNU/CaaS)
- **Modelos**: Ollama local, vLLM self-hosted, OpenRouter free, Codex CLI
- **Sandbox**: LocalSandboxProvider (host dirs) / AIO Docker local
- **Memory**: DeerMem local (Markdown + SQLite FTS5 en localStorage)
- **Skills**: 30+ DeerFlow + 45 reverse-skill (bundled, zero-cost)
- **MCP**: stdio local (burp-mcp-full, anything-analyzer, custom)
- **IM**: Telegram/Slack/Feishu (user-owned, free tiers)
- **Extensions**: Custom skills + local plugins
- **Reverse-skill tools**: radare2, Ghidra, jadx, apktool, Frida, pwntools, binwalk, YARA, nuclei, nmap, SQLMap

### Conectado (Opt-in — USD/USDC via priceParity)
- **Modelos**: API keys (OpenAI, Anthropic, DeepSeek, etc.) → priceParity oracle → ZNU display
- **Sandbox**: E2B cloud VMs / Provisioner K8s → usage billing
- **Memory**: mem0/honcho hosted → subscription
- **MCP**: HTTP/SSE remote + OAuth → possible costs
- **Burp Suite**: Pro scanner (requires license) → documented limitation
- **JEB Pro / IDA Pro / Binary Ninja Commercial**: External licenses → toolIndex marks `license: "commercial"`

**Nunca requerido para operar** — solo expande capabilities.

---

## Casos de Uso Conjuntos Validados

| Caso | DeerFlow Role | reverse-skill Role | Output HSCSG |
|------|--------------|-------------------|--------------|
| **APK Audit** | `deep-research` + `code-documentation` | `apk-reverse` (jadx+smali+Frida) | Reporte + código documentado + diagramas |
| **Malware Triaje** | `data-analysis` + sub-agents | `malware-analysis` (6 fases + YARA) | IOCs + timeline + sandbox report |
| **Firmware Pentest** | `task` delegation (cie/cre/cpe) | `firmware-pentest` (FSTM 9 fases) | Findings + exploit PoC + patch diff |
| **Web Pentest** | `browser` automation + `api-security` | `js-reverse` + `pentest-tools` (nuclei) | Vuln report + attack path diagrams |
| **CTF Challenge** | `goal` + `subagent` orchestration | `ctf-sandbox` → `competition-*` | Solve path + writeup auto-generado |
| **Binary Diff / N-day** | `code-documentation` | `patch-diff-exploit` + `binary-diff` | Symbol migration + exploit dev |
| **Red Team / HW** | `attack-chain` lead orchestration | `windows-ad` + `edr-bypass-re` + `pwn-chain` | Full attack chain + evidence package |

---

## Próximos Pasos de Implementación

1. **Tipos base** (2 archivos):
   - `src/core/state/deerflow.ts` — interfaces completas DeerFlow
   - `src/core/state/reverseSkill.ts` — interfaces completas reverse-skill

2. **Lógica pura** (28 módulos en `src/core/lib/`):
   - 15 DeerFlow + 13 reverse-skill (ver tabla arriba)

3. **Store integration** (1 archivo):
   - `src/core/state/store.ts` → add `deerflow`, `reverseSkill`, `integrated`

4. **Pantallas** (28 archivos en `src/app/screens/`):
   - 10 DeerFlow + 18 Reverse (incluyendo sub-screens por dominio)

5. **Nav + Rutas** (2 archivos):
   - `Aside.tsx` → 2 items: `Brain` (purple) + `ShieldHalf` (red)
   - `App.tsx` → `/deerflow/*` + `/reverse/*` layouts

6. **Verificación**:
   ```bash
   cd /c/Users/Isaacko0/Documents/HSCSG_v15_OS
   npx tsc --noEmit        # 0 errores
   npm run build           # build OK
   npm run preview &       # background
   curl -s -o /dev/null -w '%{http_code}' http://localhost:4173/deerflow   # 200
   curl -s -o /dev/null -w '%{http_code}' http://localhost:4173/reverse    # 200
   ```

---

## Créditos y Licencias

| Componente | Licencia | Compatible HSCSG (MIT) |
|------------|----------|------------------------|
| deer-flow | MIT | ✅ Sí |
| reverse-skill core | MIT | ✅ Sí |
| CTF-Sandbox-Orchestrator | GPLv3 | ⚠️ Referenciar externamente, NO asimilar código |
| Pentest Swarm AI | AGPL-3.0 | ⚠️ Solo invocar vía CLI/MCP |
| Burp Suite MCP | Extension Java | Capability externa |
| LangChain/LangGraph | MIT | ✅ Sí |
| Sandbox providers | Various (AIO: Apache-2.0) | ✅ Compatible |

**Attribution en UI**:
- `DeerflowChat` footer: *"Super Agent Harness derived from deer-flow (bytedance) — MIT License"*
- `ReverseRouter` footer: *"Routing engine derived from reverse-skill (zhaoxuya520) — MIT License. CTF Sandbox Orchestrator (GPLv3) referenced externally."*