// src/app/screens/BiotonomyIntegration.tsx
// Pantalla de integración Biotonomy → HSCSG

import { useBiotonomyStore } from "@/core/state/biotonomy";
import { projectsByVirginiaLevel } from "@/core/lib/biotonomyProjects";
import { matchPatternsToVirginiaLevel } from "@/core/lib/biotonomyPatterns";
import { biotonomyAsCaaSStream, biotonomyToZNU } from "@/core/lib/biotonomyMetrics";
import { Card, Badge, Btn, SectionTitle } from "@/components/ui";
import { MapPin, Droplet, Zap, Leaf, Award, Users, Home, Building, TreePine } from "lucide-react";
import { useState } from "react";

export function BiotonomyIntegration() {
  const { 
    selectedLevel, 
    setSelectedLevel, 
    registerCaaSStream, 
    caasStreamRegistered 
  } = useBiotonomyStore();
  const [activeTab, setActiveTab] = useState<1|2|3>(1);

  const levels = [
    { value: "ALL" as const, label: "Todos", icon: TreePine },
    { value: 1 as const, label: "N1 Hogares", icon: Home },
    { value: 2 as const, label: "N2 Comunitarios", icon: Users },
    { value: 3 as const, label: "N3 Comerciales", icon: Building }
  ];

  const handleLevelChange = (level: 1|2|3|"ALL") => {
    setSelectedLevel(level);
    if (level !== "ALL") setActiveTab(level);
  };

  const caasStream = biotonomyAsCaaSStream();
  const znuCredits = biotonomyToZNU({
    waterRecycledLitres: 271_000_000,
    energyReductionPct: 22,
    yearsProven: 9,
    projectsCount: 22,
    awards: ["UN", "EU", "Spanish Gov", "Málaga City", "Forbes", "BBVA"]
  });

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Biotonomy → HSCSG Integration</h1>
        <div className="flex gap-2">
          {levels.map(l => (
            <button
              key={l.value}
              onClick={() => handleLevelChange(l.value)}
              className={`px-3 py-1 rounded text-sm flex items-center gap-1 ${
                selectedLevel === l.value
                  ? "bg-emerald-600 text-white"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              <l.icon className="w-4 h-4" />
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs Biotonomy */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="Agua Reciclada">
          <div className="flex items-center gap-2 mb-2">
            <Droplet className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold">271M+ L</div>
          <div className="text-xs text-muted-foreground">→ {znuCredits.znuWaterCredit.toFixed(3)} ZNU</div>
        </Card>
        <Card title="Reducción Energía">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-4 w-4 text-yellow-500" />
          </div>
          <div className="text-2xl font-bold">22%</div>
          <div className="text-xs text-muted-foreground">→ {znuCredits.znuEnergyCredit.toFixed(2)} ZNU</div>
        </Card>
        <Card title="Años Probados">
          <div className="flex items-center gap-2 mb-2">
            <Award className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold">9</div>
          <div className="text-xs text-muted-foreground">→ {znuCredits.znuTimeCredit.toFixed(1)} ZNU</div>
        </Card>
        <Card title="Proyectos Verdes">
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="h-4 w-4 text-green-500" />
          </div>
          <div className="text-2xl font-bold">22+</div>
          <div className="text-xs text-muted-foreground">→ {znuCredits.znuProjectCredit.toFixed(1)} ZNU</div>
        </Card>
      </div>

      {/* CaaS Stream Registration */}
      <Card title="CaaS Stream: Biotonomy Portfolio" className="border-emerald-500/50 bg-emerald-500/5">
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">ZNU Total</div>
              <div className="font-bold text-lg">{caasStream.znuAmount.toFixed(3)} ZNU</div>
            </div>
            <div>
              <div className="text-muted-foreground">AUT Contribution</div>
              <div className="font-bold">{caasStream.autContribution.toFixed(3)} ZNU</div>
            </div>
            <div>
              <div className="text-muted-foreground">CDS Contribution</div>
              <div className="font-bold">{caasStream.cdsContribution.toFixed(3)} ZNU</div>
            </div>
            <div>
              <div className="text-muted-foreground">Leyes MJ</div>
              <div className="flex gap-1">
                <Badge color={caasStream.touchesBaseMaterial ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/20 text-emerald-300"}>MJ I: {caasStream.touchesBaseMaterial ? "❌" : "✅"}</Badge>
                <Badge color={caasStream.roiVerified ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"}>MJ II: {caasStream.roiVerified ? "✅" : "❌"}</Badge>
                <Badge color={caasStream.pgsPositive ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"}>MJ III: {caasStream.pgsPositive ? "✅" : "❌"}</Badge>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-xs text-muted-foreground">
            <div>Agua: {znuCredits.znuWaterCredit.toFixed(3)} ZNU</div>
            <div>Energía: {znuCredits.znuEnergyCredit.toFixed(3)} ZNU</div>
            <div>Tiempo: {znuCredits.znuTimeCredit.toFixed(3)} ZNU</div>
            <div>Proyectos: {znuCredits.znuProjectCredit.toFixed(3)} ZNU</div>
            <div>Premios: {znuCredits.znuAwardCredit.toFixed(3)} ZNU</div>
          </div>
          {!caasStreamRegistered && (
            <Btn onClick={registerCaaSStream} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
              Registrar CaaS Stream (AUT×CDS gated)
            </Btn>
          )}
        </div>
      </Card>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-[var(--line)] pb-2 mb-4">
        {[
          { value: 1, label: "N1: Hogares Autónomos" },
          { value: 2, label: "N2: Hubs Comunitarios" },
          { value: 3, label: "N3: Comerciales/Infra" }
        ].map(t => (
          <Btn
            key={t.value}
            variant={activeTab === t.value ? "primary" : "ghost"}
            onClick={() => setActiveTab(t.value as 1|2|3)}
            className="text-sm"
          >
            {t.label}
          </Btn>
        ))}
      </div>

      {/* Contenido por Nivel */}
      <div className="space-y-6">
        {([1, 2, 3] as const).filter(l => l === activeTab).map(level => (
          <div key={level} className="space-y-6">
            <SectionTitle>Patrones Regenerativos Nivel {level}</SectionTitle>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {matchPatternsToVirginiaLevel(level).map(pattern => (
                <Card key={pattern.id} className="border-l-4 border-emerald-500">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-sm">{pattern.name}</h3>
                    <Badge color="border-[var(--line)] text-[var(--mut)]">{pattern.category}</Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="text-muted-foreground">Proyecto: {pattern.sourceProject}</div>
                    <div className="grid grid-cols-2 gap-1">
                      {Object.entries(pattern.metrics).map(([k, v]) => (
                        <div key={k} className="text-xs">
                          <span className="text-muted-foreground">{k}: </span>
                          <span className="font-medium">{typeof v === "number" ? (v * 100).toFixed(0) + "%" : v}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-1 flex-wrap">
                      {pattern.nivel === "ALL" ? (
                        <Badge color="bg-sky-500/20 text-sky-300">N1+N2+N3</Badge>
                      ) : (
                        <Badge color="border-[var(--line)] text-[var(--mut)]">N{pattern.nivel}</Badge>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Proyectos del nivel */}
            <div className="pt-4 border-t border-[var(--line)]">
              <SectionTitle>Proyectos Nivel {level} ({projectsByVirginiaLevel(level).length})</SectionTitle>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                {projectsByVirginiaLevel(level).map(p => (
                  <Card key={p.id} className="p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-sm">{p.name}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {p.location.city}, {p.location.country}
                        </p>
                      </div>
                      <Badge color={
                        p.status === "operational" ? "bg-emerald-500/20 text-emerald-300" :
                        p.status === "completed" ? "bg-sky-500/20 text-sky-300" :
                        "bg-amber-500/20 text-amber-300"
                      }>
                        {p.status}
                      </Badge>
                    </div>
                    <div className="flex gap-1 flex-wrap">
                      {Object.entries(p.metrics).filter(([,v]) => typeof v === "number").map(([k,v]) => (
                        <Badge key={k} color="border-[var(--line)] text-[var(--mut)]">
                          {k}: {v}%
                        </Badge>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}