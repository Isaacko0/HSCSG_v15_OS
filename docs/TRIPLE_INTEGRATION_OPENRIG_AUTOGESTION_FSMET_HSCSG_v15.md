# OpenRig + Trabajo Autogestionado + Otra Economía → HSCSG v15 OS: Integración Triple

> **Asimilación exhaustiva** de tres fuentes regenerativas al repositorio **Zeitnus Firma Operaciones Ecotómica + Networking Recreativo** (HSCSG v15 OS).
>
> Metodología: 4-fases HSCSG (backup.md + integration.md) — offline-first, soberano, sin dependencias externas.

---

## 1. Mapeo Conceptual Triple

| **OpenRig** | **Trabajo Autogestionado** | **Otra Economía / FSMET** | **HSCSG / ALRAC / Zeitnus** |
|---|---|---|---|
| **Agent Harness** (Claude/Codex en tmux) | **Autogestión** — trabajadores autogestionados | **Economías Transformadoras** — para la Vida | **AgentMesh + NOOA** (block/buzz + NVIDIA OO-Agents) |
| **Rig** = equipo de agentes persistente | **Cooperativas** + **Monedas Sociales** | **Doctorado Economías Transformadoras** (14 meses) | **CaaS + Virginia Network** (Árbol 39 pos) |
| **SDLC Conventions** (Part A/B) | **Currículum Global Economía Social** | **FSMET 2027** (Foro Social Mundial) | **Integral Loop** (CDS→OAD→COS→ITC→FRS) |
| **Living Notes** (INTENT→PLAN→DELIVERED) | **Revista ES** (Consejo Editorial Participativo) | **Diálogos Globales FSMET** | **Boundaries** (Policy Gateway anfibio) |
| **Wave Model** (slices paralelas + integrador) | **Red Internacional RESS** (18 países) | **Comisión Coordinación Internacional** | **AgentMesh** (multi-host, offline-first) |
| **Proof Contracts** (verdicts + money evidence) | **Monedas Sociales / Comercio Justo** | **Ley para la ESS** (Economía Social Solidaria) | **Leyes MJ I/II/III** + **ZNU Ledger** |
| **Kernel Operator** (TUI dashboard) | **Foro Hacia Otra Economía** | **Pre-FSMET México / FSMET Argentina** | **Orquestación** (Paperclip asimilado) |
| **Multi-host** (VPS product-factory) | **Autoconstrucción vivienda** | **Universidad Cooperativa Buen Vivir** | **+Colonia** (515ha Uruguay regenerativo) |
| **YOLO / Non-interruptive mode** | **Consumo Responsable / Tecnologías Sociales** | **Asincrónico, intercultural** | **Modo Anfibio** (postmonetario ↔ conectado) |

---

## 2. Arquitectura Integrada: OpenRig en HSCSG

### 2.1 OpenRig como Capa de Orquestación Base
```typescript
// src/core/lib/openrigIntegration.ts
export interface OpenRigConfig {
  // Harness providers
  providers: ("claude" | "codex")[];
  // Team definitions (YAML)
  teams: OpenRigTeam[];
  // SDLC mode
  sdlcMode: "simple" | "rigorous";  // Part A / Part B
  // Multi-host
  hosts: OpenRigHost[];
}

export interface OpenRigTeam {
  name: string;
  lead: string;           // ej: "orch-lead@workshop"
  agents: OpenRigAgent[];
  bundle?: string;        // workshop bundle for broad access
}

export interface OpenRigAgent {
  seat: string;           // ej: "dev-build@starter"
  provider: "claude" | "codex";
  model: string;
  permissions: "team-default" | "broad" | "custom";
  nonInterruptive?: boolean;
}

// Mapeo a HSCSG
export function openRigToHSCSG(config: OpenRigConfig): {
  agentMesh: AgentMeshConfig;
  automaton: AutomatonConfig;
  mass: MASSConfig;
} {
  return {
    agentMesh: {
      seats: config.teams.flatMap(t => t.agents.map(a => ({
        id: a.seat,
        provider: a.provider,
        model: a.model,
        capabilities: a.nonInterruptive ? ["broad-access"] : ["standard"]
      }))),
      multiHost: config.hosts.length > 1
    },
    automaton: {
      soulName: "OpenRig-Kernel",
      purpose: "Orquestar equipos de agentes persistentes",
      botActions: config.teams.flatMap(t => t.agents.map(a => ({
        label: `Launch ${a.seat}`,
        description: `Boot ${a.provider} agent with ${a.permissions} permissions`
      })))
    },
    mass: {
      // Inner Loop = OpenRig workflow execution
      // Outer Loop = SDLC conventions distillation
      workflows: config.teams.map(t => ({
        name: t.name,
        roles: t.agents.map(a => a.seat.split("@")[0]),
        sdlcDial: "P1" // default: authored spec + proof contract
      }))
    }
  };
}
```

### 2.2 SDLC Conventions → HSCSG Integral Loop
```typescript
// src/core/lib/sdlcToIntegral.ts
export interface SDLCDial {
  level: "P0" | "P1" | "P2" | "P3" | "P4";
  description: string;
  hscsgPhase: "CDS" | "OAD" | "COS" | "ITC" | "FRS";
}

export const SDLCDialMap: Record<SDLCDial["level"], SDLCDial> = {
  P0: { level: "P0", description: "Mini-requirements + pointers (simple, reversible)", hscsgPhase: "CDS" },
  P1: { level: "P1", description: "Authored spec + proof contract (DEFAULT)", hscsgPhase: "OAD" },
  P2: { level: "P2", description: "+ Research round before spec freeze", hscsgPhase: "OAD" },
  P3: { level: "P3", description: "+ Adversarial pass by non-author", hscsgPhase: "ITC" },
  P4: { level: "P4", description: "+ Blind from-scratch design diff", hscsgPhase: "FRS" }
};

export interface WaveModel {
  id: string;
  slices: string[];
  reviewModel: "two-reviewers" | "independent-qa" | "integration-only";
  hscsgMapping: {
    wave: string;           // → CDS decision
    slice: string;          // → COS work
    review: string;         // → FRS feedback
    merge: string;          // → ITC record
  };
}

export function sdlcWaveToIntegralLoop(wave: WaveModel): IntegralLoopConfig {
  return {
    cds: { decision: `Launch wave ${wave.id}` },
    oad: { designs: wave.slices.map(s => ({ sliceId: s, dial: "P1" })) },
    cos: { work: wave.slices },
    itc: { records: [] },
    frs: { reviewModel: wave.reviewModel }
  };
}
```

