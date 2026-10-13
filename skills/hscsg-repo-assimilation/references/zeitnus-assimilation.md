# Zeitnus Welcome Guide — HSCSG v15 OS Assimilation

**Fuente:** `Proyecto Zeitnus Guia de bienvenida.docx` (240 líneas, 15KB)
**Fecha asimilación:** 2026-10-04
**Método:** Extracción transformativa → mapeo triple-perspectiva (Usuario/LLM/HSCSG+CaaS) → plan integración técnica

---

## 1. Perfil Canónico Zeitnus (Extracción Factual)

| Dimensión | Detalle |
|-----------|---------|
| **Nombre** | ZEITNUS — "Comunidad para la transición hacia una civilización consciente" |
| **Naturaleza** | Comunidad colaborativa de investigación, reflexión y desarrollo de propuestas |
| **No es** | Partido político, empresa tradicional, solución terminada |
| **Problema central** | Modelo extractivo (escasez, competencia, consumo descontrolado) vs límites planetarios |
| **Visión largo plazo** | Comunidades sostenibles integrando: Tecnología (IA, automatización, energía) + Economía (cooperativa, fondos comunitarios, inversión regenerativa) + Infraestructura (vivienda eficiente, ciudades bajo impacto, circularidad) + Naturaleza (restauración, agua, bosque, biodiversidad) |
| **Etapas** | 1. Construcción comunidad (corto) → 2. Desarrollo propuestas 4 grupos (mediano) → 3. Proyectos piloto reales (largo) |
| **Perfiles participación** | Aprendices, Técnicos (ing/eco/arq/agr/tech/comm/inv), Creativos (diseño/divulgación/contenidos), Comprometidos (construcción comunidad) |
| **Principios** | Pensamiento crítico, Ciencia/innovación, Cooperación, Regeneración, Humanismo |

---

## 2. Mapeo Triple-Perspectiva HSCSG

### 2.1 Perspectiva Usuario (Qué ve/vive un integrante)
| Concepto Zeitnus | Traducción HSCSG | Componente App |
|------------------|------------------|----------------|
| Guía bienvenida 13 secciones | `ZeitnusGuideScreen` | Pantalla onboarding 10 páginas |
| "Comunidad colaborativa" | `CoworkersState` + roles `zeitnus_member` | Coworkers tab + perfil |
| 4 grupos especializados | `ZeitnusWorkingGroup` (Económico, Tech, Ambiental, Infra) | Governance tab + grupos |
| Etapas 1→2→3 | `ZeitnusPhase` enum + progreso `phaseProgress` | Dashboard fase actual |
| Principios 5 | `ZeitnusPrinciple` badges verificables | Profile + attestations |
| Preguntas frecuentes | `ZeitnusFAQ` searchable | Help screen |

### 2.2 Perspectiva LLM-Asimilar (Estructura semántica reutilizable)
```
ZeitnusCore = {
  identity: { name, tagline, nature, not },
  problem: { fromModel, toModel, centralQuestion },
  vision: { technology, economy, infrastructure, nature },
  phases: Phase[],
  workingGroups: WorkingGroupSpec[],
  participationProfiles: Profile[],
  principles: Principle[],
  faq: FAQEntry[],
  invitation: { question, stance }
}
```

### 2.3 Perspectiva HSCSG+CaaS (Integración sistémica)
| Capa ALRAC | Zeitnus → HSCSG Mapping |
|------------|-------------------------|
| **Capa 1 TQ** | Energía comunitaria → `TQSystem` cuentas por distrito (ya en +Colonia) |
| **Capa 2 CPP** | 4 grupos trabajo → `CPPPools`: `pool-zeitnus-economic`, `pool-zeitnus-tech`, `pool-zeitnus-environment`, `pool-zeitnus-infra` |
| **Capa 3 Entidad** | Comunidad no-incorporada → `ZeitnusEntity` (Ala Este SAS pattern) |
| **Capa 4 ZNU** | Fondos comunitarios/inversión regenerativa → `ZNUVesting` + `HousingLoan` (canasta tierra/energía) |
| **Capa 5 GNAP** | Sync con nodos hermanos (+Colonia, Feria, Solarpunk) → `GNAPAgent` |

