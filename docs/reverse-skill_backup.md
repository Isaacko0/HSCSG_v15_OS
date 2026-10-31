# reverse-skill — Backup & Análisis de Repositorio Fuente

## Información General

| Campo | Valor |
|-------|-------|
| **Repositorio** | https://github.com/zhaoxuya520/reverse-skill |
| **Owner** | zhaoxuya520 |
| **Estrellas** | 41.6k |
| **Forks** | 6.0k |
| **Licencia principal** | MIT |
| **Submódulos con licencia distinta** | CTF-Sandbox-Orchestrator: GNU GPLv3; Pentest Swarm AI: AGPL-3.0 (solo invocado vía CLI/MCP) |
| **Último release** | v1.0.1 (2026-08-08) |
| **Commits** | 181 (main) |
| **Contribuidores** | 32 |

## Stack Tecnológico

| Lenguaje | Porcentaje | Uso principal |
|----------|------------|---------------|
| PowerShell | 45.7% | Scripts de routing, bootstrap, case-init, CI |
| Shell | 27.9% | Scripts Linux/macOS/Kali, bootstrap |
| Java | 15.6% | burp-mcp-full (extensión Burp Suite) |
| Python | 7.3% | Frida helpers, case-review, malware-analysis |
| JavaScript | 3.1% | mcp-bridge, browser-automation |
| Batchfile | 0.4% | Windows build scripts |

## Estructura del Repositorio

