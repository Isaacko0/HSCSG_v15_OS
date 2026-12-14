---
spec: alrac-9-fronteras
version: 1.0.0
layer: 0
credoSet: C_EBR_Planetary
harmony: 0.87
kappa: 0.50
transducesFrom:
  - source: "EBR Teoría Completa — 9 Fronteras Planetarias (Rockström et al. 2009, Cap 2.7)"
    functor: "F_EBR_Planetary"
  - source: "HSCSG v15 OS — boundaries.ts + credoSet.kappa + γ-CARMIS"
    functor: "F_HSCSG_Planetary"
  - source: "Stockholm Resilience Centre — Planetary Boundaries Framework"
    functor: "F_SRC_Planetary"
transducesTo:
  - target: "src/core/lib/boundaries.ts (planetary deny rules)"
    functor: "F_Planetary_Boundaries"
  - target: "src/core/lib/credoSet.ts (κ per 𝕮 recurso)"
    functor: "F_Planetary_Kappa"
  - target: "capa-1-contable-fisica/cergio/planetary-monitor.ts"
    functor: "F_Planetary_Monitor"
  - target: "capa-4-gobernanza-transversal/planetary-arbiter.ts"
    functor: "F_Planetary_Arbiter"
  - target: "openspec/specs/alrac-ebr-inventory.md (feeds)"
    functor: "F_Planetary_Inventory"
  - target: "openspec/specs/alrac-ebr-circular.md (constrains)"
    functor: "F_Planetary_Circular"
verification:
  mental: "typescript types compile + 9 boundaries as κ per 𝕮 + boundaries.ts deny rules + no circular deps"
  simulation: "fast-check: boundary crossing → γ-CARMIS trigger → reconfig (1000+ scenarios × 9 boundaries)"
  laboratory: "deploy 3 nodos: cada nodo reporta KPIs 9 fronteras reales + triaxial passed"
antiRules:
  - "FCP: no 'boundaries as suggestions' — κ = HARD LIMIT (boundaries.ts deny), no warning"
  - "TAD: no delayed boundary monitoring — γ-CARMIS tick 1000ms checkea TODAS las fronteras"
  - "HD: no copiar 'Rockström' sin funtor — transduce via F_PLANETARY_KAPPA + F_PLANETARY_BOUNDARIES"
  - "L1: no punto ciego en fronteras locales — cada nodo DECLARA incapacidadDeclarada[] por frontera"
  - "L5: no PI violation — módulo planetary DECLARA incapacidadDeclarada[] (medición incierta)"
  - "L9: no ΣPᵢ > κ sin reconfig — γ-CARMIS federado monitorea Σ fronteras globales"
---

# ALRAC-9-Fronteras: Límites Planetarios como κ Hard-Coded + γ-CARMIS

## Propósito
Operacionalizar las **9 Fronteras Planetarias** (Rockström et al. 2009, actualizadas 2023) como **umbrales críticos κ por 𝕮 recurso** en HSCSG: hard-coded en `boundaries.ts`, monitoreadas por `γ-CARMIS` cada tick (1000ms), con `triaxial-arbiter` para gobernanza y `planetary-arbiter` para reconfiguración automática.