---

## 3. Isomorfismos Clave (30+)

| # | Zeitnus Concept | HSCSG Isomorph | Nota |
|---|-----------------|----------------|------|
| 1 | Transición escasez→cooperación | `BaseState.mode: 'postmonetary' \| 'connected'` | Dual-mode nativo |
| 2 | Civilización consciente | `NodeState.consciousnessIndex` (α_H proxy) | Métrica cognitiva colectiva |
| 3 | Investigación→propuestas→pilotos | `ZeitnusPhase.RESEARCH → PROPOSALS → PILOTS` | Fases verificables on-chain |
| 4 | 4 grupos especializados | 4 `CPPPools` con `exchangeRules` curados | Intercambio compromiso entre grupos |
| 5 | Perfiles participación | `CoworkerRole` + `ZeitnusProfile` badges | Attestations verificables |
| 6 | Principios (5) | `ZeitnusPrinciple` → `Credential` emitable | Gamma Cármis style |
| 7 | No-partido, no-empresa | `EntityType.COMMUNITY` + `GovernanceType.DOOCRACY` | Do-ocracy + liquid democracy |
| 8 | Pregunta central | `ZeitnusQuestion` = GNAP `coreInquiry` | Semilla consulta cross-nodo |
| 9 | Etapas con objetivos/acciones | `PhaseSpec` con `KPIs` medibles | Dashboard progreso |
| 10 | Visión integrada 4 pilares | `ZeitnusVision.pillars[4]` → `NodeMetrics` 4D | Radar chart en pantalla |

---

## 4. Mapeo ALRAC 5 Capas + 7 Holones Gran Alianza

| Holón GA | Zeitnus Manifestación | Pool CPP | Métrica ZNU |
|----------|----------------------|----------|-------------|
| **H1 Económico** | Grupo Económico (cooperativas, fondos, inversión) | `pool-zeitnus-economic` | `alpha_H` flujo valor regenerativo |
| **H2 Tecnológico** | Grupo Tech (IA, automatización, energía, sistemas) | `pool-zeitnus-tech` | `beta_crit` innovación responsable |
| **H3 Ambiental** | Grupo Ambiental (regeneración, agua, agri, biodiversidad) | `pool-zeitnus-environment` | `ppe` regeneración ecosistémica |
| **H4 Infraestructura** | Grupo Infra (vivienda, urbano, construcción) | `pool-zeitnus-infra` | `trust_score` entrega física |
| **H5 Social** | Perfiles participación + comunidad | `pool-zeitnus-social` (implícito) | `gamma_carmis` cohortes formación |
| **H6 Gobernanza** | Principios + FAQ + toma decisiones | `pool-zeitnus-governance` | `participation_rate` |
| **H7 Cultura** | Creativos + divulgación + narrativa | `pool-zeitnus-culture` | `narrative_coherence` |

---

## 5. Plan Integración Técnica (4 Fases)

### Fase 1: Tipos + Estado (Semana 1)
- [ ] `src/core/lib/zeitnus.ts` — Tipos puros + factories
- [ ] `src/core/state/zeitnus.ts` — Estado + selectors + actions
- [ ] Integración `store.ts` + `partialize` persist

### Fase 2: Pantalla Onboarding (Semana 2)
- [ ] `src/app/screens/ZeitnusGuide.tsx` — 10 páginas swipeable
- [ ] i18n keys ES/EN/PT (guía completa traducida)
- [ ] Routing `/zeitnus/guide` + nav item

### Fase 3: Dashboard Comunidad (Semana 3)
- [ ] `src/app/screens/ZeitnusDashboard.tsx` — Fase actual, grupos, métricas, principios
- [ ] Integración `Coworkers` + `CPPPools` Zeitnus
- [ ] Gamma Cármis cohortes para onboarding

### Fase 4: Sync Cross-Nodo (Semana 4)
- [ ] `GNAPAgent` config Zeitnus ↔ +Colonia ↔ Feria ↔ Solarpunk
- [ ] `MeshSync` eventos: `phaseChanged`, `groupJoined`, `principleAttested`
- [ ] Oracle `priceParity` para fondos comunitarios (USD ↔ ZNU)

