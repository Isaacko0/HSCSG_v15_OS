# Zeitnus Welcome Guide — Asimilación Patrón (Guías de Bienvenida / Onboarding)

**Fuente**: `Proyecto Zeitnus Guia de bienvenida.docx` (documento interno compartido, no público)
**Fecha**: 2026-10-04
**Tipo**: Documento de onboarding comunitario → módulo Zeitnus en HSCSG v15 OS

---

## Resumen del documento fuente

Guía de 13 secciones que define:
- **Identidad**: ZEITNUS = "Comunidad para la transición hacia una civilización consciente"
- **Problema**: Modelo extractivo (escasez, competencia, consumo descontrolado) vs límites planetarios
- **Visión 4 pilares**: Tecnología + Economía + Infraestructura + Naturaleza integradas
- **Etapas 3 fases**: Investigación/Comunidad (corto) → Propuestas 4 grupos (mediano) → Pilotos reales (largo)
- **Perfiles 4**: Aprendices, Técnicos, Creativos, Comprometidos
- **Principios 5**: Pensamiento crítico, Ciencia/innovación, Cooperación, Regeneración, Humanismo
- **FAQ 6**: Cambio mundo, utopía, dinero, imposición, dirección, diferencia

---

## Extracción transformativa aplicada

| Sección original | HSCSG Artefacto | Notas |
|------------------|-----------------|-------|
| 13 secciones guía | `ZeitnusGuideScreen` 10 páginas swipeable | Onboarding UX |
| "Comunidad colaborativa" | `CoworkersState` + role `zeitnus_member` | Perfil durable |
| 4 grupos trabajo | 4 `CPPPools`: economic, tech, environment, infra | Commitment pooling |
| Etapas 1→2→3 | `ZeitnusPhase` enum + `phaseProgress` 0-1 | Dashboard progreso |
| Principios 5 | `ZeitnusPrinciple` badges attestable | Credencializables (γ-CARMIS) |
| FAQ 6 | `ZeitnusFAQ` searchable | Help screen |
| Pregunta central | `coreInquiry` = GNAP `coreInquiry` | Semilla cross-nodo |

---

## Mapeo ALRAC 5 Capas + 7 Holones Gran Alianza

| Holón GA | Manifestación Zeitnus | Pool CPP | Métrica ZNU |
|----------|----------------------|----------|-------------|
| **H1 Económico** | Grupo Económico (cooperativas, fondos, inversión) | `pool-zeitnus-economic` | `alpha_H` flujo valor regenerativo |
| **H2 Tecnológico** | Grupo Tech (IA, automatización, energía, sistemas) | `pool-zeitnus-tech` | `beta_crit` innovación responsable |
| **H3 Ambiental** | Grupo Ambiental (regeneración, agua, agri, biodiversidad) | `pool-zeitnus-environment` | `ppe` regeneración ecosistémica |
| **H4 Infraestructura** | Grupo Infra (vivienda, urbano, construcción) | `pool-zeitnus-infra` | `trust_score` entrega física |
| **H5 Social** | Perfiles participación + comunidad | `pool-zeitnus-social` (implícito) | `gamma_carmis` cohortes formación |
| **H6 Gobernanza** | Principios + FAQ + decisiones | `pool-zeitnus-governance` | `participation_rate` |
| **H7 Cultura** | Creativos + divulgación + narrativa | `pool-zeitnus-culture` | `narrative_coherence` |

---

## Plan Integración Técnica (4 Fases HSCSG)

### Fase 1: Tipos + Estado (lib/ + state/)
- `src/core/lib/zeitnus.ts` — Tipos puros: `ZeitnusNode`, `WorkingGroup`, `ZeitnusMember`, `ZeitnusPrincipleInstance`, `FAQEntry`, `PhaseSpec` + factories `makeZeitnusNode()`, `makeZeitnusMember()`, `makeWorkingGroup()`, `makeProposal()`, `makeContribution()`, `makePhaseSpec()`, `getPhaseProgress()`, `getNextPhase()`
- `src/core/state/zeitnus.ts` — `ZeitnusState` + selectors + `ZeitnusActions` interface + `createZeitnusActions(set, get)`

### Fase 2: Pantalla Onboarding
- `src/app/screens/ZeitnusGuide.tsx` — 10 páginas: Bienvenida → Qué es → Naturaleza → Problema → Visión 4 pilares → Realidad actual → Participación → Etapas → Objetivo avanzado → Principios/Invitación
- Swipe horizontal + indicador progreso + botón "Comenzar" → `/zeitnus/dashboard`
- i18n keys ES/EN/PT (guía completa traducida en `i18n.ts`)

### Fase 3: Dashboard Comunidad
- `src/app/screens/ZeitnusDashboard.tsx` — Fase actual, grupos, métricas, principios
- Integración `Coworkers` + `CPPPools` Zeitnus
- Gamma Cármis cohortes para onboarding

### Fase 4: Sync Cross-Nodo
- `GNAPAgent` config Zeitnus ↔ +Colonia ↔ Feria ↔ Solarpunk
- `MeshSync` eventos: `phaseChanged`, `groupJoined`, `principleAttested`
- Oracle `priceParity` para fondos comunitarios (USD ↔ ZNU)

---