## 𝕮 Planetary Boundaries (CredoSet)
```typescript
interface PlanetaryCredoSet {
  id: "C_EBR_Planetary";
  observer: "Consorcio Alrac (Federación) + Stockholm Resilience Centre (referencia)";
  domain: "Límites biofísicos planetarios — κ hard constraints (Transversal Capa 0/1/4)";
  elements: [
    "ClimateChange: CO₂ < 350 ppm / RF < 1.0 W/m² (actual ~425 ppm / 2.7 W/m²) → EXCEEDED",
    "BiosphereIntegrity: Extinction rate < 10 E/MSY / BII > 90% (actual 100-1000x / ~84%) → EXCEEDED",
    "LandSystemChange: Forest cover > 75% original (actual ~62%) → EXCEEDED",
    "FreshwaterUse: Blue water < 4000 km³/yr (actual ~2600 km³) → SAFE (but regional stress)",
    "BiogeochemicalFlows_N: N fixation < 62 Tg/yr (actual ~150 Tg) → EXCEEDED",
    "BiogeochemicalFlows_P: P flow < 6.2 Tg/yr (actual ~22 Tg) → EXCEEDED",
    "OceanAcidification: Ω_aragonite > 80% (actual ~84%) → SAFE (approaching)",
    "StratosphericOzone: O₃ > 276 DU (actual ~280 DU) → SAFE (recovering)",
    "AtmosphericAerosols: Regional boundaries (not quantified globally) → UNKNOWN",
    "NovelEntities: >350k synthetic chemicals (no boundary quantified) → UNKNOWN",
    "κPerCredoSet: cada 𝕮 recurso tiene kappa = frontera planetaria relevante",
    "γCARMISMonitoring: tick 1000ms checkea TODAS fronteras → overload si EXCEEDED"
  ];
  harmony: 0.87;
  kappa: 0.50;  // κ global Consorcio: si >0.5 fronteras EXCEEDED → reconfig federada
  incapacidadDeclarada: [
    "Datos globales agregados — resolución espacial/temporal limitada",
    "Fronteras 8-9 (Aerosoles, Novel Entities) no cuantificadas globalmente",
    "Interacciones entre fronteras no lineales (ej: Climate × Biosphere)",
    "Umbrales 'safe' vs 'caution' vs 'exceeded' tienen incertidumbre científica",
    "Downscaling global → local/nodo introduce error de representación"
  ];
  relations: [
    { to: "C_EBR_Inventory", type: "constrains", strength: 0.95 },
    { to: "C_EBR_Circular", type: "constrains", strength: 0.95 },
    { to: "C_EBR_Allocation", type: "constrains", strength: 0.9 },
    { to: "C_Gamma_Carmis_Federated", type: "triggers", strength: 1.0 },
    { to: "C_Planetary_Arbiter", type: "governs", strength: 0.9 }
  ];
}
```

## 9 Fronteras → κ per 𝕮 (Mapeo Operativo)

| # | Frontera | Variable Crítica | Límite Seguro (κ) | Actual 2024 | Estado | 𝕮 Recursos Afectados |
|---|----------|------------------|-------------------|-------------|--------|---------------------|
| 1 | **Cambio Climático** | CO₂ ppm / Radiative Forcing | 350 ppm / 1.0 W/m² | 425 ppm / 2.7 W/m² | 🔴 EXCEEDED | energy_solar, energy_wind, air_co2, all |
| 2 | **Integridad Biosfera** | Extinction rate (E/MSY) / BII | <10 / >90% | 100-1000x / ~84% | 🔴 EXCEEDED | biodiversity_index, land_use, soil_* |
| 3 | **Cambio Sistema Tierra** | Forest cover % original | >75% | ~62% | 🔴 EXCEEDED | land_use, soil_organic, water_green |
| 4 | **Agua Dulce** | Blue water consumption km³/yr | <4000 | ~2600 | 🟢 SAFE* | water_blue, water_green, water_grey |
| 5 | **Flujos Biogeoquímicos N** | N fixation Tg/yr | <62 | ~150 | 🔴 EXCEEDED | soil_nutrients, waste_chemical, air_nox |
| 6 | **Flujos Biogeoquímicos P** | P flow to oceans Tg/yr | <6.2 | ~22 | 🔴 EXCEEDED | soil_nutrients, water_grey, waste_chemical |
| 7 | **Acidificación Oceánica** | Ω_aragonite saturation | >80% | ~84% | 🟡 CAUTION | (indirecto via CO₂) |
| 8 | **Ozono Estratosférico** | O₃ Dobson Units | >276 | ~280 | 🟢 SAFE | (recuperándose) |
| 9 | **Aerosoles Atmosféricos** | AOD regional | No cuantificado | Variable | ⚪ UNKNOWN | air_particulates, health |
| 10 | **Entidades Novedosas** | Chemicals count / impact | No cuantificado | >350k | ⚪ UNKNOWN | waste_hazardous, chemical_pollution |

*SAFE global pero estrés regional severo (cuencas específicas).

## κ per 𝕮 Recurso (Implementación en credoSet.ts)

