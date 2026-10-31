# reverse-skill — Integración HSCSG v15 OS (Triple Perspectiva)

## 1. Perspectiva Usuario: ¿Qué quiere lograr en su nodo?

El usuario (Isaac Ko / Isaacko0) opera **HSCSG_v15_OS** — un "sistema operativo comunitario postmonetario" local (React + Zustand + Tailwind, sin backend) que asimila repos externos como **módulos vivos** (pantalla navegable + estado persistido en localStorage).

**Objetivos concretos para reverse-skill:**
- Tener un **módulo "Seguridad Ofensiva / RE / CTF"** accesible desde el `Aside.tsx` (icono `ShieldHalf` o `Bug`)
- Poder **rutear tareas de seguridad** (APK, binario, firmware, JS, CTF, pentest, malware) al skill correcto sin adivinar herramientas
- Ejecutar **workflows reproducibles**: scope → evidence → finding → path → reporte
- Mantener **trazabilidad forense** (timeline append-only, hash fixity, evidence chain)
- Usar **bootstrap on-demand** (si falta jadx/frida/IDA/Binja → se instala solo vía manifest)
- Generar **reportes/writeups/diagramas** automáticos al cerrar caso
- Integrar con **Burp Suite MCP** (78 tools) y **anything-analyzer** (puerto 23816) ya disponibles en la máquina
- Operar en **modo offline/lab/authorized-only** según `network_profile` (CaaS: acceso por contribución real, no por dinero)

**Casos de uso del usuario:**
- "Analiza este APK" → R1 `apk-reverse/` (jadx + smali + Frida hook + repackage)
- "Reversa este binario ELF" → R6 `ida-reverse/` / R7 `radare2/` / R22 `ghidra-reverse/` / R45 `binary-ninja-reverse/`
- "Encuentra el bug en este JS ofuscado" → R3 `js-reverse/` + `anything-analyzer` CDP
- "CTF pwn challenge" → R41 `ctf-sandbox/` → sidecar `CTF-Sandbox-Orchestrator/competition-reverse-pwn/`
- "Full pentest interno" → R10 `attack-chain/` (lead) → cie/cpe/cre orchestration
- "Malware sample" → R9 `malware-analysis/` (6 fases + YARA + sandbox)
- "Firmware router" → R8 `firmware-pentest/` (OWASP FSTM 9 fases + EMBA + Firmadyne)
- "Revisa mi caso/evidencias" → R40 `case-review/` (verifica scope, evidence graph, hash fixity)

## 2. Perspectiva LLM: ¿Qué asimilar (lógica pura) y qué extirpar (infra ajena)?

### ASIMILAR — Lógica pura, portable a HSCSG (TypeScript/Zustand)

| Componente reverse-skill | Módulo HSCSG destino | Qué extraer |
|-------------------------|---------------------|-------------|
| `config/routing.json` | `src/core/lib/reverseSkillRouter.ts` | 44 reglas R0–R44: keywords `must`/`exclude`/`mustAll`, priority array, scoring logic, fallback R0 |
| `MASTER-ROUTING.md` priority table | `src/core/lib/reverseSkillRouter.ts` | Tabla prioridad alta→baja (R4→R0) + platform commands |
| `SKILL.md` module registry | `src/core/state/reverseSkill.ts` | 45+ módulos: id, label, skillPath, keywords[], description |
| `ops/scope-contract.md` | `src/core/lib/scopeContract.ts` | Scope template, auth gate, network_profile modes, offline-sample preset, `ready_for_act` checklist |
| `ops/evidence-finding-path.md` | `src/core/lib/evidenceChain.ts` | Evidence/Finding/Path schemas, SHA-256 fixity, validated ≥2 independent evidence rule |
| `ops/role-map.md` | `src/core/lib/roleMap.ts` | 9 roles → skill mapping, handoff triggers, lead protocol |
| `ops/timeline-workitem.md` | `src/core/lib/timelineWorkitem.ts` | Append-only timeline format, decision_delta, carry_forward_refs, workitems table, coverage checklist |
| `skills/*/SKILL.md` (cada módulo) | `src/core/lib/reverseSkillsCatalog.ts` | Catálogo unificado: cada skill con `ACTION_REQUIRED`, tools, workflow phases, next-step menu pattern |
| `scripts/bootstrap-manifest.json` | `src/core/lib/bootstrapManifest.ts` | 28 capabilities + install hints (winget/apt/brew/cargo/manual) |
| `skills/tool-index.md.template` | `src/core/state/toolIndex.ts` | Tool detection schema: name, available, path, version, scriptRef |
| `case-review/scripts/review_case.py` | `src/core/lib/caseReview.ts` | Read-only graph verification: scope fields, evidence records, workitems, findings, paths, artifact hashes |