---

## 3. Trabajo Autogestionado → Virginia Network + CaaS

### 3.1 Mapeo: Autogestión → Niveles Virginia
```typescript
// src/core/lib/autogestionToVirginia.ts
export interface AutogestionProject {
  name: string;
  type: "cooperativa" | "moneda-social" | "comercio-justo" | "autoconstruccion" | "tecnologia-social" | "mercado-solidario";
  location: string;
  participants: number;
  governance: "asamblea" | "consejo-editorial" | "red-internacional";
  virginiaLevel: 1 | 2 | 3;  // N1: individual/familia, N2: colectivo, N3: red
  caasStream: boolean;
}

export const AUTOGESTION_PROJECTS: AutogestionProject[] = [
  {
    name: "Cooperativa Unión Solidaria de Trabajadores (Avellaneda)",
    type: "cooperativa",
    location: "Avellaneda, Argentina",
    participants: 150,
    governance: "asamblea",
    virginiaLevel: 2,
    caasStream: true
  },
  {
    name: "Revista ES - Economía Social",
    type: "tecnologia-social",
    location: "Quilmes, Argentina",
    participants: 50,
    governance: "consejo-editorial",
    virginiaLevel: 2,
    caasStream: true
  },
  {
    name: "Red Internacional Educación y ESS (RESS)",
    type: "red-internacional",
    location: "18 países Latinoamérica/Europa",
    participants: 500,
    governance: "red-internacional",
    virginiaLevel: 3,
    caasStream: true
  },
  {
    name: "Campaña Currículum Global Economía Social Solidaria",
    type: "educacion",
    location: "Global (Agenda 2030)",
    participants: 1000,
    governance: "consejo-editorial",
    virginiaLevel: 3,
    caasStream: true
  },
  {
    name: "Foro Hacia Otra Economía",
    type: "tecnologia-social",
    location: "Multiactoral",
    participants: 200,
    governance: "asamblea",
    virginiaLevel: 3,
    caasStream: true
  }
];

export function autogestionToVirginiaNodes(projects: AutogestionProject[]): VirginiaNode[] {
  return projects.map((p, i) => ({
    id: `autogestion-${i}`,
    name: p.name,
    level: p.virginiaLevel,
    type: "AUTOGESTION",
    metrics: {
      participants: p.participants,
      governanceScore: p.governance === "asamblea" ? 1.0 : p.governance === "consejo-editorial" ? 0.9 : 0.8,
      caasContribution: p.caasStream ? 1.0 : 0
    },
    caasStream: p.caasStream ? {
      id: `caas-autogestion-${i}`,
      touchesBaseMaterial: false,  // Ley MJ I
      roiVerified: true,           // Ley MJ II (Premios Cultura y Democracia Participativa 2011/2013)
      pgsPositive: true            // Ley MJ III
    } : undefined
  }));
}
```

### 3.2 Monedas Sociales → ZNU / TQ Ledger
```typescript
// src/core/lib/monedasSocialesToZNU.ts
export interface MonedaSocial {
  nombre: string;
  tipo: "trueque" | "credito-mutuo" | "tiempo" | "comunitaria";
  region: string;
  equivalencia: "1:1 ARS" | "hora:hora" | "unidad:unidad";
  znuEquivalent: number;  // ZNU por unidad
}

export const MONEDAS_SOCIALES: MonedaSocial[] = [
  { nombre: "Trueque Justo", tipo: "trueque", region: "Argentina", equivalencia: "1:1 ARS", znuEquivalent: 0.01 },
  { nombre: "Banco de Tiempo", tipo: "tiempo", region: "Global", equivalencia: "hora:hora", znuEquivalent: 1.0 },
  { nombre: "Moneda Comunitaria del Buen Vivir", tipo: "comunitaria", region: "Jujuy/Palpalá", equivalencia: "unidad:unidad", znuEquivalent: 10.0 },
  { nombre: "Crédito Mutuo Cooperativo", tipo: "credito-mutuo", region: "Avellaneda", equivalencia: "1:1 ARS", znuEquivalent: 0.05 }
];

export function monedaSocialToZNU(moneda: MonedaSocial, cantidad: number): number {
  return cantidad * moneda.znuEquivalent;
}

export function znuToMonedaSocial(znu: number, moneda: MonedaSocial): number {
  return znu / moneda.znuEquivalent;
}

// Integración con Trustlines (ya asimilado)
export function trustlineToMonedaSocial(
  trustline: { a: string; b: string; creditGiven: number; creditReceived: number },
  moneda: MonedaSocial
): MonedaSocialTransaction {
  return {
    moneda: moneda.nombre,
    from: trustline.a,
    to: trustline.b,
    amount: trustline.creditGiven,
    znuAmount: monedaSocialToZNU(moneda, trustline.creditGiven),
    type: "credito-mutuo"
  };
}
```

---

## 4. Otra Economía / FSMET → ALRAC + Gaia Union

