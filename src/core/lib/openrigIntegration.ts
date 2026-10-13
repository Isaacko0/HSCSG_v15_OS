// src/core/lib/openrigIntegration.ts
// Tipos y mapeo OpenRig ↔ HSCSG

export interface OpenRigConfig {
  providers: ("claude" | "codex")[];
  teams: OpenRigTeam[];
  sdlcMode: "simple" | "rigorous";
  hosts: OpenRigHost[];
}

export interface OpenRigHost {
  id: string;
  name: string;
  transport: "ssh" | "http-bearer";
  posture?: string;
}

export interface OpenRigTeam {
  name: string;
  lead: string;
  agents: OpenRigAgent[];
  bundle?: string;
}

export interface OpenRigAgent {
  seat: string;
  provider: "claude" | "codex";
  model: string;
  permissions: "team-default" | "broad" | "custom";
  nonInterruptive?: boolean;
}

// Mapeo a HSCSG
export interface AgentMeshConfig {
  seats: AgentMeshSeat[];
  multiHost: boolean;
}

export interface AgentMeshSeat {
  id: string;
  provider: "claude" | "codex";
  model: string;
  capabilities: string[];
}

export interface AutomatonConfig {
  soulName: string;
  purpose: string;
  botActions: BotActionConfig[];
}

export interface BotActionConfig {
  label: string;
  description: string;
}

export interface MASSConfig {
  workflows: MASSWorkflowConfig[];
}

export interface MASSWorkflowConfig {
  name: string;
  roles: string[];
  sdlcDial: "P0" | "P1" | "P2" | "P3" | "P4";
}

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
      workflows: config.teams.map(t => ({
        name: t.name,
        roles: t.agents.map(a => a.seat.split("@")[0]),
        sdlcDial: "P1"
      }))
    }
  };
}

// Team definitions por defecto (OpenRig v0.6.6)
export const DEFAULT_OPENRIG_TEAMS: OpenRigTeam[] = [
  {
    name: "starter",
    lead: "dev-build@starter",
    agents: [
      { seat: "dev-build@starter", provider: "claude", model: "claude-3.5-sonnet", permissions: "team-default" },
      { seat: "codex-reviewer@starter", provider: "codex", model: "gpt-4o", permissions: "team-default" }
    ]
  },
  {
    name: "workshop",
    lead: "orch-lead@workshop",
    agents: [
      { seat: "orch-lead@workshop", provider: "claude", model: "claude-3.5-sonnet", permissions: "broad" },
      { seat: "builder@workshop", provider: "claude", model: "claude-3.5-sonnet", permissions: "broad" },
      { seat: "qa@workshop", provider: "codex", model: "gpt-4o", permissions: "broad" },
      { seat: "reviewer@workshop", provider: "claude", model: "claude-3.5-sonnet", permissions: "broad" }
    ],
    bundle: "workshop"
  },
  {
    name: "factory",
    lead: "orch-lead@factory",
    agents: [
      { seat: "orch-lead@factory", provider: "claude", model: "claude-3.5-sonnet", permissions: "broad" },
      { seat: "advisor@factory", provider: "claude", model: "claude-3.5-sonnet", permissions: "broad" },
      { seat: "build@factory", provider: "claude", model: "claude-3.5-sonnet", permissions: "broad" },
      { seat: "qa@factory", provider: "codex", model: "gpt-4o", permissions: "broad" },
      { seat: "design@factory", provider: "claude", model: "claude-3.5-sonnet", permissions: "broad" },
      { seat: "reviewer1@factory", provider: "claude", model: "claude-3.5-sonnet", permissions: "broad" },
      { seat: "reviewer2@factory", provider: "codex", model: "gpt-4o", permissions: "broad" }
    ]
  }
];

export const DEFAULT_OPENRIG_CONFIG: OpenRigConfig = {
  providers: ["claude", "codex"],
  teams: DEFAULT_OPENRIG_TEAMS,
  sdlcMode: "simple",
  hosts: [{ id: "local", name: "Local Host", transport: "ssh" }]
};