```typescript
// Cada 𝕮 recurso/hereda kappa de su frontera planetaria dominante
const PLANETARY_KAPPA_MAP: Record<ResourceType, number> = {
  // Clima (Frontera 1) — κ = 0.35 (ya exceeded, margen crítico)
  'energy_solar': 0.35,
  'energy_wind': 0.35,
  'air_co2': 0.35,
  
  // Biosfera (Frontera 2) — κ = 0.30 (colapso biodiversidad)
  'biodiversity_index': 0.30,
  'soil_organic': 0.35,
  'soil_nutrients': 0.40,
  
  // Tierra (Frontera 3) — κ = 0.40 (deforestación)
  'land_use': 0.40,
  'soil_moisture': 0.45,
  
  // Agua (Frontera 4) — κ = 0.60 (safe global, pero regional variable)
  'water_blue': 0.60,
  'water_green': 0.55,
  'water_grey': 0.50,
  
  // Nitrógeno (Frontera 5) — κ = 0.35 (excedido 2.4x)
  'air_nox': 0.35,
  'soil_nutrients': 0.40,  // también N
  
  // Fósforo (Frontera 6) — κ = 0.30 (excedido 3.5x)
  'waste_chemical': 0.30,
  
  // Océano (Frontera 7) — κ = 0.55 (caution)
  // (indirecto via CO₂)
  
  // Ozono (Frontera 8) — κ = 0.70 (safe)
  // Aerosoles (Frontera 9) — κ = 0.50 (unknown)
  'air_particulates': 0.50,
  
  // Novel Entities (Frontera 10) — κ = 0.25 (unknown, precautionary)
  'waste_hazardous': 0.25,
  'waste_recyclable': 0.45,
  'waste_organic': 0.55,
  
  // Default para recursos no mapeados
  'default': 0.50
} as const;

// En credoSet.ts registro:
function registerPlanetaryKappa(credoSet: CredoSet): void {
  credoSet.kappa = PLANETARY_KAPPA_MAP[credoSet.domain as ResourceType] ?? 0.50;
  credoSet.planetaryBoundary = getBoundaryForResource(credoSet.domain);
}
```

## Boundaries.ts Deny Rules (Hard-Coded)

```typescript
// boundaries.ts — PLANETARY DENY RULES (Ley I: No dañar base material)
export const PLANETARY_DENY_RULES = [
  {
    id: 'planetary-climate',
    check: (state: AppState) => {
      const co2 = state.inventory?.find(r => r.type === 'air_co2');
      return co2 && co2.planetaryBoundary.status === 'exceeded';
    },
    message: 'PLANETARY BOUNDARY VIOLATION: Climate Change (CO₂ > 350 ppm)',
    severity: 'critical',
    layer: 0  // Capa 0 - Epistémica (afecta TODO)
  },
  {
    id: 'planetary-biosphere',
    check: (state: AppState) => {
      const bio = state.inventory?.find(r => r.type === 'biodiversity_index');
      return bio && bio.planetaryBoundary.status === 'exceeded';
    },
    message: 'PLANETARY BOUNDARY VIOLATION: Biosphere Integrity (Extinction > 10 E/MSY)',
    severity: 'critical',
    layer: 0
  },
  {
    id: 'planetary-land',
    check: (state: AppState) => {
      const land = state.inventory?.find(r => r.type === 'land_use');
      return land && land.planetaryBoundary.status === 'exceeded';
    },
    message: 'PLANETARY BOUNDARY VIOLATION: Land System Change (Forest < 75%)',
    severity: 'critical',
    layer: 1
  },
  {
    id: 'planetary-nitrogen',
    check: (state: AppState) => {
      const n = state.inventory?.find(r => r.type === 'air_nox' || r.type === 'soil_nutrients');
      return n && n.planetaryBoundary.status === 'exceeded';
    },
    message: 'PLANETARY BOUNDARY VIOLATION: Nitrogen Cycle (N fixation > 62 Tg/yr)',
    severity: 'critical',
    layer: 1
  },
  {
    id: 'planetary-phosphorus',
    check: (state: AppState) => {
      const p = state.inventory?.find(r => r.type === 'waste_chemical');
      return p && p.planetaryBoundary.status === 'exceeded';
    },
    message: 'PLANETARY BOUNDARY VIOLATION: Phosphorus Cycle (P flow > 6.2 Tg/yr)',
    severity: 'critical',
    layer: 1
  }
  // Fronteras 7,8 SAFE — solo monitoring
  // Fronteras 9,10 UNKNOWN — precautionary κ low
] as const;

// En boundaries.ts deny array:
deny: [
  // ... existentes + Daly ...
  "planetary-climate",
  "planetary-biosphere",
  "planetary-land",
  "planetary-nitrogen",
  "planetary-phosphorus"
]
```

