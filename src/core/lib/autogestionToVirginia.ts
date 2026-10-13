// src/core/lib/autogestionToVirginia.ts
// Trabajo Autogestionado → Virginia Network + CaaS

export interface AutogestionProject {
  name: string;
  type: "cooperativa" | "moneda-social" | "comercio-justo" | "autoconstruccion" | "tecnologia-social" | "mercado-solidario" | "educacion" | "red-internacional";
  location: string;
  participants: number;
  governance: "asamblea" | "consejo-editorial" | "red-internacional";
  virginiaLevel: 1 | 2 | 3;
  caasStream: boolean;
  awards?: string[];
}

export const AUTOGESTION_PROJECTS: AutogestionProject[] = [
  {
    name: "Cooperativa Unión Solidaria de Trabajadores (Avellaneda)",
    type: "cooperativa",
    location: "Avellaneda, Argentina",
    participants: 150,
    governance: "asamblea",
    virginiaLevel: 2,
    caasStream: true,
    awards: ["Premio Cultura y Democracia Participativa 2011", "Premio Democracia Participativa 2013"]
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
    name: "Foro Hacia Otra Economía (FHOE)",
    type: "tecnologia-social",
    location: "Multiactoral (Nacional/Local)",
    participants: 500,
    governance: "asamblea",
    virginiaLevel: 3,
    caasStream: true
  }
];

export interface VirginiaNode {
  id: string;
  name: string;
  level: 1 | 2 | 3;
  type: "AUTOGESTION";
  metrics: {
    participants: number;
    governanceScore: number;
    caasContribution: number;
  };
  caasStream?: {
    id: string;
    touchesBaseMaterial: boolean;
    roiVerified: boolean;
    pgsPositive: boolean;
  };
}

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
      touchesBaseMaterial: false,
      roiVerified: !!(p.awards && p.awards.length > 0),
      pgsPositive: true
    } : undefined
  }));
}

// Monedas Sociales
export interface MonedaSocial {
  nombre: string;
  tipo: "trueque" | "credito-mutuo" | "tiempo" | "comunitaria";
  region: string;
  equivalencia: "1:1 ARS" | "hora:hora" | "unidad:unidad";
  znuEquivalent: number;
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

export interface MonedaSocialTransaction {
  moneda: string;
  from: string;
  to: string;
  amount: number;
  znuAmount: number;
  type: "credito-mutuo" | "trueque" | "tiempo" | "comunitaria";
}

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