---

## 6. Especificación Técnica Detallada

### 6.1 Tipos Core (`src/core/lib/zeitnus.ts`)
```typescript
type ZeitnusPhase = 'research' | 'proposals' | 'pilots';
type WorkingGroupId = 'economic' | 'tech' | 'environment' | 'infra';
type ParticipationProfile = 'learner' | 'technical' | 'creative' | 'committed';

interface ZeitnusNode {
  did: DID;
  name: string;
  tagline: string;
  phase: ZeitnusPhase;
  phaseProgress: number; // 0-1
  workingGroups: Record<WorkingGroupId, WorkingGroup>;
  principles: ZeitnusPrinciple[];
  members: Record<DID, ZeitnusMember>;
  coreInquiry: string; // "¿Qué tipo de civilización queremos construir?"
}

interface WorkingGroup {
  id: WorkingGroupId;
  name: string;
  description: string;
  focusAreas: string[];
  poolId: PoolId; // CPP pool vinculado
  members: DID[];
  proposals: ProposalRef[];
  metrics: GroupMetrics;
}

interface ZeitnusMember {
  did: DID;
  profiles: ParticipationProfile[];
  joinedAt: Timestamp;
  principlesAttested: string[]; // principle IDs
  groupMemberships: WorkingGroupId[];
  zeitnusCredits: number; // reputación interna
}

interface ZeitnusPrinciple {
  id: string;
  name: string;
  description: string;
  pillar: 'critical' | 'science' | 'cooperation' | 'regeneration' | 'humanism';
  attestable: boolean; // se puede credencializar
}
```

### 6.2 Estado Store (`src/core/state/zeitnus.ts`)
```typescript
interface ZeitnusState {
  node: ZeitnusNode | null;
  currentUser: ZeitnusMember | null;
  phase: ZeitnusPhase;
  phaseProgress: number;
  workingGroups: Record<WorkingGroupId, WorkingGroup>;
  principles: ZeitnusPrinciple[];
  faq: FAQEntry[];
  // Actions
  initializeNode: () => void;
  advancePhase: (phase: ZeitnusPhase) => void;
  joinWorkingGroup: (did: DID, groupId: WorkingGroupId) => void;
  leaveWorkingGroup: (did: DID, groupId: WorkingGroupId) => void;
  createProposal: (groupId: WorkingGroupId, proposal: Proposal) => void;
  voteProposal: (proposalId: string, vote: 'yes' | 'no' | 'abstain') => void;
  attestPrinciple: (did: DID, principleId: string) => void;
  updatePhaseProgress: (progress: number) => void;
  recalculateMetrics: () => void;
}
```

### 6.3 Pantalla Guía (`src/app/screens/ZeitnusGuide.tsx`)
- 10 páginas: Bienvenida → Qué es → Naturaleza → Problema → Visión 4 pilares → Realidad actual → Participación → Etapas → Objetivo avanzado → Principios/Invitación
- Swipe horizontal + indicador progreso + botón "Comenzar" → `/zeitnus/dashboard`

### 6.4 i18n Keys (extracto)
```json
"zeitnus": {
  "welcome": {"es": "Bienvenido a ZEITNUS", "en": "Welcome to ZEITNUS"},
  "tagline": {"es": "Comunidad para la transición hacia una civilización consciente", "en": "Community for transition to a conscious civilization"},
  "coreQuestion": {"es": "¿Podemos utilizar nuestro conocimiento, tecnología y capacidad de cooperación para construir un modelo donde el progreso humano y la regeneración del planeta avancen juntos?", "en": "Can we use our knowledge, technology and cooperation capacity to build a model where human progress and planetary regeneration advance together?"},
  "phases": {"research": {"es": "Investigación y Comunidad", "en": "Research & Community"}, "proposals": {"es": "Desarrollo de Propuestas", "en": "Proposal Development"}, "pilots": {"es": "Proyectos Piloto", "en": "Pilot Projects"}},
  "groups": {"economic": {"es": "Grupo Económico", "en": "Economic Group"}, "tech": {"es": "Grupo Tecnológico", "en": "Tech Group"}, "environment": {"es": "Grupo Ambiental", "en": "Environment Group"}, "infra": {"es": "Grupo Infraestructura", "en": "Infrastructure Group"}},
  "profiles": {"learner": {"es": "Persona interesada en aprender", "en": "Person interested in learning"}, "technical": {"es": "Persona con conocimientos técnicos", "en": "Person with technical knowledge"}, "creative": {"es": "Persona creativa", "en": "Creative person"}, "committed": {"es": "Persona comprometida", "en": "Committed person"}},
  "principles": {"critical": {"es": "Pensamiento crítico", "en": "Critical Thinking"}, "science": {"es": "Ciencia e innovación", "en": "Science & Innovation"}, "cooperation": {"es": "Cooperación", "en": "Cooperation"}, "regeneration": {"es": "Regeneración", "en": "Regeneration"}, "humanism": {"es": "Humanismo", "en": "Humanism"}}
}
```