## γ-CARMIS Monitoring (Tick 1000ms)

```typescript
// En loopEngine.ts detectOverloads — planetary monitoring
export function detectPlanetaryOverloads(st: AppState): Overload[] {
  const overloads: Overload[] = [];
  const inventory = st.inventory || [];
  
  // Check cada frontera cada tick
  for (const resource of inventory) {
    const pb = resource.planetaryBoundary;
    if (!pb) continue;
    
    const kappa = PLANETARY_KAPPA_MAP[resource.type] || 0.50;
    const alphaH = pb.currentValue / pb.boundaryLimit; // ratio actual/límite
    
    if (pb.status === 'exceeded') {
      overloads.push({
        module: `planetary-${pb.boundaryId}`,
        kappa,
        alphaH,
        trigger: 'planetary-boundary-exceeded',
        resourceId: resource.resourceId,
        boundaryId: pb.boundaryId
      });
    } else if (pb.status === 'caution' && alphaH > 0.9) {
      overloads.push({
        module: `planetary-${pb.boundaryId}`,
        kappa,
        alphaH,
        trigger: 'planetary-boundary-caution',
        resourceId: resource.resourceId,
        boundaryId: pb.boundaryId
      });
    }
  }
  
  return overloads;
}

// En runAlraicoTick — planetary overloads PRIMERO (antes de loops reparación)
export function runAlraicoTick(st: AppState) {
  // 1. γ-CARMIS DETECTA — PLANETARY FIRST (Ley I: base material)
  const planetaryOverloads = detectPlanetaryOverloads(st);
  const otherOverloads = detectOverloads(st); // 기존 overloads
  
  const allOverloads = [...planetaryOverloads, ...otherOverloads];
  
  // 2. SI HAY OVERLOAD PLANETARIO → RECONFIG INMEDIATA (no espera)
  if (planetaryOverloads.length > 0) {
    const reconfig = simulateReconfig(planetaryOverloads, st);
    st = applyReconfiguration(reconfig, st);
    // Log crítico: base material comprometida
    st.gammaCarmis.planetaryTriggered = true;
  }
  
  // 3. Loops reparación normales...
  // ...
}
```

## Planetary Arbiter (Capa 4 - Gobernanza)

```typescript
// capa-4-gobernanza-transversal/planetary-arbiter.ts
interface PlanetaryArbiter {
  // Decisión cuando ≥1 frontera EXCEEDED
  adjudicate(overloads: Overload[], st: AppState): ReconfigurationPlan {
    const planetary = overloads.filter(o => o.trigger === 'planetary-boundary-exceeded');
    if (planetary.length === 0) return { actions: [], priority: 'none', estimatedRecoveryTicks: 0 };
    
    // Prioridad CRÍTICA: base material
    const actions: ReconfigAction[] = [];
    
    for (const p of planetary) {
      switch (p.boundaryId) {
        case 'climate_change':
          actions.push({ type: 'enableLucidez', target: 'global' });
          actions.push({ type: 'spawnSkill', skillName: 'hscsg-climate-mitigation', params: { node: p.resourceId } });
          actions.push({ type: 'reduceExtraction', target: p.resourceId, factor: 0.5 }); // 50% cut
          break;
        case 'biosphere_integrity':
          actions.push({ type: 'spawnSkill', skillName: 'hscsg-biodiversity-restoration', params: { node: p.resourceId } });
          actions.push({ type: 'haltExtraction', target: p.resourceId });
          break;
        case 'land_system_change':
          actions.push({ type: 'spawnSkill', skillName: 'hscsg-reforestation', params: { node: p.resourceId } });
          actions.push({ type: 'reduceExtraction', target: p.resourceId, factor: 0.3 });
          break;
        case 'nitrogen_cycle':
        case 'phosphorus_cycle':
          actions.push({ type: 'spawnSkill', skillName: 'hscsg-nutrient-management', params: { node: p.resourceId } });
          actions.push({ type: 'reduceExtraction', target: p.resourceId, factor: 0.4 });
          break;
      }
    }
    
    return { actions, priority: 'critical', estimatedRecoveryTicks: 1000 }; // ~17 min
  }
}
```

