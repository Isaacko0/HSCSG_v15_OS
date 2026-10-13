// src/core/state/mass.ts
// Zustand slice para estado MASS

import { create } from "zustand";
import { MASSWorkflow, MASSState, Feedback, MASSTrajectory, MASSTrainingConfig, ResearchTask, Workspace } from "@/core/lib/massInnerLoop";

export interface MASSSliceState {
  // Inner Loop
  massState: MASSState;
  // Outer Loop
  trajectories: MASSTrajectory[];
  trainingConfig: MASSTrainingConfig;
  currentModel: string;
  cyclesCompleted: number;
  isRunning: boolean;
  
  // Actions - Inner Loop
  setChampion: (workflow: MASSWorkflow) => void;
  addCandidate: (workflow: MASSWorkflow) => void;
  setCurrentTask: (task: ResearchTask) => void;
  addFeedback: (feedback: Feedback) => void;
  incrementIteration: () => void;
  
  // Actions - Outer Loop
  recordTrajectory: (trajectory: MASSTrajectory) => void;
  setTrajectories: (trajectories: MASSTrajectory[]) => void;
  setTrainingConfig: (config: Partial<MASSTrainingConfig>) => void;
  setCurrentModel: (model: string) => void;
  incrementCycle: () => void;
  setRunning: (running: boolean) => void;
  
  // Reset
  resetMass: () => void;
}

export const initialMassState: MASSState = {
  champion: null,
  candidates: [],
  iteration: 0,
  feedbackHistory: [],
  currentTaskId: null
};

export const defaultTrainingConfig: MASSTrainingConfig = {
  baseModel: "Qwen3.6-27B",
  loraRank: 64,
  loraAlpha: 16,
  loraDropout: 0.1,
  epochs: 3,
  learningRate: 2e-4,
  batchSize: 4,
  trajectoriesPerTask: 18,
  trainingTokens: 28_800_000,
  validationSplit: 1/16,
  maxSeqLength: 8192,
  gradientAccumulationSteps: 4,
  warmupSteps: 100,
  optimizer: "adamw_8bit",
  scheduler: "cosine",
  mixedPrecision: "bf16",
  saveSteps: 500,
  evalSteps: 500,
  loggingSteps: 50,
  outputDir: "./mass_checkpoints"
};

export const useMASSStore = create<MASSSliceState>()((set) => ({
  massState: initialMassState,
  trajectories: [],
  trainingConfig: defaultTrainingConfig,
  currentModel: "Qwen3.6-27B",
  cyclesCompleted: 0,
  isRunning: false,
  
  // Inner Loop Actions
  setChampion: (workflow) => set((state) => ({
    massState: { ...state.massState, champion: workflow }
  })),
  addCandidate: (workflow) => set((state) => ({
    massState: { ...state.massState, candidates: [...state.massState.candidates, workflow] }
  })),
  setCurrentTask: (task) => set((state) => ({
    massState: { ...state.massState, currentTaskId: task.id }
  })),
  addFeedback: (feedback) => set((state) => ({
    massState: { 
      ...state.massState, 
      feedbackHistory: [...state.massState.feedbackHistory, feedback] 
    }
  })),
  incrementIteration: () => set((state) => ({
    massState: { ...state.massState, iteration: state.massState.iteration + 1 }
  })),
  
  // Outer Loop Actions
  recordTrajectory: (trajectory) => set((state) => ({
    trajectories: [...state.trajectories, trajectory]
  })),
  setTrajectories: (trajectories) => set({ trajectories }),
  setTrainingConfig: (config) => set((state) => ({
    trainingConfig: { ...state.trainingConfig, ...config }
  })),
  setCurrentModel: (model) => set({ currentModel: model }),
  incrementCycle: () => set((state) => ({
    cyclesCompleted: state.cyclesCompleted + 1,
    currentModel: `Qwen3.6-27B-mass-v${state.cyclesCompleted + 1}`
  })),
  setRunning: (running) => set({ isRunning: running }),
  
  resetMass: () => set({
    massState: initialMassState,
    trajectories: [],
    cyclesCompleted: 0,
    currentModel: "Qwen3.6-27B",
    isRunning: false
  })
}));

export const makeMASSState = () => ({
  massState: initialMassState,
  trajectories: [],
  trainingConfig: defaultTrainingConfig,
  currentModel: "Qwen3.6-27B",
  cyclesCompleted: 0,
  isRunning: false
});

// Hook para usar en componentes
export function useMASSStore() {
  return useMASSStore();
}