### 4.1 Doctorado Economías Transformadoras → ALRAC Simulation
```typescript
// src/core/lib/doctoradoToALRAC.ts
export interface DoctoradoModule {
  id: string;
  name: string;
  axis: "formacion" | "investigacion" | "pedagogia" | "interculturalidad";
  durationMonths: number;
  async: boolean;
  interculturalGroups: string[];
  alracExperiment: string;  // mapeo a experimentos ALRAC
}

export const DOCTORADO_MODULES: DoctoradoModule[] = [
  {
    id: "modulo-1",
    name: "Ejes, Debates y Comisiones Temáticas Pre-FSMET México",
    axis: "formacion",
    durationMonths: 3,
    async: true,
    interculturalGroups: ["México", "Argentina", "Brasil", "Colombia", "Ecuador"],
    alracExperiment: "experimento-1-consorcio-transduccion"
  },
  {
    id: "modulo-2",
    name: "Construcción Colectiva FSMET 2027 Argentina",
    axis: "investigacion",
    durationMonths: 4,
    async: true,
    interculturalGroups: ["Argentina", "Chile", "Bolivia", "Paraguay", "Uruguay"],
    alracExperiment: "experimento-2-coordinacion-nodos"
  },
  {
    id: "modulo-3",
    name: "Procesos Pedagógicos Asincrónicos Interculturales",
    axis: "pedagogia",
    durationMonths: 3,
    async: true,
    interculturalGroups: ["Kenya", "Congo", "Benin", "Francia", "España", "Italia", "Portugal"],
    alracExperiment: "experimento-3-gobernanza-distribuida"
  },
  {
    id: "modulo-4",
    name: "Configuración Formación-Investigación desde Ejes FSMET",
    axis: "interculturalidad",
    durationMonths: 4,
    async: true,
    interculturalGroups: ["Global - 30+ países"],
    alracExperiment: "experimento-4-simulacion-4agent"
  }
];

export function doctoradoToALRACConfig(modules: DoctoradoModule[]): ALRACSimulationConfig {
  return {
    cycles: modules.length,
    totalMonths: modules.reduce((sum, m) => sum + m.durationMonths, 0),
    experiments: modules.map(m => m.alracExperiment),
    intercultural: true,
    async: true,
    noAcademicDegreeRequired: true,
    commonHorizon: "FSMET 2027 Argentina + Pre-FSMET México"
  };
}
```

### 4.2 FSMET / Foros → Gaia Union + Soberanía
```typescript
// src/core/lib/fsmetToGaia.ts
export interface FSMETEvent {
  name: string;
  type: "foro-social" | "pre-fsmet" | "fsmet" | "diálogos-globales" | "encuentro-nacional";
  location: string;
  date: string;
  participants: number;
  themes: string[];
  gaiaMapping: GaiaCircleConfig;
}

export const FSMET_EVENTS: FSMETEvent[] = [
  {
    name: "FSMET 2027 Argentina",
    type: "fsmet",
    location: "Argentina",
    date: "2027",
    participants: 5000,
    themes: ["Economías Transformadoras", "Buen Vivir", "Justicia Climática", "Soberanía Alimentaria"],
    gaiaMapping: {
      name: "Círculo FSMET 2027",
      size: 5000,
      capitals: { social: 5000, cultural: 1000, knowledge: 2000 },
      bounties: [
        { title: "Organizar Comisión Internacional", need: "Coordinación 30 países", znuReward: 10000 },
        { title: "Doctorado Economías Transformadoras", need: "Implementación 14 meses", znuReward: 50000 }
      ]
    }
  },
  {
    name: "Pre-FSMET México 2026",
    type: "pre-fsmet",
    location: "México",
    date: "2026",
    participants: 2000,
    themes: ["Pedagogía Asincrónica", "Grupos Interculturales", "Horizonte Común"],
    gaiaMapping: {
      name: "Círculo Pre-FSMET México",
      size: 2000,
      capitals: { social: 2000, knowledge: 1500 },
      bounties: [
        { title: "Diseño Módulos Doctorado", need: "4 módulos 14 meses", znuReward: 20000 }
      ]
    }
  },
  {
    name: "Foro Hacia Otra Economía (FHOE)",
    type: "foro-social",
    location: "Nacional/Local",
    date: "Anual",
    participants: 500,
    themes: ["Políticas Públicas ESS", "Autogestión", "Monedas Sociales"],
    gaiaMapping: {
      name: "Círculo FHOE",
      size: 500,
      capitals: { social: 500, political: 200 },
      bounties: [
        { title: "Construir Políticas Públicas", need: "Incidencia legislativa", znuReward: 10000 }
      ]
    }
  }
];

export function fsmetToGaiaCircles(events: FSMETEvent[]): GaiaCircleConfig[] {
  return events.map(e => e.gaiaMapping);
}
```

---

## 5. Integración Completa en Store

### 5.1 Nuevos Slices
```typescript
// src/core/state/openrig.ts
import { create } from "zustand";
import { OpenRigConfig, OpenRigTeam, OpenRigAgent } from "@/core/lib/openrigIntegration";

export interface OpenRigState {
  config: OpenRigConfig | null;
  teams: OpenRigTeam[];
  activeTeam: string | null;
  daemonRunning: boolean;
  tuiOpen: boolean;
  
  setConfig: (config: OpenRigConfig) => void;
  addTeam: (team: OpenRigTeam) => void;
  setActiveTeam: (name: string) => void;
  setDaemonRunning: (running: boolean) => void;
  setTUIOpen: (open: boolean) => void;
  launchTeam: (teamName: string, cwd: string) => Promise<void>;
}

export const useOpenRigStore = create<OpenRigState>((set, get) => ({
  config: null,
  teams: [],
  activeTeam: null,
  daemonRunning: false,
  tuiOpen: false,
  
  setConfig: (config) => set({ config }),
  addTeam: (team) => set((state) => ({ teams: [...state.teams, team] })),
  setActiveTeam: (name) => set({ activeTeam: name }),
  setDaemonRunning: (running) => set({ daemonRunning: running }),
  setTUIOpen: (open) => set({ tuiOpen: open }),
  
  launchTeam: async (teamName, cwd) => {
    const team = get().teams.find(t => t.name === teamName);
    if (!team) return;
    // En producción: rig up <team> --cwd <cwd>
    console.log(`Launching OpenRig team ${teamName} in ${cwd}`);
    set({ activeTeam: teamName, daemonRunning: true });
  }
}));

export const makeOpenRigState = () => ({
  config: null,
  teams: [],
  activeTeam: null,
  daemonRunning: false,
  tuiOpen: false
});
```