## Verificación Triaxial (Específica Planetaria)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + boundaries.ts deny rules (5 planetary) + κ map + planetary-arbiter.ts | 0 errores, deny rules en array, κ map completo |
| **Simulación** | `fast-check`: 1000 escenarios × 9 fronteras → boundary crossing → γ-CARMIS trigger → reconfig executes | 100% scenarios: trigger fires, reconfig reduces extraction, no false positives |
| **Laboratorio** | Deploy 3 nodos: cada nodo reporta KPIs 9 fronteras (sensores locales + datos globales downscaled) + triaxial passed | Métricas reales: planetary boundaries tracked, γ-CARMIS triggers on exceed, reconfig logged |

**Comando:** `npm run verify:triaxial -- --module=ebr-9-fronteras`

## KPIs Planetarias (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `planetary_boundary_monitoring` | 100% fronteras tracked per nodo | γ-CARMIS logs |
| `exceeded_trigger_latency` | < 1 tick (1000ms) | γ-CARMIS tick logs |
| `reconfig_execution_rate` | 100% planetary overloads → reconfig | gamma-carmis logs |
| `κ_per_credo_accuracy` | κ matches Rockström 2023 values | credoSet.ts registry |
| `downscaling_uncertainty` | Documented per nodo per frontera | incapacidadDeclarada[] |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[repo:hscsg-ebr-kernel] → [repo:hscsg-sistema-alraico] (γ-CARMIS federado)
[alraico:loopEngine] → detectPlanetaryOverloads FIRST in tick order
[credo:registro] → C_EBR_Planetary + κ per 𝕮 en credoSet.ts
[carmis:trigger|reconfig] → planetary-boundary-exceeded/caution (priority CRITICAL)
[triaxial:mental|sim|lab] → verify:triaxial --module=ebr-9-fronteras
[limite:L1] → incapacidadDeclarada[] downscaling uncertainty
[limite:L5] → PI violation si planetary module sin incapacidadDeclarada
[limite:L9] → ΣPᵢ planetary en γ-CARMIS federado
[functor:F_PLANETARY_KAPPA] → 9 Fronteras → κ per 𝕮
[functor:F_PLANETARY_BOUNDARIES] → Fronteras → boundaries.ts deny
[functor:F_PLANETARY_MONITOR] → Monitoring → γ-CARMIS tick
[functor:F_PLANETARY_ARBITER] → Arbiter → ReconfigurationPlan
[capa:0|1|4] → Transversal (Epistémica, Física, Gobernanza)
[boundary:deny] → planetary-climate/biosphere/land/nitrogen/phosphorus
[mj:LeyI] → No dañar base material (fronteras = invariantes)
[planetary:9boundaries] → Rockström 2009/2023 valores operativos
[daly:rule1|rule2|rule3] → Fronteras 1,2,3,5,6 = Daly rules operativas
```

## Referencias
- `mapa-mecanica-ebr.md` §3 (9 Fronteras Planetarias, Daly rules)
- `remezcla-ebr.md` §3.2 (Mejoras: κ hard-coded, γ-CARMIS monitoring, planetary arbiter)
- `plan-asimilacion-ebr.md` (PR-1 incluye 9-fronteras + inventory + circular)
- `openspec/specs/alrac-ebr-inventory.md` (constrains inventory)
- `openspec/specs/alrac-ebr-circular.md` (constrains circular — Daly rules)
- `src/core/lib/boundaries.ts` (planetary deny rules)
- `src/core/lib/credoSet.ts` (κ per 𝕮 registration)
- Rockström et al. "Planetary Boundaries" (2009) + "Planetary Boundaries 2.0" (2023)
- Richardson et al. "Earth beyond six of nine planetary boundaries" (Science Advances, 2023)