---

## 7. Sinergias Cross-Proyecto

| Proyecto | Punto Conexión | Mecanismo |
|----------|----------------|-----------|
| **+Colonia** | Grupo Infra ↔ Masterplan 515ha | CPP pool compartido `pool-infra-regenerative` |
| **Feria Conuquera** | Grupo Ambiental ↔ Agroecología 45 colectivos | TQ energy credits ↔ trueque semillas |
| **Solarpunk Utopia** | Grupo Tech ↔ 4 servicios (ValueFlows, Sensorica, etc.) | Mesh sync + GNAP agents |
| **Soulpreneurs** | Perfiles participación ↔ 70k contactos LATAM | Onboarding funnel WhatsApp → Zeitnus |
| **Will Ruddick TQ/CPP** | Capa 1+2 nativas | TQ bounded mutual-credit + CPP commitment pooling |
| **ALRAC/Zeitnus** | Kernel orquestación | `hscsg-sistema-alraico` + `zeitnus-module-integration` |

---

## 8. Archivos a Crear/Modificar

| Archivo | Acción | Prioridad |
|---------|--------|-----------|
| `src/core/lib/zeitnus.ts` | CREATE | 🔴 Crítica |
| `src/core/state/zeitnus.ts` | CREATE | 🔴 Crítica |
| `src/app/screens/ZeitnusGuide.tsx` | CREATE | 🔴 Crítica |
| `src/app/screens/ZeitnusDashboard.tsx` | CREATE | 🟡 Alta |
| `src/core/lib/i18n.ts` | PATCH (+150 keys) | 🔴 Crítica |
| `src/app/App.tsx` | PATCH (routes) | 🔴 Crítica |
| `src/app/layout/Aside.tsx` | PATCH (nav item) | 🔴 Crítica |
| `src/core/state/store.ts` | PATCH (integration) | 🔴 Crítica |
| `skills/hscsg-repo-assimilation/references/zeitnus-assimilation.md` | CREATE | 🟡 Alta |

---

## 9. Validación Copyright

- **Fuente:** Documento interno `.docx` compartido por usuario (no público)
- **Uso:** Transformativo — análisis estructural, mapeo a framework, síntesis original
- **No se reproduce:** Texto completo guía (solo referencias factuales + estructura)
- **Licencia:** Asumida CC-BY-SA 4.0 compatible por contexto colaborativo Zeitnus
- **Acción:** Si Zeitnus solicita retirada, eliminar `references/zeitnus-assimilation.md` — lógica de mapeo es trabajo derivado propio

---

## 10. Próximos Pasos Inmediatos

1. **Crear `zeitnus.ts` tipos + estado** (patrón `colonya.ts`)
2. **Integrar en `store.ts`** (imports, state, initial, actions, persist)
3. **Pantalla `ZeitnusGuide.tsx`** (10 páginas, i18n, nav)
4. **Commit + push** a `Isaacko0/HSCSG_v15_OS`
5. **Guardar en skill** `hscsg-repo-assimilation/references/zeitnus-assimilation.md`

---

*Documento generado por asimilación HSCSG v15 OS — transformativo, no reproductivo.*