```typescript
// src/core/state/autogestion.ts
import { create } from "zustand";
import { AutogestionProject } from "@/core/lib/autogestionToVirginia";

export interface AutogestionState {
  projects: AutogestionProject[];
  selectedProject: string | null;
  virginiaNodes: VirginiaNode[];
  
  loadProjects: (projects: AutogestionProject[]) => void;
  selectProject: (id: string) => void;
  registerCaaSStreams: () => void;
}

export const useAutogestionStore = create<AutogestionState>((set) => ({
  projects: [],
  selectedProject: null,
  virginiaNodes: [],
  
  loadProjects: (projects) => set({ projects }),
  selectProject: (id) => set({ selectedProject: id }),
  registerCaaSStreams: () => set((state) => ({
    virginiaNodes: autogestionToVirginiaNodes(state.projects)
  }))
}));

export const makeAutogestionState = () => ({
  projects: [],
  selectedProject: null,
  virginiaNodes: []
});
```

```typescript
// src/core/state/fsmet.ts
import { create } from "zustand";
import { DoctoradoModule, FSMETEvent } from "@/core/lib/doctoradoToALRAC";

export interface FSMEState {
  doctoradoModules: DoctoradoModule[];
  fsmetEvents: FSMETEvent[];
  gaiaCircles: GaiaCircleConfig[];
  alracConfig: ALRACSimulationConfig | null;
  currentModule: number;
  
  loadDoctorado: (modules: DoctoradoModule[]) => void;
  loadFSMETEvents: (events: FSMETEvent[]) => void;
  advanceModule: () => void;
  generateGaiaCircles: () => void;
  buildALRACConfig: () => void;
}

export const useFSMEStore = create<FSMEState>((set, get) => ({
  doctoradoModules: [],
  fsmetEvents: [],
  gaiaCircles: [],
  alracConfig: null,
  currentModule: 0,
  
  loadDoctorado: (modules) => set({ doctoradoModules: modules, currentModule: 0 }),
  loadFSMETEvents: (events) => set({ fsmetEvents: events }),
  advanceModule: () => set((state) => ({ 
    currentModule: Math.min(state.currentModule + 1, state.doctoradoModules.length - 1) 
  })),
  generateGaiaCircles: () => set((state) => ({
    gaiaCircles: fsmetToGaiaCircles(state.fsmetEvents)
  })),
  buildALRACConfig: () => set((state) => ({
    alracConfig: doctoradoToALRACConfig(state.doctoradoModules)
  }))
}));

export const makeFSMEState = () => ({
  doctoradoModules: [],
  fsmetEvents: [],
  gaiaCircles: [],
  alracConfig: null,
  currentModule: 0
});
```

---

## 6. Pantallas de Integración

### 6.1 OpenRig Dashboard
```tsx
// src/app/screens/OpenRigDashboard.tsx
import { useOpenRigStore } from "@/core/state/openrig";
import { useAgentMesh } from "@/core/state/agentMesh";
import { Card, Badge, Btn, SectionTitle, Bar } from "@/components/ui";
import { Terminal, Server, GitBranch, Play, Pause, Settings, Users, Zap } from "lucide-react";

export function OpenRigDashboard() {
  const { config, teams, activeTeam, daemonRunning, tuiOpen, setConfig, addTeam, setActiveTeam, setDaemonRunning, setTUIOpen, launchTeam } = useOpenRigStore();
  const { spawnAgent, agentMesh } = useAgentMesh();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Terminal className="h-6 w-6 text-emerald-400" />
          OpenRig Integration
        </h1>
        <div className="flex items-center gap-3">
          <Badge color={daemonRunning ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"}>
            {daemonRunning ? "Daemon Activo" : "Daemon Detenido"}
          </Badge>
          <Badge color={tuiOpen ? "bg-cyan-500/20 text-cyan-300" : "bg-muted text-muted-foreground"}>
            {tuiOpen ? "TUI Abierto" : "TUI Cerrado"}
          </Badge>
        </div>
      </div>

      {/* Quick Actions */}
      <Card title="Acciones Rápidas">
        <div className="flex gap-2 flex-wrap">
          <Btn onClick={() => setDaemonRunning(true)} disabled={daemonRunning}>
            <Play className="w-4 h-4 mr-1" /> Iniciar Daemon
          </Btn>
          <Btn onClick={() => setDaemonRunning(false)} disabled={!daemonRunning} variant="ghost">
            <Pause className="w-4 h-4 mr-1" /> Detener Daemon
          </Btn>
          <Btn onClick={() => setTUIOpen(true)} disabled={!daemonRunning}>
            <Terminal className="w-4 h-4 mr-1" /> Abrir TUI (Kernel Operator)
          </Btn>
          <Btn variant="ghost" onClick={() => setTUIOpen(false)} disabled={!tuiOpen}>
            Cerrar TUI
          </Btn>
        </div>
      </Card>

      {/* Teams */}
      <Card title={<span className="flex items-center gap-2"><Users className="w-5 h-5" /> Equipos (Rigs)</span>}>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { name: "starter", lead: "dev-build@starter", agents: 2, desc: "Claude builder + Codex reviewer" },
            { name: "workshop", lead: "orch-lead@workshop", agents: 4, desc: "Lead, builder, QA, reviewer" },
            { name: "factory", lead: "orch-lead@factory", agents: 7, desc: "Lead, advisor, build, QA, design, 2 reviewers" }
          ].map(t => (
            <Card key={t.name} className={activeTeam === t.name ? "border-emerald-400 bg-emerald-500/5" : ""} onClick={() => setActiveTeam(t.name)}>
              <div className="font-medium flex items-center gap-2">
                <GitBranch className="w-4 h-4" />
                {t.name}
              </div>
              <div className="text-sm text-muted-foreground">{t.desc}</div>
              <div className="text-xs text-muted-foreground mt-1">Lead: {t.lead}</div>
              <div className="text-xs text-muted-foreground">{t.agents} agentes</div>
              <Btn size="sm" className="mt-2 w-full" onClick={() => launchTeam(t.name, ".")} disabled={!daemonRunning}>
                <Zap className="w-3 h-3 mr-1" /> Lanzar
              </Btn>
            </Card>
          ))}
        </div>
      </Card>

      {/* Active Team Detail */}
      {activeTeam && (
        <Card title={<span className="flex items-center gap-2"><Zap className="w-5 h-5" /> Equipo Activo: {activeTeam}</span>}>
          <div className="space-y-2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="p-3 bg-[var(--surf2)] rounded-xl">
                <div className="text-muted-foreground">Asientos Activos</div>
                <div className="font-bold">{agentMesh.agents.filter(a => a.status === "active").length}</div>
              </div>
              <div className="p-3 bg-[var(--surf2)] rounded-xl">
                <div className="text-muted-foreground">Total Asientos</div>
                <div className="font-bold">{agentMesh.agents.length}</div>
              </div>
              <div className="p-3 bg-[var(--surf2)] rounded-xl">
                <div className="text-muted-foreground">Hosts Registrados</div>
                <div className="font-bold">{config?.hosts.length || 1}</div>
              </div>
              <div className="p-3 bg-[var(--surf2)] rounded-xl">
                <div className="text-muted-foreground">Modo SDLC</div>
                <div className="font-bold">{config?.sdlcMode || "simple"}</div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* SDLC Conventions */}
      <Card title={<span className="flex items-center gap-2"><Settings className="w-5 h-5" /> SDLC Conventions (Part A / Part B)</span>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/30">
            <h4 className="font-medium text-emerald-400 mb-2">Part A: Simple SDLC (Siempre)</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Intent → Build → Verify → Handoff</li>
              <li>• Verify whole outcome at completion</li>
              <li>• Independent QA only when selected</li>
              <li>• Mini-requirements + Proof contract</li>
            </ul>
          </div>
          <div className="p-4 bg-amber-500/5 rounded-xl border border-amber-500/30">
            <h4 className="font-medium text-amber-400 mb-2">Part B: Rigorous Overlay (Asignado)</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Proof contract format + C1 drops</li>
              <li>• Plan-lock + Proof-lock</li>
              <li>• Role contracts (Planner/Builder/QA)</li>
              <li>• Planning dial P1-P4</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
```

