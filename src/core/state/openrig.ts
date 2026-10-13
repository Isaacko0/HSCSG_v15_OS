// src/core/state/openrig.ts
// Zustand slice para OpenRig

import { create } from "zustand";
import { OpenRigConfig, OpenRigTeam, OpenRigAgent, DEFAULT_OPENRIG_CONFIG, DEFAULT_OPENRIG_TEAMS } from "@/core/lib/openrigIntegration";

export interface OpenRigState {
  config: OpenRigConfig;
  teams: OpenRigTeam[];
  activeTeam: string | null;
  daemonRunning: boolean;
  tuiOpen: boolean;
  
  setConfig: (config: OpenRigConfig) => void;
  addTeam: (team: OpenRigTeam) => void;
  setActiveTeam: (name: string) => void;
  setDaemonRunning: (running: boolean) => void;
  setTUIOpen: (open: boolean) => void;
  launchTeam: (teamName: string, cwd: string) => Promise<void>;
  stopTeam: (teamName: string) => Promise<void>;
}

export const useOpenRigStore = create<OpenRigState>((set, get) => ({
  config: DEFAULT_OPENRIG_CONFIG,
  teams: DEFAULT_OPENRIG_TEAMS,
  activeTeam: null,
  daemonRunning: false,
  tuiOpen: false,
  
  setConfig: (config) => set({ config }),
  addTeam: (team) => set((state) => ({ teams: [...state.teams, team] })),
  setActiveTeam: (name) => set({ activeTeam: name }),
  setDaemonRunning: (running) => set({ daemonRunning: running }),
  setTUIOpen: (open) => set({ tuiOpen: open }),
  
  launchTeam: async (teamName, cwd) => {
    const team = get().teams.find(t => t.name === teamName);
    if (!team) return;
    console.log(`Launching OpenRig team ${teamName} in ${cwd}`);
    // En producción: rig up <team> --cwd <cwd>
    set({ activeTeam: teamName, daemonRunning: true });
  },
  
  stopTeam: async (teamName) => {
    console.log(`Stopping OpenRig team ${teamName}`);
    // En producción: rig down <team>
    set({ activeTeam: null, daemonRunning: false });
  }
}));

export const makeOpenRigState = () => ({
  config: DEFAULT_OPENRIG_CONFIG,
  teams: DEFAULT_OPENRIG_TEAMS,
  activeTeam: null,
  daemonRunning: false,
  tuiOpen: false
});