### EXTIRPAR — Infra ajena, NO portar a HSCSG

| Componente | Por qué extirpar | Sustituto HSCSG |
|------------|------------------|-----------------|
| PowerShell scripts (`master-route.ps1`, `case-init.ps1`, `bootstrap-reverse.ps1`, `test-routing.ps1`, `verify-routing-coherence.ps1`, `smoke.ps1`, `extract-summaries.ps1`, `append-evidence.ps1`, `case-guard.ps1`) | Windows-specific, side-effectful, invocan CLI tools | Lógica pura en TS; UI invoca `terminal` tool si hace falta |
| Shell scripts (`.sh` para Linux/Kali/macOS) | Platform-specific | Mismo |
| Java/Gradle `burp-mcp-full/` | Burp Suite extension compilada, 78 tools HTTP server | **Mantener como capability externa**; HSCSG solo registra en `toolIndex` que `burp-mcp` está disponible en `http://127.0.0.1:9876` + token |
| `mcp-bridge.js` (Node.js stdio bridge) | MCP transport layer | HSCSG usa sus propios MCP adapters si necesita |
| `CTF-Sandbox-Orchestrator/` (42 sub-skills, GPLv3) | Licencia incompatible (GPLv3 vs MIT HSCSG), arquitectura sidecar | **Referenciar como módulo externo**; HSCSG rutear R41 → documentar cómo invocar |
| `plugins/reverse-skill/` (Codex adapter) | Client-specific | HSCSG es client-neutral |
| `kali/` directory | Kali-specific bootstrap | HSCSG detecta platform y sugiere comandos |
| `docs/platforms/` | Platform-specific installation docs | HSCSG genera su propia docs on-demand |
| `work/` (local cases) | Runtime data, gitignored | HSCSG usa su propio `localStorage` persist |
| `AGENTS.md`, `RULES.md`, `CONTRIBUTING.md` | Governance docs for reverse-skill repo | HSCSG tiene su propia gobernanza |
| `SECURITY.md`, `SECURITY-REVIEW-*.md` | Security policy of source repo | HSCSG tiene su `docs/security-policy.md` |
| CI/CD (`.github/workflows/`) | GitHub Actions for reverse-skill | HSCSG usa su propio CI |

### ADAPTAR — Puente entre mundos

| reverse-skill concept | HSCSG equivalent | Mapping notes |
|----------------------|------------------|---------------|
| `work/<case>/scope.md` | `reverseSkill.scope` en Zustand store | Persistido en localStorage; `auth.status` gate antes de ACT |
| `work/<case>/timeline.md` | `reverseSkill.timeline[]` append-only | `decision_delta` + `carry_forward_refs` pattern |
| `work/<case>/workitems.md` | `reverseSkill.workitems[]` | Coverage checklist auto-evaluado |
| `work/<case>/evidence/E-*.md` | `reverseSkill.evidence[]` | SHA-256 fixity en `content_hash` |
| `tool-index.md` (auto-generated) | `reverseSkill.toolIndex` | Refrescado tras bootstrap; persiste en store |
| `field-journal/precedent-*.md` | `reverseSkill.precedents[]` | Auto-evolución: task completion → write precedent |
| `master-route` output `route-scope.md` | `reverseSkill.lastRoute` | PRIMARY skill + reasoning + confidence |

## 3. Perspectiva HSCSG + CaaS: Isomorfismo con Leyes I/II/III y CaaS

### Ley I — No dañar base material / personas
**reverse-skill →** `scope-contract.md` **hard gate**: `auth.status != granted` → **STOP**. `network_profile` modes: `offline` | `lab_only` | `authorized_target_only` | `unrestricted_lab` (solo con written auth). `out_of_scope` explícito: DoS, phishing real users, data exfil. **Isomorfismo exacto**: el scope es el "contrato de no dañar" antes de cualquier acción material.

