// src/app/screens/AutogestionVirginia.tsx
// Pantalla Autogestión → Virginia Network + CaaS + Monedas Sociales

import { useAutogestionStore } from "@/core/state/autogestion";
import { Card, Badge, Btn, Bar } from "@/components/ui";
import { Users, Handshake, Globe, Leaf, Zap, Building } from "lucide-react";
import { AUTOGESTION_PROJECTS, MONEDAS_SOCIALES } from "@/core/lib/autogestionToVirginia";

export function AutogestionVirginia() {
  const { projects, selectedProject, virginiaNodes, loadProjects, selectProject, registerCaaSStreams } = useAutogestionStore();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Handshake className="h-6 w-6 text-emerald-400" />
          Trabajo Autogestionado → Virginia Network
        </h1>
        <Btn onClick={() => { loadProjects(AUTOGESTION_PROJECTS); registerCaaSStreams(); }}>
          <Zap className="w-4 h-4 mr-1" /> Cargar Proyectos + Registrar CaaS
        </Btn>
      </div>

      {/* Proyectos Autogestionados */}
      <Card title="Proyectos de Autogestión" className="mb-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(p => (
            <div 
              key={p.name} 
              className={`p-4 bg-[var(--surf2)] rounded-xl cursor-pointer transition-colors ${selectedProject === p.name ? "border-2 border-emerald-400" : "hover:border-emerald-400/50"}`}
              onClick={() => selectProject(p.name)}
              style={{ borderWidth: "1px", borderColor: "var(--line)" }}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium">{p.name}</h4>
                <Badge color="bg-emerald-500/20 text-emerald-300">Nivel {p.virginiaLevel}</Badge>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-1"><Building className="w-3 h-3" /> {p.location}</div>
                <div className="flex items-center gap-1"><Users className="w-3 h-3" /> {p.participants} participantes</div>
                <div className="flex items-center gap-1"><Leaf className="w-3 h-3" /> {p.type}</div>
                <div className="flex items-center gap-1"><Globe className="w-3 h-3" /> {p.governance}</div>
              </div>
              <div className="mt-2 flex gap-1">
                <Badge color={p.caasStream ? "bg-emerald-500/20 text-emerald-300" : "bg-muted text-muted-foreground"}>
                  {p.caasStream ? "CaaS Ready" : "Sin CaaS"}
                </Badge>
                {p.awards && p.awards.length > 0 && <Badge color="bg-amber-500/20 text-amber-300">{p.awards.length} Premio(s)</Badge>}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Virginia Network Integration */}
      <Card title="Nodos Virginia Generados" className="mb-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Nodos Totales</div>
              <div className="font-bold text-2xl">{virginiaNodes.length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Nivel 1 (Individual)</div>
              <div className="font-bold">{virginiaNodes.filter(n => n.level === 1).length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Nivel 2 (Colectivo)</div>
              <div className="font-bold">{virginiaNodes.filter(n => n.level === 2).length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Nivel 3 (Red)</div>
              <div className="font-bold">{virginiaNodes.filter(n => n.level === 3).length}</div>
            </div>
          </div>

          <Bar value={virginiaNodes.filter(n => n.caasStream).length / Math.max(virginiaNodes.length, 1)} color="bg-emerald-500" />
          <div className="text-xs text-muted-foreground">
            {virginiaNodes.filter(n => n.caasStream).length} / {virginiaNodes.length} con CaaS Stream registrado
          </div>

          <div className="grid gap-2 md:grid-cols-3">
            {virginiaNodes.map(n => (
              <div key={n.id} className="p-3 bg-[var(--surf2)] rounded-xl" style={{ borderWidth: "1px", borderColor: "var(--line)" }}>
                <div className="font-medium text-sm">{n.name}</div>
                <div className="text-xs text-muted-foreground">Nivel {n.level} · {n.metrics.participants} participantes</div>
                <div className="mt-1 flex gap-1">
                  <Badge color={n.caasStream ? "bg-emerald-500/20 text-emerald-300" : "bg-muted text-muted-foreground"}>
                    {n.caasStream ? "CaaS ✓" : "CaaS ✗"}
                  </Badge>
                  <Badge color="bg-sky-500/20 text-sky-300">
                    Gov: {n.metrics.governanceScore.toFixed(1)}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Monedas Sociales → ZNU */}
      <Card title="Monedas Sociales → ZNU Ledger" className="mb-6">
        <div className="grid gap-2 md:grid-cols-4">
          {MONEDAS_SOCIALES.map(m => (
            <div key={m.nombre} className="p-3 bg-[var(--surf2)] rounded-xl text-center" style={{ borderWidth: "1px", borderColor: "var(--line)" }}>
              <div className="font-medium">{m.nombre}</div>
              <div className="text-xs text-muted-foreground">{m.tipo} · {m.region}</div>
              <div className="text-sm font-bold mt-1">{m.znuEquivalent} ZNU/unidad</div>
              <div className="text-xs text-muted-foreground">{m.equivalencia}</div>
              <div className="mt-2 flex gap-1 justify-center">
                <Badge color="bg-emerald-500/20 text-emerald-300">
                  {m.znuEquivalent} ZNU = 1 {m.nombre.split(" ")[0]}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Conversor Trustlines ↔ Monedas Sociales */}
      <Card title="Trustlines ↔ Monedas Sociales (Demo)">
        <div className="space-y-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {MONEDAS_SOCIALES.map(m => (
              <div key={m.nombre} className="p-3 bg-[var(--surf2)] rounded-xl" style={{ borderWidth: "1px", borderColor: "var(--line)" }}>
                <div className="font-medium text-sm">{m.nombre}</div>
                <div className="text-xs text-muted-foreground">{m.znuEquivalent} ZNU/unidad</div>
                <div className="mt-2">
                  <label className="block text-xs text-muted-foreground mb-1">Crédito Trustlines (unidades)</label>
                  <input 
                    type="number" 
                    placeholder="100" 
                    className="w-full px-2 py-1 bg-[var(--surf2)] border border-[var(--line)] rounded text-sm"
                    onChange={(e) => {
                      const amount = parseFloat(e.target.value) || 0;
                      const znu = amount * m.znuEquivalent;
                      console.log(`${amount} ${m.nombre} = ${znu.toFixed(4)} ZNU`);
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}