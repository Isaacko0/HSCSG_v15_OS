// src/core/state/biotonomy.ts
// Zustand slice para estado Biotonomy

import { create } from "zustand";
import { BiotonomyPattern } from "@/core/lib/biotonomyPatterns";
import { BiotonomyProject } from "@/core/lib/biotonomyProjects";
import { BiotonomyKPIs } from "@/core/lib/biotonomyMetrics";

export interface BiotonomyState {
  patterns: BiotonomyPattern[];
  projects: BiotonomyProject[];
  baselineKPIs: BiotonomyKPIs;
  selectedLevel: 1 | 2 | 3 | "ALL";
  caasStreamRegistered: boolean;
  lastSync: number;
  loadPatterns: (patterns: BiotonomyPattern[]) => void;
  loadProjects: (projects: BiotonomyProject[]) => void;
  setSelectedLevel: (level: 1 | 2 | 3 | "ALL") => void;
  registerCaaSStream: () => void;
  updateBaselineKPIs: (kpis: Partial<BiotonomyKPIs>) => void;
}

export const initialBiotonomyState: Omit<BiotonomyState, "loadPatterns" | "loadProjects" | "setSelectedLevel" | "registerCaaSStream" | "updateBaselineKPIs"> = {
  patterns: [],
  projects: [],
  baselineKPIs: {
    waterRecycledLitres: 271_000_000,
    energyReductionPct: 22,
    yearsProven: 9,
    projectsCount: 22,
    awards: ["UN", "EU", "Spanish Gov", "Málaga City", "Forbes", "BBVA"]
  },
  selectedLevel: "ALL",
  caasStreamRegistered: false,
  lastSync: 0
};

export const useBiotonomyStore = create<BiotonomyState>()((set) => ({
  ...initialBiotonomyState,
  loadPatterns: (patterns) => set({ patterns }),
  loadProjects: (projects) => set({ projects }),
  setSelectedLevel: (selectedLevel) => set({ selectedLevel }),
  registerCaaSStream: () => set({ caasStreamRegistered: true, lastSync: Date.now() }),
  updateBaselineKPIs: (kpis) => set((state) => ({ baselineKPIs: { ...state.baselineKPIs, ...kpis } })),
}));

export const makeBiotonomyState = () => initialBiotonomyState;