### Ley II — Ganarse la vida soberanizando = AUT × CDS
**reverse-skill →** `role-map.md` + `timeline-workitem.md`:
- **AUT (Autonomía)**: `lead` role define scope, elige specialists, controla fases. No hay plataforma central (no Z3r0 server) — **soberanía del operador**.
- **CDS (Contribución Deseable Soberana)**: `field-journal/` auto-evolución — cada task completion escribe precedent reutilizable. `evidence-finding-path.md`: `validated` finding requiere **≥2 independent evidence** (1 static + 1 dynamic) — rigor contributivo, no performativo.
- **CaaS (Comunidad como Servicio)**: `tool-index.md` + `bootstrap-manifest.json` — herramientas se **ganan/auto-instalan** por necesidad real (manifest capability), no por licencia/venta. `skill-supply-chain.md` AST10 gate: instalar skill/MCP externo requiere verificación de hash + provenance.

### Ley III — Lucidez, nunca engañar
**reverse-skill →** `evidence-finding-path.md` + `case-review/`:
- **Append-only timeline**: `timeline.md` **MUST NOT** delete/rewrite history blocks. Corrections via new entry + `corrects: {timestamp}`.
- **Evidence fixity**: SHA-256 `content_hash` en cada Evidence artifact. `review_case.py --verify-hashes --strict` verifica integridad completa.
- **Evidence→Finding→Path chain**: Every Finding **MUST** reference ≥1 Evidence. `status=validated` **SHOULD** ≥2 independent. No silent promotion.
- **Decision delta boundary**: `timeline` records **only what changed** (`decision_delta`); unchanged state referenced via `carry_forward_refs` (scope.md, evidence/). No re-serialization = no hidden mutation.
- **Next-Step Menu Pattern**: Solo en **genuine decision boundaries** (2+ materially different, evidence-supported branches). Deterministic transitions continue directly — no manufacturing menus.

### CaaS — Acceso por contribución real
- **Tool access**: `tool-index.md` detecta qué hay; `bootstrap-manifest.json` instala lo que falta **bajo demanda**. No "premium tier" — si la capability existe en manifest, se bootstrap-ea.
- **Skill access**: `skill-supply-chain.md` AST10 — external skills/MCP pasan gate de: hash verification, provenance doc, no auto-register, user consent.
- **Knowledge access**: `field-journal/` precedents son **públicos en el nodo** (localStorage), anonimizados (`anonymization.md`). Contribución = escribir precedent útil → acceso a precedentes de otros.
- **No monetización**: reverse-skill es MIT + submodule GPLv3/AGPL. HSCSG asimila **solo la lógica**, extirpa infra comercial (Burp Pro scanner, JEB Pro license). Burp MCP Community tools (78) sí se usan; scanner requiere Pro → documentado como limitación.

## Mapeo de Módulos HSCSG (Fase 3 — Código)

| reverse-skill module | HSCSG Screen | Icon (lucide) | State key | Lib key |
|---------------------|--------------|---------------|-----------|---------|
| Routing core (R0–R44) | `ReverseRouter` | `ShieldHalf` | `reverseRouter` | `reverseSkillRouter` |
| Scope/Case init | `ReverseScope` | `FileCheck` | `reverseScope` | `scopeContract` |
| Evidence/Findings/Paths | `ReverseEvidence` | `Search` | `reverseEvidence` | `evidenceChain` |
| Timeline/Workitems | `ReverseTimeline` | `Clock` | `reverseTimeline` | `timelineWorkitem` |
| Role orchestration | `ReverseRoles` | `Users` | `reverseRoles` | `roleMap` |
| APK Reverse | `ReverseApk` | `Smartphone` | `reverseApk` | `apkReverse` |
| Binary Reverse (IDA/Ghidra/Binja/r2) | `ReverseBinary` | `Cpu` | `reverseBinary` | `binaryReverse` |
| JS/Frontend Reverse | `ReverseJs` | `Code` | `reverseJs` | `jsReverse` |
| Malware Analysis | `ReverseMalware` | `Bug` | `reverseMalware` | `malwareAnalysis` |
| Firmware Pentest | `ReverseFirmware` | `HardDrive` | `reverseFirmware` | `firmwarePentest` |
| Pwn/Exploit Dev | `ReversePwn` | `Terminal` | `reversePwn` | `pwnChain` |
| Patch Diff / N-day | `ReversePatchDiff` | `GitCompare` | `reversePatchDiff` | `patchDiffExploit` |
| Attack Chain / Pentest | `ReverseAttackChain` | `ArrowRightLeft` | `reverseAttackChain` | `attackChain` |
| API Security | `ReverseApiSec` | `Shield` | `reverseApiSec` | `apiSecurity` |
| Supply Chain | `ReverseSupplyChain` | `Package` | `reverseSupplyChain` | `supplyChainSecurity` |
| LLM/AI Security | `ReverseLlmSec` | `Brain` | `reverseLlmSec` | `llmSecurity` |
| CTF Sandbox | `ReverseCtf` | `Flag` | `reverseCtf` | `ctfSandbox` |
| Case Review | `ReverseCaseReview` | `ClipboardCheck` | `reverseCaseReview` | `caseReview` |
| Docs/Diagram Generator | `ReverseDocs` | `FileText` | `reverseDocs` | `docsGenerator` |
| Tool Index / Bootstrap | `ReverseTools` | `Wrench` | `reverseTools` | `toolIndex` |
| Field Journal / Precedents | `ReverseJournal` | `BookOpen` | `reverseJournal` | `fieldJournal` |

