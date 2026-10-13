// src/core/lib/fsmetToGaia.ts
// FSMET Events → Gaia Union Circles

export interface FSMETEvent {
  name: string;
  type: "foro-social" | "pre-fsmet" | "fsmet" | "dialogos-globales" | "encuentro-nacional" | "foro-hacia-otra-economia";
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
    type: "foro-hacia-otra-economia",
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

export interface GaiaCircleConfig {
  name: string;
  size: number;
  capitals: {
    social: number;
    cultural?: number;
    knowledge?: number;
    political?: number;
  };
  bounties: GaiaBounty[];
}

export interface GaiaBounty {
  title: string;
  need: string;
  znuReward: number;
}

export function fsmetToGaiaCircles(events: FSMETEvent[]): GaiaCircleConfig[] {
  return events.map(e => e.gaiaMapping);
}

export function fsmetEventToALRACExperiment(event: FSMETEvent): string {
  const mapping: Record<string, string> = {
    "fsmet": "experimento-4-simulacion-4agent",
    "pre-fsmet": "experimento-1-consorcio-transduccion",
    "dialogos-globales": "experimento-3-gobernanza-distribuida",
    "foro-hacia-otra-economia": "experimento-2-coordinacion-nodos"
  };
  return mapping[event.type] || "experimento-custom";
}