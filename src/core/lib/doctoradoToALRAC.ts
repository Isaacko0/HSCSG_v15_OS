// src/core/lib/doctoradoToALRAC.ts
// Doctorado Economías Transformadoras → ALRAC Simulation

export interface DoctoradoModule {
  id: string;
  name: string;
  axis: "formacion" | "investigacion" | "pedagogia" | "interculturalidad";
  durationMonths: number;
  async: boolean;
  interculturalGroups: string[];
  alracExperiment: string;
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

export interface ALRACSimulationConfig {
  cycles: number;
  totalMonths: number;
  experiments: string[];
  intercultural: boolean;
  async: boolean;
  noAcademicDegreeRequired: boolean;
  commonHorizon: string;
}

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

export function getModuleByIndex(modules: DoctoradoModule[], index: number): DoctoradoModule | null {
  if (index >= 0 && index < modules.length) return modules[index];
  return null;
}