## Arquitectura de Integración (Anfibio — Postmonetario / Conectado)

Siguiendo el **principio anfibio** (HSCSG v15): misma lógica de cálculo opera en modo **postmonetario** (ZNU/CaaS, default offline) o **conectado** (USD/USDC vía oráculo `priceParity`, Nivel 3 ReFi); el render decide la etiqueta, la lógica es agnóstica a la unidad.

- **Modo postmonetario (default)**: `tool-index` detecta herramientas libres/abiertas (radare2, Ghidra, jadx, apktool, Frida, pwntools, binwalk, YARA, nuclei, nmap, SQLMap). `bootstrap` instala desde package managers públicos. `field-journal` precedentes se comparten via CaaS (contribución = acceso).
- **Modo conectado (opt-in)**: Si usuario tiene licencias Burp Pro / JEB Pro / IDA Pro / Binary Ninja commercial → configura en `toolIndex` con `license: "commercial"` y `priceParity` oracle convierte a ZNU equivalente para display. **Nunca** se requiere para operar — solo expande capabilities.

## Próximos Pasos (Fase 3 — Implementación)

1. **Crear tipos**: `src/core/state/reverseSkill.ts` (interfaces: RouteRule, SkillModule, Scope, Evidence, Finding, Path, TimelineEntry, WorkItem, ToolCapability, Role, Precedent)
2. **Crear lógica pura**: `src/core/lib/reverseSkillRouter.ts` (routing engine desde `routing.json`), `scopeContract.ts`, `evidenceChain.ts`, `roleMap.ts`, `timelineWorkitem.ts`, `bootstrapManifest.ts`, `toolIndex.ts`, `caseReview.ts`, `reverseSkillsCatalog.ts`
3. **Store integration**: `src/core/state/store.ts` → añadir `reverseSkill: ReverseSkillState` con `partialize` + `resetAll`
4. **Pantallas**: `src/app/screens/ReverseRouter.tsx`, `ReverseScope.tsx`, `ReverseEvidence.tsx`, `ReverseTimeline.tsx`, `ReverseTools.tsx`, `ReverseJournal.tsx` + sub-screens por dominio
5. **Nav**: `Aside.tsx` → añadir item `{ key: 'reverse', label: 'Seguridad/RE', icon: ShieldHalf, color: 'red', path: '/reverse' }`
6. **Rutas**: `App.tsx` → `<Route path="reverse/*" element={<ReverseLayout/>} />` + sub-routes
7. **Verificar**: `npx tsc --noEmit` + `npm run build` + `npm run preview` → todas las rutas 200

## Notas de Licencia y Créditos

- **reverse-skill core**: MIT License → compatible con HSCSG (MIT)
- **CTF-Sandbox-Orchestrator**: GNU GPLv3 → **NO asimilar código**, solo referenciar como submódulo externo. Documentar en `reverse-skill_integration.md` sección "Submódulos GPLv3".
- **Pentest Swarm AI**: AGPL-3.0 → solo invocado vía CLI/MCP, no incluido.
- **Burp Suite MCP**: Extension Java → capability externa, no código HSCSG.
- **Attribution**: En `ReverseRouter` screen footer: *"Routing engine derived from reverse-skill (zhaoxuya520) — MIT License. CTF Sandbox Orchestrator (GPLv3) referenced externally."*