```
reverse-skill/
├── README.md / README_zh.md / README_AI.md
├── RULES.md / RULES_zh.md
├── CHANGELOG.md
├── SECURITY.md
├── AGENTS.md
├── VERSION
├── skills/
│   ├── MASTER-ROUTING.md         # PRIMARY fast ladder
│   ├── SKILL.md                  # Master entry point
│   ├── routing.md / routing_zh.md # Task → skill routing matrix (3-axis)
│   ├── INDEX.md                  # Auto-generated navigation
│   ├── config/routing.json       # **Single Source of Truth** (44 rules R0–R44)
│   ├── scripts/                  # master-route, case-init, bootstrap, verify
│   ├── ops/                      # Scope, Evidence chain, roles, timeline
│   ├── field-journal/            # Precedent files, auto-evolution
│   ├── apk-reverse/              # APK reverse engineering
│   ├── mobile-reverse/           # Android + iOS
│   ├── js-reverse/               # Frontend JS reverse
│   ├── dotnet-reverse/           # .NET / C# reverse
│   ├── ida-reverse/              # IDA Pro MCP (72 tools)
│   ├── radare2/                  # radare2 CLI analysis
│   ├── ghidra-reverse/           # Ghidra headless + MCP
│   ├── binary-ninja-reverse/     # Binary Ninja HLIL/MLIL + MCP
│   ├── malware-analysis/         # 6-phase malware analysis
│   ├── firmware-pentest/         # OWASP FSTM 9-phase firmware
│   ├── pwn-chain/                # Exploit dev: stack/heap/kernel
│   ├── patch-diff-exploit/       # N-day from vendor patches
│   ├── attack-chain/             # Multi-stage attack orchestration
│   ├── pentest-tools/            # 20+ tools via MCP (nmap, nuclei, etc.)
│   ├── api-security/             # REST/GraphQL 10-phase methodology
│   ├── supply-chain-security/    # SBOM/SCA/CI-CD
│   ├── llm-security/             # OWASP LLM + ASI Top 10
│   ├── ctf-sandbox/              # CTF entry → sidecar CTF-Sandbox-Orchestrator
│   ├── reverse-engineering/      # General RE: GDB/Frida/angr/Unicorn
│   ├── docs-generator/           # Auto-generate reports/writeups
│   ├── case-review/              # Evidence graph review + fixity checks
│   ├── diagram-generator/        # Mermaid/Graphviz/PlantUML from NL
│   ├── browser-automation/       # Playwright + OpenReverse UIA/CUA
│   ├── binary-diff/              # Symbol migration across versions
│   ├── edr-bypass-re/            # EDR hook tables, direct syscall
│   ├── cloud-k8s/                # IMDS/IAM, container escape, K8s RBAC
│   ├── windows-ad/               # Kerberos, AD CS, BloodHound
│   ├── digital-forensics/        # Memory/disk timeline, PCAP
│   ├── code-audit/               # Semgrep/CodeQL, whitebox
│   ├── threat-intelligence/      # Public IOC, OSINT
│   ├── threat-hunting/           # Hypothesis-driven, Sigma
│   ├── ot-ics/                   # Purdue, PLC/SCADA
│   ├── wifi-wireless/            # Authorized wireless assessment
│   ├── radio-sdr/                # RF/SDR research
│   ├── browser-extension-reverse/ # Chrome/Firefox MV3
│   ├── macos-reverse/            # Mach-O, ObjC/Swift
│   ├── thick-client/             # Desktop C/S, IPC, update channels
│   ├── go-rust-reverse/          # Stripped Go/Rust, pclntab
│   ├── hardware-security/        # UART/JTAG/SWD, flashrom
│   ├── database-security/        # MySQL/PG/MSSQL/Mongo/Redis
│   ├── email-security/           # Phishing, SPF/DKIM/DMARC, BEC
│   ├── identity-federation/      # SAML/OIDC/OAuth SSO
│   ├── protocol-reverse/         # Custom binary, Protobuf, gRPC, PCAP
│   ├── api-security/             # BOLA/IDOR, JWT/OAuth attacks
│   ├── supply-chain-security/    # Trivy, Syft, CI-CD pipeline
│   ├── tests/                    # Routing regression (175 cases)
│   └── references/               # Community skills index, re-agent-workflow
├── CTF-Sandbox-Orchestrator/     # 42 sub-skills (GPLv3)
│   ├── ctf-sandbox-orchestrator/ # Master controller
│   └── competition-*/            # 42 downstream skills
├── burp-mcp-full/                # Burp Suite MCP extension (Java/Gradle)
│   ├── src/main/java/...         # 78 MCP tools exposed
│   ├── mcp-bridge.js             # Node.js stdio bridge
│   └── build.bat / build.sh      # Zero-dep build
├── plugins/reverse-skill/        # Codex adapter (optional)
│   ├── .codex-plugin/
│   └── skills/reverse-skill-router/
├── kali/                         # Kali-specific bootstrap
│   └── scripts/refresh-tool-index.sh
├── docs/                         # Platform docs, security reviews
│   ├── platforms/
│   ├── UV-AND-DOWNLOAD-SECURITY.md
│   ├── SECURITY-REVIEW-2026-09-03.md
│   ├── QUICKSTART_zh.md
│   └── COMMUNITY-ISSUE-TRIAGE.md
└── work/                         # Local cases (gitignored)
```

## Archivos Clave del Núcleo de Routing

### 1. `skills/config/routing.json` — Single Source of Truth
- **44 reglas de routing** (R0–R44) con keywords `must` / `exclude` / `mustAll`
- Scoring: cada keyword hit suma; priority array define desempate
- Fallback: `R0` (General reverse-engineering)
- Validado por `verify-routing-coherence.ps1` contra `MASTER-ROUTING.md`

### 2. `skills/MASTER-ROUTING.md` — PRIMARY Fast Ladder
- Tabla de prioridad alta→baja (R4→R0) idéntica a `priority` en JSON
- Contratos de ejecución Windows/Linux/Kali
- Referencia a `ops/` contracts

### 3. `skills/SKILL.md` — Master Control
- **CRITICAL routing execution contract** (MUST run master-route → case-init → PRIMARY SKILL.md)
- RFC 2119 semantic levels (MUST/SHOULD/MAY)
- Tabla de 45+ módulos actuales
- Next-Step Menu Pattern para decision boundaries genuinos
- Bootstrap on-demand (jadx, frida, IDA, Binary Ninja, etc.)

