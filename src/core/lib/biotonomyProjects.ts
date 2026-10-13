// src/core/lib/biotonomyProjects.ts
// Catálogo 17 proyectos Biotonomy con métricas y nivel Virginia

export interface BiotonomyProject {
  id: string;
  name: string;
  location: { city: string; country: string; coords?: [number, number] };
  type: "residential" | "commercial" | "cultural" | "hospitality" | "infrastructure" | "retail";
  status: "completed" | "operational" | "in-progress";
  year: number;
  metrics: {
    waterRecyclingPct?: number;
    energyReductionPct?: number;
    coolingReductionPct?: number;
    livingWallAreaM2?: number;
    carbonNegative?: boolean;
    offGrid?: boolean;
  };
  virginiaLevel: 1 | 2 | 3;
  patterns: string[];
}

export const BIOTONOMY_PROJECTS: BiotonomyProject[] = [
  // N1: Residenciales Autónomos
  { id: "austria-home", name: "Autonomous Home", location: { city: "Feldkirchen", country: "Austria" }, type: "residential", status: "completed", year: 2025, metrics: { waterRecyclingPct: 100, energyReductionPct: 62, offGrid: true }, virginiaLevel: 1, patterns: ["greenhouse-corridor-thermal-buffer", "greywater-plant-bed-treatment", "rammed-earth-thermal-mass", "earth-sheltered-south-glazing"] },
  { id: "japan-guesthouse", name: "Autonomous Guest House", location: { city: "Mima", country: "Japan", coords: [34.0, 134.2] }, type: "residential", status: "operational", year: 2016, metrics: { waterRecyclingPct: 100, energyReductionPct: 100, offGrid: true }, virginiaLevel: 3, patterns: ["greywater-plant-bed-treatment", "rammed-earth-thermal-mass", "earth-sheltered-south-glazing"] },
  { id: "tokushima-home", name: "Autonomous Guest House (Tokushima)", location: { city: "Tokushima", country: "Japan" }, type: "residential", status: "operational", year: 2016, metrics: { waterRecyclingPct: 100, offGrid: true }, virginiaLevel: 1, patterns: ["greywater-plant-bed-treatment", "rammed-earth-thermal-mass"] },

  // N2: Comunitarios / Culturales
  { id: "lebanon-culture", name: "Self-Sufficient Culture Center", location: { city: "Beib El Chouf", country: "Lebanon", coords: [33.7, 35.5] }, type: "cultural", status: "operational", year: 2019, metrics: { waterRecyclingPct: 100, energyReductionPct: 100, offGrid: true }, virginiaLevel: 2, patterns: ["ferrocement-vault-roof-mass", "local-stone-harvested-on-site", "refugee-local-labour-conflict-resolution", "greywater-plant-bed-treatment"] },

  // N3: Comerciales / Hoteleros / Infraestructura
  { id: "work-by-nature", name: "Work by Nature", location: { city: "Málaga", country: "Spain" }, type: "commercial", status: "operational", year: 2023, metrics: { waterRecyclingPct: 100, coolingReductionPct: 30 }, virginiaLevel: 3, patterns: ["living-wall-evaporative-cooling", "greywater-plant-bed-treatment"] },
  { id: "green-business-park", name: "Green Business Park", location: { city: "Pacific Islands", country: "Pacific" }, type: "commercial", status: "in-progress", year: 2024, metrics: { waterRecyclingPct: 80, energyReductionPct: 25 }, virginiaLevel: 3, patterns: ["living-wall-evaporative-cooling"] },
  { id: "host-by-nature", name: "Host By Nature", location: { city: "Málaga", country: "Spain" }, type: "hospitality", status: "operational", year: 2022, metrics: { waterRecyclingPct: 100 }, virginiaLevel: 3, patterns: ["greywater-plant-bed-treatment", "living-wall-evaporative-cooling"] },
  { id: "nature-based-airport", name: "Nature Based Airport", location: { city: "Bougainville", country: "Pacific" }, type: "infrastructure", status: "in-progress", year: 2024, metrics: { waterRecyclingPct: 100, coolingReductionPct: 40 }, virginiaLevel: 3, patterns: ["living-wall-evaporative-cooling", "greenhouse-corridor-thermal-buffer"] },
  { id: "circular-living", name: "Circular Living", location: { city: "Benahavís", country: "Spain" }, type: "residential", status: "in-progress", year: 2024, metrics: { carbonNegative: true }, virginiaLevel: 3, patterns: ["ai-robotic-construction-nature"] },
  { id: "coral-reef-resort", name: "Coral Reef Resort", location: { city: "Pacific Island", country: "Pacific" }, type: "hospitality", status: "in-progress", year: 2024, metrics: { carbonNegative: true }, virginiaLevel: 3, patterns: ["self-healing-concrete-carbon-negative"] },
  { id: "mariposa-hotel", name: "Mariposa Hotel", location: { city: "Málaga", country: "Spain" }, type: "hospitality", status: "operational", year: 2023, metrics: { waterRecyclingPct: 100, livingWallAreaM2: 100, coolingReductionPct: 30 }, virginiaLevel: 3, patterns: ["living-wall-evaporative-cooling", "greywater-plant-bed-treatment"] },
  { id: "aldi-supermarket", name: "Aldi Supermarket", location: { city: "Málaga", country: "Spain" }, type: "retail", status: "operational", year: 2023, metrics: { waterRecyclingPct: 80, livingWallAreaM2: 500 }, virginiaLevel: 3, patterns: ["living-wall-evaporative-cooling"] },
  { id: "novotel", name: "Novotel by Accor", location: { city: "Madrid", country: "Spain" }, type: "hospitality", status: "operational", year: 2022, metrics: { waterRecyclingPct: 60, livingWallAreaM2: 200, coolingReductionPct: 30 }, virginiaLevel: 3, patterns: ["living-wall-evaporative-cooling", "greywater-plant-bed-treatment"] },
  { id: "santander-office", name: "Santander Office", location: { city: "Málaga", country: "Spain" }, type: "commercial", status: "operational", year: 2023, metrics: { livingWallAreaM2: 150 }, virginiaLevel: 3, patterns: ["living-wall-evaporative-cooling"] },
  { id: "onenext-office", name: "OneNext Office", location: { city: "Málaga", country: "Spain" }, type: "commercial", status: "operational", year: 2023, metrics: { livingWallAreaM2: 180 }, virginiaLevel: 3, patterns: ["living-wall-evaporative-cooling"] },
  { id: "melia-hotel", name: "Melia Hotel", location: { city: "Torremolinos", country: "Spain" }, type: "hospitality", status: "operational", year: 2023, metrics: { coolingReductionPct: 25 }, virginiaLevel: 3, patterns: ["living-wall-evaporative-cooling"] }
];

export function projectsByVirginiaLevel(level: 1 | 2 | 3): BiotonomyProject[] {
  return BIOTONOMY_PROJECTS.filter(p => p.virginiaLevel === level);
}

export function totalMetricsByLevel(level: 1 | 2 | 3): Record<string, number> {
  const projects = projectsByVirginiaLevel(level);
  const totals: Record<string, number> = {};
  for (const p of projects) {
    for (const [k, v] of Object.entries(p.metrics)) {
      if (typeof v === "number") totals[k] = (totals[k] || 0) + v;
    }
  }
  return totals;
}