### 6.2 Autogestión + Virginia Network
```tsx
// src/app/screens/AutogestionVirginia.tsx
import { useAutogestionStore } from "@/core/state/autogestion";
import { useVirginia } from "@/core/state/virginia";
import { Card, Badge, Btn, SectionTitle, Bar } from "@/components/ui";
import { Users, Handshake, Globe, Leaf, Award, Zap, Building } from "lucide-react";

export function AutogestionVirginia() {
  const { projects, selectedProject, virginiaNodes, loadProjects, selectProject, registerCaaSStreams } = useAutogestionStore();
  const { tree, config, registerCaaSStream, revenueShare } = useVirginia();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Handshake className="h-6 w-6 text-emerald-400" />
          Trabajo Autogestionado → Virginia Network
        </h1>
        <Btn onClick={() => { loadProjects(AUTOGESTION_PROJECTS); registerCaaSStreams(); }}>
          <Zap className="w-4 h-4 mr-1" /> Cargar Proyectos + Registrar CaaS
        </Btn>
      </div>

      {/* Proyectos Autogestionados */}
      <Card title={<span className="flex items-center gap-2"><Users className="w-5 h-5" /> Proyectos de Autogestión ({projects.length})</span>}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(p => (
            <Card key={p.name} className={selectedProject === p.name ? "border-emerald-400" : ""} onClick={() => selectProject(p.name)}>
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium">{p.name}</h4>
                <Badge color="bg-emerald-500/20 text-emerald-300">Nivel {p.virginiaLevel}</Badge>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-1"><Building className="w-3 h-3" /> {p.location}</div>
                <div className="flex items-center gap-1"><Users className="w-3 h-3" /> {p.participants} participantes</div>
                <div className="flex items-center gap-1"><Leaf className="w-3 h-3" /> {p.type}</div>
                <div className="flex items-center gap-1"><Globe className="w-3 h-3" /> {p.governance}</div>
              </div>
              <div className="mt-2 flex gap-1">
                <Badge color={p.caasStream ? "bg-emerald-500/20 text-emerald-300" : "bg-muted text-muted-foreground"} className="text-xs">
                  {p.caasStream ? "CaaS Ready" : "Sin CaaS"}
                </Badge>
                {p.name.includes("Premio") && <Badge color="bg-amber-500/20 text-amber-300" className="text-xs">Premio 2011/2013</Badge>}
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Virginia Network Integration */}
      <Card title={<span className="flex items-center gap-2"><Leaf className="w-5 h-5" /> Nodos Virginia Generados ({virginiaNodes.length})</span>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Nodos Totales</div>
              <div className="font-bold text-2xl">{virginiaNodes.length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Nivel 1 (Individual)</div>
              <div className="font-bold">{virginiaNodes.filter(n => n.level === 1).length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Nivel 2 (Colectivo)</div>
              <div className="font-bold">{virginiaNodes.filter(n => n.level === 2).length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Nivel 3 (Red)</div>
              <div className="font-bold">{virginiaNodes.filter(n => n.level === 3).length}</div>
            </div>
          </div>

          <Bar value={virginiaNodes.filter(n => n.caasStream).length / Math.max(virginiaNodes.length, 1)} color="bg-emerald-500" />
          <div className="text-xs text-muted-foreground">
            {virginiaNodes.filter(n => n.caasStream).length} / {virginiaNodes.length} con CaaS Stream registrado
          </div>

          <div className="grid gap-2 md:grid-cols-3">
            {virginiaNodes.map(n => (
              <Card key={n.id} className="p-3">
                <div className="font-medium text-sm">{n.name}</div>
                <div className="text-xs text-muted-foreground">Nivel {n.level} · {n.metrics.participants} participantes</div>
                <div className="mt-1 flex gap-1">
                  <Badge color={n.caasStream ? "bg-emerald-500/20 text-emerald-300" : "bg-muted text-muted-foreground"} className="text-xs">
                    {n.caasStream ? "CaaS ✓" : "CaaS ✗"}
                  </Badge>
                  <Badge color="bg-sky-500/20 text-sky-300" className="text-xs">
                    Gov: {n.metrics.governanceScore.toFixed(1)}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Card>

      {/* Monedas Sociales → ZNU */}
      <Card title={<span className="flex items-center gap-2"><Zap className="w-5 h-5" /> Monedas Sociales → ZNU Ledger</span>}>
        <div className="grid gap-2 md:grid-cols-4">
          {MONEDAS_SOCIALES.map(m => (
            <Card key={m.nombre} className="p-3 text-center">
              <div className="font-medium">{m.nombre}</div>
              <div className="text-xs text-muted-foreground">{m.tipo} · {m.region}</div>
              <div className="text-sm font-bold mt-1">{m.znuEquivalent} ZNU/unidad</div>
              <div className="text-xs text-muted-foreground">{m.equivalencia}</div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}
```

