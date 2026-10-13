// src/core/state/autogestion.ts
// Zustand slice para Autogestión

import { create } from "zustand";
import { AutogestionProject, VirginiaNode, MONEDAS_SOCIALES, autogestionToVirginiaNodes, monedaSocialToZNU, trustlineToMonedaSocial } from "@/core/lib/autogestionToVirginia";

export interface AutogestionState {
  projects: AutogestionProject[];
  selectedProject: string | null;
  virginiaNodes: VirginiaNode[];
  monedasSociales: typeof MONEDAS_SOCIALES;
  
  loadProjects: (projects: AutogestionProject[]) => void;
  selectProject: (id: string) => void;
  registerCaaSStreams: () => void;
  convertMonedaToZNU: (monedaNombre: string, cantidad: number) => number;
  convertTrustlineToMoneda: (trustline: { a: string; b: string; creditGiven: number; creditReceived: number }, monedaNombre: string) => { moneda: string; from: string; to: string; amount: number; znuAmount: number; type: string };
}

export const useAutogestionStore = create<AutogestionState>((set, get) => ({
  projects: [],
  selectedProject: null,
  virginiaNodes: [],
  monedasSociales: MONEDAS_SOCIALES,
  
  loadProjects: (projects) => set({ projects }),
  selectProject: (id) => set({ selectedProject: id }),
  registerCaaSStreams: () => set((state) => ({
    virginiaNodes: autogestionToVirginiaNodes(state.projects)
  })),
  convertMonedaToZNU: (monedaNombre, cantidad) => {
    const moneda = get().monedasSociales.find(m => m.nombre === monedaNombre);
    return moneda ? monedaSocialToZNU(moneda, cantidad) : 0;
  },
  convertTrustlineToMoneda: (trustline, monedaNombre) => {
    const moneda = get().monedasSociales.find(m => m.nombre === monedaNombre);
    if (!moneda) return { moneda: "", from: "", to: "", amount: 0, znuAmount: 0, type: "" };
    return trustlineToMonedaSocial(trustline, moneda);
  }
}));

export const makeAutogestionState = () => ({
  projects: [],
  selectedProject: null,
  virginiaNodes: [],
  monedasSociales: MONEDAS_SOCIALES
});