### 4. `skills/ops/` — Contratos Operativos
| Archivo | Propósito |
|---------|-----------|
| `scope-contract.md` | Hard gate: auth granted antes de ACT; network_profile; offline-sample preset |
| `evidence-finding-path.md` | Evidence→Finding→Path chain (Markdown + SHA-256 fixity) |
| `role-map.md` | 9 expert roles → skills (lead, cie, cpe, cre, cae, cbe, cce, llm, doc) |
| `timeline-workitem.md` | Append-only timeline + workitems + coverage checklist |
| `analysis-decision-framework.md` | R4* decision cookbook (validated ≥2 independent evidence) |
| `skill-supply-chain.md` | AST10 gate para instalar skills/MCP externos |
| `sandbox-profile.md` | Tool capability matrix |
| `recon-pipeline.md` | Authorized recon pipeline + evidence gate |

## CTF-Sandbox-Orchestrator (Submódulo GPLv3)

- **42 sub-skills** `competition-*` (web-runtime, agent-cloud, android-hooking, browser-persistence, bundle-sourcemap-recovery, cloud-metadata-path, container-runtime, crypto-mobile, custom-protocol-replay, dpapi-credential-chain, file-parser-chain, firmware-layout, forensic-timeline, graphql-rpc-drift, identity-windows, ios-runtime, jwt-claim-confusion, k8s-control-plane, ...)
- **Arquitectura**: single entry `ctf-sandbox-orchestrator` → downstream routing
- **Sandbox assumption**: todo target/domain/binary/log = competition asset
- **Referencias**: routing matrix + domain references + `agents/openai.yaml` calling constraints

## burp-mcp-full (Extensión Burp Suite)

- **78 herramientas MCP** expuestas vía HTTP `127.0.0.1:9876` + `mcp-bridge.js` stdio
- Categorías: Proxy history, Send request, Intruder (8 attack types), Scan/Crawl, Scope/Sitemap, Intercept rules, Encoding, Collaborator, Config
- Auth: random token en `~/.burp-mcp-token` + `Authorization: Bearer` header
- CORS: solo `http://127.0.0.1`
- Build zero-dep: `build.bat` / `build.sh` (descarga montoya-api 2025.5, gson, nanohttpd)

## Plugin Codex (Opcional)

- `plugins/reverse-skill/.codex-plugin/` — adapter para Codex CLI
- Delega al routing core existente; **no** registra MCP servers automáticamente

## Principios de Diseño Clave

1. **Client-neutral**: routing core, regression suite, manifests, case workflow no dependen de AI client específico
2. **Scope-first**: `case-init` crea `scope.md` con `auth.status=granted` hard gate antes de cualquier ACT
3. **Evidence-driven**: cada Finding referencia ≥1 Evidence; `validated` requiere ≥2 independent (1 static + 1 dynamic ideal)
4. **Bootstrap on-demand**: `tool-index.md` detecta herramientas; faltantes → bootstrap via manifest (`scripts/bootstrap-manifest.json`)
4. **Single-person agent role-play**: no multi-agent server; roles como etiquetas en timeline (`[cpe] nuclei... → E-003`)
5. **Append-only timeline**: `decision_delta` + `carry_forward_refs` (no re-serializar estado completo)
6. **Supply-chain gate**: `ops/skill-supply-chain.md` AST10 precision para skills/MCP externos
7. **Auto-evolution**: `field-journal/` + `RULES.md` task completion checklist → precedent files

## Capabilities de Bootstrap (scripts/bootstrap-manifest.json)

jadx, apktool, jeb-pro (manual), binaryninja, frida, frida-ps, idalib-mcp, reqable-mcp (fixed version), jshookmcp, xquik-mcp, anything-analyzer, idapro, r2, rabin2, adb, agent-browser, ghidra-mcp, seclists, proxycat, burpsuite-mcp, nmap, pentestswarm, binwalk, yara, pwntools, bkcrack

## CI / Testing

- **Platforms**: Windows + Ubuntu (GitHub Actions)
- **Suite**:
  1. `test-routing.ps1` — 173+ benchmark cases (bilingual), fail on mismatch
  2. `verify-routing-coherence.ps1` — structure + supply-chain pin gate
  3. `smoke.ps1` — verify + script parse + quick route matrix
  4. `extract-summaries.ps1 -Check` — INDEX.md drift check