// src/core/state/fsmet.ts
// Zustand slice para FSMET / Doctorado

import { create } from "zustand";
import { DoctoradoModule, FSMETEvent, GaiaCircleConfig, DOCTORADO_MODULES, FSMET_EVENTS, fsmetToGaiaCircles, doctoradoToALRACConfig, ALRACSimulationConfig } from "@/core/lib/doctoradoToALRAC";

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
  setCurrentModule: (index: number) => void;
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
  })),
  setCurrentModule: (index) => set({ currentModule: index })
}));

export const makeFSMEState = () => ({
  doctoradoModules: [],
  fsmetEvents: [],
  gaiaCircles: [],
  alracConfig: null,
  currentModule: 0
});