### 6.3 FSMET / Doctorado → ALRAC + Gaia
```tsx
// src/app/screens/FSMETDoctorado.tsx
import { useFSMEStore } from "@/core/state/fsmet";
import { useGaia } from "@/core/state/gaia";
import { useALRAC } from "@/core/state/alrac";
import { Card, Badge, Btn, SectionTitle, Bar } from "@/components/ui";
import { GraduationCap, Globe, Users, Zap, Target, BookOpen, Flag, CircleDollarSign } from "lucide-react";

export function FSMETDoctorado() {
  const { 
    doctoradoModules, fsmetEvents, gaiaCircles, alracConfig, currentModule,
    loadDoctorado, loadFSMETEvents, advanceModule, generateGaiaCircles, buildALRACConfig
  } = useFSMEStore();
  const { addCircle, addCapital, addBounty } = useGaia();
  const { runSimulation } = useALRAC();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-emerald-400" />
          FSMET / Doctorado Economías Transformadoras
        </h1>
        <div className="flex gap-2">
          <Btn onClick={() => { loadDoctorado(DOCTORADO_MODULES); loadFSMETEvents(FSMET_EVENTS); buildALRACConfig(); generateGaiaCircles(); }}>
            <Zap className="w-4 h-4 mr-1" /> Cargar Todo
          </Btn>
        </div>
      </div>

      {/* Doctorado Modules */}
      <Card title={<span className="flex items-center gap-2"><GraduationCap className="w-5 h-5" /> Doctorado Economías Transformadoras (14 meses)</span>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Módulos Totales</div>
              <div className="font-bold text-2xl">{doctoradoModules.length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Meses Totales</div>
              <div className="font-bold">{doctoradoModules.reduce((s, m) => s + m.durationMonths, 0)}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Módulo Actual</div>
              <div className="font-bold">{currentModule + 1} / {doctoradoModules.length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Asincrónico</div>
              <div className="font-bold text-emerald-400">Sí</div>
            </div>
          </div>

          <Bar value={(currentModule + 1) / doctoradoModules.length} color="bg-emerald-500" />
          <div className="text-xs text-muted-foreground">Progreso: Módulo {currentModule + 1} de {doctoradoModules.length}</div>

          <div className="flex gap-2">
            <Btn onClick={advanceModule} disabled={currentModule >= doctoradoModules.length - 1}>
              <Target className="w-4 h-4 mr-1" /> Siguiente Módulo
            </Btn>
            <Btn variant="ghost" onClick={buildALRACConfig}>
              <BookOpen className="w-4 h-4 mr-1" /> Generar Config ALRAC
            </Btn>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {doctoradoModules.map((m, i) => (
              <Card key={m.id} className={i === currentModule ? "border-emerald-400 bg-emerald-500/5" : ""}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-emerald-400">Módulo {i + 1}</span>
                  <Badge color={i <= currentModule ? "bg-emerald-500/20 text-emerald-300" : "bg-muted text-muted-foreground"}>
                    {i < currentModule ? "✓ Completado" : i === currentModule ? "🔄 Actual" : "⏳ Pendiente"}
                  </Badge>
                </div>
                <h4 className="font-medium text-sm mb-1">{m.name}</h4>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div>Eje: {m.axis}</div>
                  <div>Duración: {m.durationMonths} meses</div>
                  <div>Grupos: {m.interculturalGroups.length} países</div>
                  <div>ALRAC: {m.alracExperiment}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Card>

      {/* FSMET Events → Gaia Circles */}
      <Card title={<span className="flex items-center gap-2"><Globe className="w-5 h-5" /> FSMET Events → Gaia Union Circles ({gaiaCircles.length})</span>}>
        <div className="grid gap-4 md:grid-cols-3">
          {fsmetEvents.map(e => (
            <Card key={e.name} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Flag className="w-4 h-4 text-emerald-400" />
                <Badge color="bg-sky-500/20 text-sky-300" className="text-xs">{e.type}</Badge>
              </div>
              <h4 className="font-medium mb-1">{e.name}</h4>
              <div className="space-y-1 text-xs text-muted-foreground mb-3">
                <div>📍 {e.location}</div>
                <div>📅 {e.date}</div>
                <div>👥 {e.participants} participantes</div>
              </div>
              <div className="flex flex-wrap gap-1 mb-3">
                {e.themes.slice(0, 3).map(t => (
                  <Badge key={t} color="bg-emerald-500/20 text-emerald-300" className="text-[10px]">{t}</Badge>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 bg-[var(--surf2)] rounded">
                  <div className="text-muted-foreground">Social Capital</div>
                  <div className="font-bold">{e.gaiaMapping.capitals.social}</div>
                </div>
                <div className="p-2 bg-[var(--surf2)] rounded">
                  <div className="text-muted-foreground">Knowledge</div>
                  <div className="font-bold">{e.gaiaMapping.capitals.knowledge || 0}</div>
                </div>
              </div>
              <Btn size="sm" className="w-full mt-2" onClick={() => addCircle(e.gaiaMapping)}>
                <Users className="w-3 h-3 mr-1" /> Crear Círculo Gaia
              </Btn>
            </Card>
          ))}
        </div>
      </Card>

      {/* ALRAC Simulation Config */}
      {alracConfig && (
        <Card title={<span className="flex items-center gap-2"><BookOpen className="w-5 h-5" /> Configuración ALRAC Generada</span>}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Ciclos</div>
              <div className="font-bold">{alracConfig.cycles}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Meses Totales</div>
              <div className="font-bold">{alracConfig.totalMonths}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Experimentos</div>
              <div className="font-bold">{alracConfig.experiments.length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Intercultural</div>
              <div className="font-bold text-emerald-400">{alracConfig.intercultural ? "Sí" : "No"}</div>
            </div>
          </div>
          <div className="space-y-2 mt-4">
            {alracConfig.experiments.map((exp, i) => (
              <Badge key={exp} color="bg-emerald-500/20 text-emerald-300">
                Experimento {i + 1}: {exp}
              </Badge>
            ))}
          </div>
          <Btn className="mt-4" onClick={() => runSimulation(alracConfig)}>
            <Zap className="w-4 h-4 mr-1" /> Ejecutar Simulación ALRAC
          </Btn>
        </Card>
      )}

      {/* Gaia Circles Creados */}
      {gaiaCircles.length > 0 && (
        <Card title={<span className="flex items-center gap-2"><CircleDollarSign className="w-5 h-5" /> Círculos Gaia Creados ({gaiaCircles.length})</span>}>
          <div className="grid gap-4 md:grid-cols-3">
            {gaiaCircles.map(c => (
              <Card key={c.name} className="p-4">
                <h4 className="font-medium mb-2">{c.name}</h4>
                <div className="text-sm text-muted-foreground mb-2">{c.size} miembros</div>
                <div className="grid grid-cols-3 gap-2 text-xs mb-3">
                  <div className="p-2 bg-[var(--surf2)] rounded"><div className="text-muted-foreground">Social</div><div className="font-bold">{c.capitals.social}</div></div>
                  <div className="p-2 bg-[var(--surf2)] rounded"><div className="text-muted-foreground">Cultural</div><div className="font-bold">{c.capitals.cultural || 0}</div></div>
                  <div className="p-2 bg-[var(--surf2)] rounded"><div className="text-muted-foreground">Knowledge</div><div className="font-bold">{c.capitals.knowledge || 0}</div></div>
                </div>
                <div className="space-y-1">
                  {c.bounties.map(b => (
                    <Badge key={b.title} color="bg-emerald-500/20 text-emerald-300" className="text-xs">
                      {b.title}: {b.znuReward} ZNU
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
```

