// src/app/screens/OpenRigDashboard.tsx
// Pantalla OpenRig Dashboard

import { useOpenRigStore } from "@/core/state/openrig";
import { useAgentMesh } from "@/core/state/agentMesh";
import { Card, Badge, Btn, SectionTitle, Bar } from "@/components/ui";
import { Terminal, Server, GitBranch, Play, Pause, Settings, Users, Zap, ChevronRight } from "lucide-react";

export function OpenRigDashboard() {
  const { config, teams, activeTeam, daemonRunning, tuiOpen, setConfig, addTeam, setActiveTeam, setDaemonRunning, setTUIOpen, launchTeam, stopTeam } = useOpenRigStore();
  const { agents } = useAgentMesh();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Terminal className="h-6 w-6 text-emerald-400" />
            OpenRig Integration
          </h1>
          <p className="text-sm text-muted-foreground">
            Agent harness orchestration · Self-hosted · Apache 2.0 · Claude Code + Codex
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge color={daemonRunning ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"}>
            {daemonRunning ? "Daemon Activo" : "Daemon Detenido"}
          </Badge>
          <Badge color={tuiOpen ? "bg-cyan-500/20 text-cyan-300" : "bg-muted text-muted-foreground"}>
            {tuiOpen ? "TUI Abierto" : "TUI Cerrado"}
          </Badge>
        </div>
      </div>

      {/* Quick Actions */}
      <Card title={<span className="flex items-center gap-2"><Zap className="w-5 h-5" /> Acciones Rápidas</span>}>
        <div className="flex gap-2 flex-wrap">
          <Btn onClick={() => setDaemonRunning(true)} disabled={daemonRunning}>
            <Play className="w-4 h-4 mr-1" /> Iniciar Daemon
          </Btn>
          <Btn onClick={() => setDaemonRunning(false)} disabled={!daemonRunning} variant="ghost">
            <Pause className="w-4 h-4 mr-1" /> Detener Daemon
          </Btn>
          <Btn onClick={() => setTUIOpen(true)} disabled={!daemonRunning}>
            <Terminal className="w-4 h-4 mr-1" /> Abrir TUI (Kernel Operator)
          </Btn>
          <Btn variant="ghost" onClick={() => setTUIOpen(false)} disabled={!tuiOpen}>
            Cerrar TUI
          </Btn>
        </div>
      </Card>

      {/* Teams */}
      <Card title={<span className="flex items-center gap-2"><Users className="w-5 h-5" /> Equipos (Rigs) — {teams.length}</span>}>
        <div className="grid gap-4 md:grid-cols-3">
          {teams.map(t => (
            <Card 
              key={t.name} 
              className={activeTeam === t.name ? "border-emerald-400 bg-emerald-500/5 cursor-pointer" : "cursor-pointer"} 
              onClick={() => setActiveTeam(t.name)}
            >
              <div className="font-medium flex items-center gap-2">
                <GitBranch className="w-4 h-4" />
                {t.name}
              </div>
              <div className="text-sm text-muted-foreground">{t.agents.length} agentes · Lead: {t.lead}</div>
              {t.bundle && <Badge color="bg-sky-500/20 text-sky-300" className="mt-1 text-xs">Bundle: {t.bundle}</Badge>}
              <Btn size="sm" className="mt-2 w-full" onClick={(e) => { e.stopPropagation(); launchTeam(t.name, "."); }} disabled={!daemonRunning}>
                <Zap className="w-3 h-3 mr-1" /> Lanzar
              </Btn>
            </Card>
          ))}
        </div>
      </Card>

      {/* Active Team Detail */}
      {activeTeam && (
        <Card title={<span className="flex items-center gap-2"><Zap className="w-5 h-5" /> Equipo Activo: {activeTeam}</span>}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="p-3 bg-[var(--surf2)] rounded-xl">
                <div className="text-muted-foreground">Asientos Activos</div>
                <div className="font-bold">{agents.filter(a => a.status === "active").length}</div>
              </div>
              <div className="p-3 bg-[var(--surf2)] rounded-xl">
                <div className="text-muted-foreground">Total Asientos</div>
                <div className="font-bold">{agents.length}</div>
              </div>
              <div className="p-3 bg-[var(--surf2)] rounded-xl">
                <div className="text-muted-foreground">Hosts Registrados</div>
                <div className="font-bold">{config.hosts.length}</div>
              </div>
              <div className="p-3 bg-[var(--surf2)] rounded-xl">
                <div className="text-muted-foreground">Modo SDLC</div>
                <div className="font-bold">{config.sdlcMode}</div>
              </div>
            </div>

            <div className="flex gap-2">
              <Btn onClick={() => stopTeam(activeTeam)} disabled={!daemonRunning} variant="ghost">
                <Pause className="w-4 h-4 mr-1" /> Detener Equipo
              </Btn>
            </div>
          </div>
        </Card>
      )}

      {/* SDLC Conventions */}
      <Card title={<span className="flex items-center gap-2"><Settings className="w-5 h-5" /> SDLC Conventions (Part A / Part B)</span>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/30">
            <h4 className="font-medium text-emerald-400 mb-2">Part A: Simple SDLC (Siempre · Default)</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Intent → Build → Verify → Handoff</li>
              <li>• Verify whole outcome at completion</li>
              <li>• Independent QA solo cuando se selecciona</li>
              <li>• Mini-requirements + Proof contract (P1 default)</li>
              <li>• Wave model: slices paralelas, integrador serial</li>
            </ul>
          </div>
          <div className="p-4 bg-amber-500/5 rounded-xl border border-amber-500/30">
            <h4 className="font-medium text-amber-400 mb-2">Part B: Rigorous Overlay (Solo Asignado)</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Proof contract format + C1 drops</li>
              <li>• Plan-lock + Proof-lock</li>
              <li>• Role contracts (Planner/Builder/QA)</li>
              <li>• Planning dial P1-P4</li>
              <li>• Two reviewers, different vantages</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Mapping a HSCSG */}
      <Card title={<span className="flex items-center gap-2"><ChevronRight className="w-5 h-5" /> Mapeo OpenRig → HSCSG</span>}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="p-3 bg-[var(--surf2)] rounded-xl">
            <div className="text-muted-foreground">AgentMesh</div>
            <div className="font-bold">Seats ↔ Agents</div>
          </div>
          <div className="p-3 bg-[var(--surf2)] rounded-xl">
            <div className="text-muted-foreground">Autómata</div>
            <div className="font-bold">Soul + BotActions</div>
          </div>
          <div className="p-3 bg-[var(--surf2)] rounded-xl">
            <div className="text-muted-foreground">MASS Inner Loop</div>
            <div className="font-bold">Workflow Execution</div>
          </div>
          <div className="p-3 bg-[var(--surf2)] rounded-xl">
            <div className="text-muted-foreground">MASS Outer Loop</div>
            <div className="font-bold">SDLC → Fine-tuning</div>
          </div>
        </div>
      </Card>
    </div>
  );
}