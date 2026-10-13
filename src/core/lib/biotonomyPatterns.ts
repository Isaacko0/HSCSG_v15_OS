// src/core/lib/biotonomyPatterns.ts
// Patrones regenerativos Biotonomy mapeados a niveles Virginia (N1/N2/N3)

export interface BiotonomyPattern {
  id: string;
  name: string;
  category: "water" | "energy" | "thermal" | "food" | "social" | "materials";
  metrics: Record<string, number>;
  nivel: "N1" | "N2" | "N3" | "ALL";  // nivel Virginia
  sourceProject: string;
}

export const BIOTONOMY_PATTERNS: BiotonomyPattern[] = [
  {
    id: "greenhouse-corridor-thermal-buffer",
    name: "Greenhouse Corridor as Thermal Buffer",
    category: "thermal",
    metrics: { heatingReduction: 0.62, passiveGain: 1.0 },
    nivel: "ALL",
    sourceProject: "Austria Autonomous Home"
  },
  {
    id: "greywater-plant-bed-treatment",
    name: "Greywater Treatment via Plant Beds",
    category: "water",
    metrics: { recyclingRate: 1.0, treatmentEnergy: 0 },
    nivel: "ALL",
    sourceProject: "Austria + Japan + Lebanon"
  },
  {
    id: "rammed-earth-thermal-mass",
    name: "Rammed Earth Thermal Mass Walls",
    category: "thermal",
    metrics: { tempSwingReduction: 0.85, embodiedCarbon: -0.3 },
    nivel: "N1",
    sourceProject: "Austria + Japan"
  },
  {
    id: "ferrocement-vault-roof-mass",
    name: "Ferrocement Vault Roof as Heat Store",
    category: "thermal",
    metrics: { roofMassContribution: 0.4, structuralEfficiency: 0.9 },
    nivel: "N2",
    sourceProject: "Lebanon Culture Center"
  },
  {
    id: "local-stone-harvested-on-site",
    name: "Local Stone Harvested On-Site",
    category: "materials",
    metrics: { transportEmissions: 0, localEconomyMultiplier: 3.2 },
    nivel: "N2",
    sourceProject: "Lebanon Culture Center"
  },
  {
    id: "refugee-local-labour-conflict-resolution",
    name: "Refugee + Local Labour = Conflict Resolution",
    category: "social",
    metrics: { socialCohesionIndex: 0.94, knowledgeRetention: 1.0 },
    nivel: "N2",
    sourceProject: "Lebanon Culture Center"
  },
  {
    id: "earth-sheltered-south-glazing",
    name: "Earth-Sheltered South-Facing Glazing",
    category: "energy",
    metrics: { heatingDemandReduction: 0.62, coolingDemandReduction: 0.45 },
    nivel: "N1",
    sourceProject: "Austria Autonomous Home"
  },
  {
    id: "living-wall-evaporative-cooling",
    name: "Living Wall Evaporative Cooling",
    category: "thermal",
    metrics: { coolingReduction: 0.30, airQualityImprovement: 0.40 },
    nivel: "N3",
    sourceProject: "Mariposa Hotel / Novotel / Santander Office"
  },
  {
    id: "ai-robotic-construction-nature",
    name: "AI + Robotic Construction with Nature",
    category: "materials",
    metrics: { precisionGain: 0.25, wasteReduction: 0.60 },
    nivel: "N3",
    sourceProject: "Circular Living (Benahavís)"
  },
  {
    id: "self-healing-concrete-carbon-negative",
    name: "Self-Healing Concrete (Carbon Negative)",
    category: "materials",
    metrics: { carbonSequestration: 1.2, maintenanceReduction: 0.80 },
    nivel: "N3",
    sourceProject: "Coral Reef Resort"
  }
];

export function matchPatternsToVirginiaLevel(
  level: 1 | 2 | 3
): BiotonomyPattern[] {
  const nivelStr = `N${level}` as "N1" | "N2" | "N3";
  return BIOTONOMY_PATTERNS.filter(p => p.nivel === nivelStr || p.nivel === "ALL");
}

export function computePatternContribution(
  patterns: BiotonomyPattern[],
  weights: Record<string, number>
): { AUT: number; CDS: number; PGS: number } {
  let AUT = 0, CDS = 0, PGS = 0;
  for (const p of patterns) {
    const w = weights[p.category] || 1;
    for (const [k, v] of Object.entries(p.metrics)) {
      if (k.includes("Autonomy") || k.includes("Reduction") || k.includes("Efficiency") || k.includes("Gain")) {
        AUT += v * w;
      }
      if (k.includes("Local") || k.includes("Social") || k.includes("Retention") || k.includes("Multiplier")) {
        CDS += v * w;
      }
      if (k.includes("Carbon") || k.includes("Sequestration") || k.includes("Generative") || k.includes("Negative")) {
        PGS += v * w;
      }
    }
  }
  return { AUT, CDS, PGS };
}