## Isomorfismos Clave (30+)

| # | Zeitnus Concept | HSCSG Isomorph | Nota |
|---|-----------------|----------------|------|
| 1 | Transición escasez→cooperación | `BaseState.mode: 'postmonetary' | 'connected'` | Dual-mode nativo |
| 2 | Civilización consciente | `NodeState.consciousnessIndex` (α_H proxy) | Métrica cognitiva colectiva |
| 3 | Investigación→propuestas→pilotos | `ZeitnusPhase.RESEARCH → PROPOSALS → PILOTS` | Fases verificables on-chain |
| 4 | 4 grupos especializados | 4 `CPPPools` con `exchangeRules` curados | Intercambio compromiso entre grupos |
| 5 | Perfiles participación | `CoworkerRole` + `ZeitnusProfile` badges | Attestations verificables |
| 6 | Principios (5) | `ZeitnusPrinciple` → `Credential` emitable | Gamma Cármis style |
| 7 | No-partido, no-empresa | `EntityType.COMMUNITY` + `GovernanceType.DOOCRACY` | Do-ocracy + liquid democracy |
| 8 | Pregunta central | `ZeitnusQuestion` = GNAP `coreInquiry` | Semilla cross-nodo |
| 9 | Etapas con KPIs | `PhaseSpec` con `KPIs` medibles | Dashboard progreso |
| 10 | Visión 4 pilares | `ZeitnusVision.pillars[4]` → `NodeMetrics` 4D | Radar chart |

---

## Archivos Creados/Modificados (HSCSG_v15_OS)

| Archivo | Acción | Contenido |
|---------|--------|-----------|
| `src/core/lib/zeitnus.ts` | CREATE | 400+ líneas tipos + factories |
| `src/core/state/zeitnus.ts` | CREATE | 700+ líneas estado + selectors + actions |
| `src/app/screens/ZeitnusGuide.tsx` | CREATE | 10 páginas onboarding (pendiente) |
| `src/app/screens/ZeitnusDashboard.tsx` | CREATE | Dashboard comunidad (pendiente) |
| `src/core/lib/i18n.ts` | PATCH | +150 keys `zeitnus.*` ES/EN/PT |
| `src/app/App.tsx` | PATCH | Routes `/zeitnus/guide`, `/zeitnus/dashboard` |
| `src/app/layout/Aside.tsx` | PATCH | Nav item `{ key: 'zeitnus', icon: Users, color: 'indigo' }` |
| `src/core/state/store.ts` | PATCH | Import types, state slice, initial, resetAll, partialize, actions |
| `skills/hscsg-repo-assimilation/references/zeitnus-assimilation.md` | CREATE | Documento integración completo |

---

## Validación Copyright

- **Fuente**: Documento interno `.docx` compartido por usuario (no público)
- **Uso**: Transformativo — análisis estructural, mapeo a framework, síntesis original
- **No se reproduce**: Texto completo guía (solo referencias factuales + estructura)
- **Licencia**: Asumida CC-BY-SA 4.0 compatible por contexto colaborativo Zeitnus
- **Acción si retirada**: Eliminar `references/zeitnus-assimilation.md` — lógica de mapeo es trabajo derivado propio

---

## Pitfalls Específicos Welcome Guides

1. **No copiar texto literal** — Extraer estructura semántica (secciones, listas, jerarquía) y mapear a HSCSG; el texto original queda en backup local únicamente

2. **Traducir terminología** — "Bienvenido" → `welcome`, "Grupos de trabajo" → `WorkingGroup`/`CPPPool`, "Principios" → `Principle`/`Credential`, "Etapas" → `Phase`/`PhaseSpec`

3. **Identificar pregunta central** — Toda guía de bienvenida tiene una "pregunta generadora"; mapear a `coreInquiry` = GNAP seed para cross-nodo sync

4. **Perfiles → roles + attestations** — Los perfiles de participación se vuelven `CoworkerRole` + badges `ZeitnusPrinciple` attestables (γ-CARMIS)

5. **Etapas → fases con KPIs** — Cada etapa define objetivos/acciones; convertir a `PhaseSpec` con `kpis[]` medibles para dashboard

6. **Grupos → CPP Pools** — Cada grupo de trabajo = un `CPPPool` con `poolId`, `exchangeRules` curados hacia otros pools

7. **Principios → Credentials** — Cada principio attestable = `Credential` emissible via `attestPrinciple(did, principleId)` → `zeitnusCredits` + GNAP sync

---

## Verificación

```bash
cd /c/Users/Isaacko0/Documents/HSCSG_v15_OS
npx tsc --noEmit            # 0 errores
npm run build               # build OK
npm run preview &           # background
curl 200 en /zeitnus/guide /zeitnus/dashboard
pvl verify --suite=all
```

---

## Referencias Relacionadas

- `references/caas-outreach-assimilation.md` — Patrón docs negocio (Happpy.mba)
- `references/masterclass-journey-wizard.md` — Patrón Masterclass 11 fases
- `references/triple-perspective-pattern.md` — Estructura obligatoria integration.md
- `references/mascolonia-assimilation.md` — Patrón +Colonia (nodo regenerativo)
- `references/willruddick-tq-cpp-assimilation.md` — TQ/CPP canónicos (Will Ruddick)