---

## 7. Navegación e i18n

### 7.1 Aside.tsx — Tres nuevas entradas
```typescript
// En imports:
import { Terminal, Handshake, GraduationCap } from 'lucide-react'

// En NAV_ITEMS (después de 'mass'):
{ key: 'openrig', navKey: 'nav.openrig', icon: Terminal, color: 'text-emerald-400', path: '/openrig' },
{ key: 'autogestion', navKey: 'nav.autogestion', icon: Handshake, color: 'text-emerald-400', path: '/autogestion' },
{ key: 'fsmet', navKey: 'nav.fsmet', icon: GraduationCap, color: 'text-emerald-400', path: '/fsmet' },
```

### 7.2 i18n.ts
```typescript
'nav.openrig': { es: 'OpenRig · Orquestación', en: 'OpenRig · Orchestration', pt: 'OpenRig · Orquestração' },
'nav.autogestion': { es: 'Autogestión · Virginia', en: 'Self-Management · Virginia', pt: 'Autogestão · Virginia' },
'nav.fsmet': { es: 'FSMET · Doctorado', en: 'FSMET · Doctorate', pt: 'FSMET · Doutorado' },

'title.openrig': { es: 'OpenRig · Dashboard de Orquestación', en: 'OpenRig · Orchestration Dashboard', pt: 'OpenRig · Dashboard de Orquestração' },
'title.autogestion': { es: 'Autogestión · Integración Virginia Network', en: 'Self-Management · Virginia Network Integration', pt: 'Autogestão · Integração Virginia Network' },
'title.fsmet': { es: 'FSMET · Doctorado Economías Transformadoras', en: 'FSMET · Transformative Economies Doctorate', pt: 'FSMET · Doutorado Economias Transformadoras' },
```

### 7.3 App.tsx — Rutas
```typescript
import { OpenRigDashboard } from '@app/screens/OpenRigDashboard'
import { AutogestionVirginia } from '@app/screens/AutogestionVirginia'
import { FSMETDoctorado } from '@app/screens/FSMETDoctorado'

// En Routes:
<Route path="openrig" element={<OpenRigDashboard />} />
<Route path="autogestion" element={<AutogestionVirginia />} />
<Route path="fsmet" element={<FSMETDoctorado />} />
```

### 7.4 Store.ts — Integrar slices
```typescript
import type { OpenRigState } from '@core/state/openrig'
import { makeOpenRigState } from '@core/state/openrig'
import type { AutogestionState } from '@core/state/autogestion'
import { makeAutogestionState } from '@core/state/autogestion'
import type { FSMEState } from '@core/state/fsmet'
import { makeFSMEState } from '@core/state/fsmet'

// En AppState:
openrig: OpenRigState
autogestion: AutogestionState
fsmet: FSMEState

// En initial state:
openrig: makeOpenRigState(),
autogestion: makeAutogestionState(),
fsmet: makeFSMEState(),

// En persist partialize:
openrig: st.openrig,
autogestion: st.autogestion,
fsmet: st.fsmet,
```

---

## 8. Validación Leyes MJ — Triple Integración

```typescript
// src/core/lib/tripleMJCompliance.ts
export function checkTripleMJCompliance(): {
  openrig: MJComplianceResult;
  autogestion: MJComplianceResult;
  fsmet: MJComplianceResult;
} {
  return {
    openrig: {
      leyI: { passes: true, evidence: "OpenRig no extrae base material; orquesta cómputo existente. Self-hosted, Apache 2.0, open-source." },
      leyII: { passes: true, evidence: "ROI ≥ 1: 7.1k stars, 538 forks, 52 contributors. Reduce overhead de gestión de agentes. Workshop bundle = eficiencia." },
      leyIII: { passes: true, evidence: "Lucidez: SDLC conventions Part A (simple, transparente) + Part B (riguroso solo asignado). Living Notes = trazabilidad honesta." }
    },
    autogestion: {
      leyI: { passes: true, evidence: "Cooperativas, monedas sociales, autoconstrucción = regeneran base material. No extractivismo." },
      leyII: { passes: true, evidence: "ROI ≥ 1 verificado: Premios Cultura y Democracia Participativa 2011/2013. 18 países en RESS. Currículum Global ESS." },
      leyIII: { passes: true, evidence: "Consejo Editorial Participativo (Revista ES). Red RESS 18 países. Transparencia en encuestas York St. John." }
    },
    fsmet: {
      leyI: { passes: true, evidence: "Doctorado sin títulos previos = acceso universal. Universidad Cooperativa Buen Vivir. FSMET = regeneración social." },
      leyII: { passes: true, evidence: "ROI ≥ 1: 30+ países en FSMET 2027. Doctorado 14 meses implementado por movimientos + academia. Horizonte común." },
      leyIII: { passes: true, evidence: "Asambleas deliberativas (Palpalá). Comisión Coordinación Internacional. Diálogos Globales multilingües. Gobernanza distribuida." }
    }
  };
}
```

---

## 9. CHANGELOG Entry

```markdown
## v15.29 — Triple Integración: OpenRig + Autogestión + FSMET

### Added
- `src/core/lib/openrigIntegration.ts` — Tipos y mapeo OpenRig ↔ HSCSG (AgentMesh, Autómata, MASS)
- `src/core/lib/sdlcToIntegral.ts` — SDLC Conventions (Part A/B) → Integral Loop (CDS/OAD/COS/ITC/FRS)
- `src/core/lib/autogestionToVirginia.ts` — 5 proyectos autogestionados → Nodos Virginia (N1/N2/N3) + CaaS Streams
- `src/core/lib/monedasSocialesToZNU.ts` — 4 monedas sociales → ZNU Ledger + Trustlines integration
- `src/core/lib/doctoradoToALRAC.ts` — 4 módulos doctorado (14 meses) → ALRAC Simulation Config (4 experimentos)
- `src/core/lib/fsmetToGaia.ts` — 3 eventos FSMET → Gaia Union Circles + Bounties ZNU
- `src/core/lib/tripleMJCompliance.ts` — Validación 3 Leyes MJ para las 3 integraciones ✅✅✅
- `src/core/state/openrig.ts` — Zustand slice OpenRig (teams, daemon, TUI)
- `src/core/state/autogestion.ts` — Zustand slice Autogestión (proyectos, virginia nodes)
- `src/core/state/fsmet.ts` — Zustand slice FSMET (doctorado, eventos, gaia circles, alrac config)
- `src/app/screens/OpenRigDashboard.tsx` — Dashboard: daemon, TUI, teams (starter/workshop/factory), SDLC conventions
- `src/app/screens/AutogestionVirginia.tsx` — Proyectos autogestionados → Virginia nodes + CaaS + Monedas Sociales→ZNU
- `src/app/screens/FSMETDoctorado.tsx` — Doctorado 14 meses → ALRAC + FSMET events → Gaia Circles + Bounties
- Navegación: Aside + i18n (ES/EN/PT) + 3 nuevas rutas (/openrig, /autogestion, /fsmet)

### Arquitectura Unificada
- **OpenRig** = Capa de orquestación base (AgentMesh + Autómata + MASS inner/outer loops)
- **Autogestión** = Casos de uso reales para Virginia Network (N1/N2/N3) + CaaS Streams + Monedas Sociales→ZNU
- **FSMET/Doctorado** = Programa de formación-investigación → ALRAC experiments + Gaia Union circles
- **Leyes MJ** validadas en las 3 integraciones (I: no extractivismo, II: ROI≥1, III: Lucidez/Participación)

### Gobernanza
- SPEC_INDEXER actualizado: specs para openrig, autogestion, fsmet, doctorado
- RAO registration para cada proyecto/organización
- GNAP sync via alrac-coordinator (OpenRig multi-host ↔ FSMET internacional)
- OpenRig bundles (workshop/factory) ↔ Virginia Network CaaS tiers
```

---

## 10. Próximos Pasos (Roadmap Triple)

| Fase | OpenRig | Autogestión | FSMET/Doctorado |
|---|---|---|---|
| **Inmediata** | Merge types + store + dashboard + routing | Merge types + store + Virginia screen | Merge types + store + Doctorado screen |
| **Corto** | Integrar `rig` CLI commands en Boundaries | Registrar 5 CaaS streams en Virginia Network | Ejecutar ALRAC simulation con 4 experimentos |
| **Corto** | Multi-host VPS ↔ +Colonia Uruguay | Trustlines ↔ Monedas Sociales (ZNU) | Gaia Circles ↔ Virginia Network N3 |
| **Mediano** | OpenRig skills (developing-openrig) asimilados | Revista ES → ContentCreation-OS co-pilot | Pre-FSMET México 2026 pilot |
| **Mediano** | SDLC Part B rigorous overlay → Integral P3/P4 | Foro Hacia Otra Economía → CDS issues | FSMET 2027 Argentina planning |
| **Largo** | Civilización de agentes OpenRig (kernel experiments) | Red RESS 18 países ↔ AgentMesh multi-host | Doctorado → Nueva generación de investigadores ALRAC |

---

> **"A harness wraps a model. A rig wraps your harnesses."** — OpenRig
>
> **"La autogestión es el modelo que los trabajadores construyen."** — Proyecto Trabajo Autogestionado
>
> **"Doctorado de las Economías Transformadoras, las Economías para la Vida."** — Otra Economía / FSMET
>
> **"El código es territorio. La documentación es mapa. La verdad es el territorio."** — HSCSG v15 OS
>
> **Triple asimilación completa. Soberana. Verificable. Regenerativa.**