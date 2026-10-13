// src/app/screens/FSMETDoctorado.tsx
// Pantalla FSMET / Doctorado Economías Transformadoras → ALRAC + Gaia Union

import { useFSMEStore } from "@/core/state/fsmet";
import { useGaia } from "@/core/state/gaia";
import { useALRAC } from "@/core/state/alrac";
import { Card, Badge, Btn, Bar } from "@/components/ui";
import { GraduationCap, Globe, Users, Zap, Target, BookOpen, Flag, CircleDollarSign, Users as UsersIcon, Award } from "lucide-react";
import { DOCTORADO_MODULES, FSMET_EVENTS, doctoradoToALRACConfig, fsmetToGaiaCircles, GaiaCircleConfig } from "@/core/lib/doctoradoToALRAC";
import { checkFSMETMJCompliance } from "@/core/lib/tripleMJCompliance";

export function FSMETDoctorado() {
  const { 
    doctoradoModules, fsmetEvents, gaiaCircles, alracConfig, currentModule,
    loadDoctorado, loadFSMETEvents, advanceModule, generateGaiaCircles, buildALRACConfig, setCurrentModule
  } = useFSMEStore();
  const { addCircle, addCapital, addBounty } = useGaia();
  const { runSimulation } = useALRAC();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-emerald-400" />
          FSMET / Doctorado Economías Transformadoras
        </h1>
        <div className="flex gap-2">
          <Btn onClick={() => { loadDoctorado(DOCTORADO_MODULES); loadFSMETEvents(FSMET_EVENTS); buildALRACConfig(); generateGaiaCircles(); }}>
            <Zap className="w-4 h-4 mr-1" /> Cargar Todo
          </Btn>
        </div>
      </div>

      {/* Doctorado Modules */}
      <Card title="Doctorado Economías Transformadoras (14 meses · Asincrónico · Intercultural)" className="mb-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Módulos Totales</div>
              <div className="font-bold text-2xl">{doctoradoModules.length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Meses Totales</div>
              <div className="font-bold">{doctoradoModules.reduce((s, m) => s + m.durationMonths, 0)}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Módulo Actual</div>
              <div className="font-bold">{currentModule + 1} / {doctoradoModules.length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Asincrónico</div>
              <div className="font-bold text-emerald-400">Sí</div>
            </div>
          </div>

          <Bar value={(currentModule + 1) / doctoradoModules.length} color="bg-emerald-500" />
          <div className="text-xs text-muted-foreground">Progreso: Módulo {currentModule + 1} de {doctoradoModules.length}</div>

          <div className="flex gap-2">
            <Btn onClick={advanceModule} disabled={currentModule >= doctoradoModules.length - 1}>
              <Target className="w-4 h-4 mr-1" /> Siguiente Módulo
            </Btn>
            <Btn variant="ghost" onClick={buildALRACConfig}>
              <BookOpen className="w-4 h-4 mr-1" /> Generar Config ALRAC
            </Btn>
            <Btn variant="ghost" onClick={generateGaiaCircles}>
              <UsersIcon className="w-4 h-4 mr-1" /> Generar Círculos Gaia
            </Btn>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {doctoradoModules.map((m, i) => (
              <div key={m.id} className={`p-4 bg-[var(--surf2)] rounded-xl ${i === currentModule ? "border-2 border-emerald-400 bg-emerald-500/5" : "hover:border-emerald-400/50"}`} style={{ borderWidth: "1px", borderColor: "var(--line)" }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-emerald-400">Módulo {i + 1}</span>
                  <Badge color={i <= currentModule ? "bg-emerald-500/20 text-emerald-300" : "bg-muted text-muted-foreground"}>
                    {i < currentModule ? "✓ Completado" : i === currentModule ? "🔄 Actual" : "⏳ Pendiente"}
                  </Badge>
                </div>
                <h4 className="font-medium text-sm mb-1">{m.name}</h4>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div>Eje: {m.axis}</div>
                  <div>Duración: {m.durationMonths} meses</div>
                  <div>Grupos: {m.interculturalGroups.length} países</div>
                  <div>ALRAC: {m.alracExperiment}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* FSMET Events → Gaia Circles */}
      <Card title="FSMET Events → Gaia Union Circles" className="mb-6">
        <div className="grid gap-4 md:grid-cols-3">
          {FSMET_EVENTS.map(e => (
            <div key={e.name} className="p-4 bg-[var(--surf2)] rounded-xl" style={{ borderWidth: "1px", borderColor: "var(--line)" }}>
              <div className="flex items-center justify-between mb-2">
                <Flag className="w-4 h-4 text-emerald-400" />
                <Badge color="bg-sky-500/20 text-sky-300" className="text-xs">{e.type}</Badge>
              </div>
              <h4 className="font-medium mb-1">{e.name}</h4>
              <div className="space-y-1 text-xs text-muted-foreground mb-3">
                <div>📍 {e.location}</div>
                <div>📅 {e.date}</div>
                <div>👥 {e.participants} participantes</div>
              </div>
              <div className="flex flex-wrap gap-1 mb-3">
                {e.themes.slice(0, 3).map(t => (
                  <Badge key={t} color="bg-emerald-500/20 text-emerald-300" className="text-[10px]">{t}</Badge>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                <div className="p-2 bg-[var(--surf2)] rounded">
                  <div className="text-muted-foreground">Social Capital</div>
                  <div className="font-bold">{e.gaiaMapping.capitals.social}</div>
                </div>
                <div className="p-2 bg-[var(--surf2)] rounded">
                  <div className="text-muted-foreground">Knowledge</div>
                  <div className="font-bold">{e.gaiaMapping.capitals.knowledge || 0}</div>
                </div>
              </div>
              <Btn size="sm" className="w-full mb-2" onClick={() => addCircle(e.gaiaMapping)}>
                <UsersIcon className="w-3 h-3 mr-1" /> Crear Círculo Gaia
              </Btn>
              <div className="space-y-1">
                {e.gaiaMapping.bounties.map(b => (
                  <Badge key={b.title} color="bg-emerald-500/20 text-emerald-300" className="text-xs">
                    {b.title}: {b.znuReward.toLocaleString()} ZNU
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* ALRAC Simulation Config */}
      {alracConfig && (
        <Card title="Configuración ALRAC Generada" className="mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Ciclos</div>
              <div className="font-bold">{alracConfig.cycles}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Meses Totales</div>
              <div className="font-bold">{alracConfig.totalMonths}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Experimentos</div>
              <div className="font-bold">{alracConfig.experiments.length}</div>
            </div>
            <div className="p-3 bg-[var(--surf2)] rounded-xl">
              <div className="text-muted-foreground">Intercultural</div>
              <div className="font-bold text-emerald-400">{alracConfig.intercultural ? "Sí" : "No"}</div>
            </div>
          </div>
          <div className="space-y-2 mt-4">
            {alracConfig.experiments.map((exp, i) => (
              <Badge key={exp} color="bg-emerald-500/20 text-emerald-300">
                Experimento {i + 1}: {exp}
              </Badge>
            ))}
          </div>
          <Btn className="mt-4" onClick={() => runSimulation(alracConfig)}>
            <Zap className="w-4 h-4 mr-1" /> Ejecutar Simulación ALRAC
          </Btn>
        </Card>
      )}

      {/* Gaia Circles Creados */}
      {gaiaCircles.length > 0 && (
        <Card title="Círculos Gaia Creados" className="mb-6">
          <div className="grid gap-4 md:grid-cols-3">
            {gaiaCircles.map(c => (
              <div key={c.name} className="p-4 bg-[var(--surf2)] rounded-xl" style={{ borderWidth: "1px", borderColor: "var(--line)" }}>
                <h4 className="font-medium mb-2">{c.name}</h4>
                <div className="text-sm text-muted-foreground mb-2">{c.size} miembros</div>
                <div className="grid grid-cols-3 gap-2 text-xs mb-3">
                  <div className="p-2 bg-[var(--surf2)] rounded"><div className="text-muted-foreground">Social</div><div className="font-bold">{c.capitals.social}</div></div>
                  <div className="p-2 bg-[var(--surf2)] rounded"><div className="text-muted-foreground">Cultural</div><div className="font-bold">{c.capitals.cultural || 0}</div></div>
                  <div className="p-2 bg-[var(--surf2)] rounded"><div className="text-muted-foreground">Knowledge</div><div className="font-bold">{c.capitals.knowledge || 0}</div></div>
                </div>
                <div className="space-y-1">
                  {c.bounties.map(b => (
                    <Badge key={b.title} color="bg-emerald-500/20 text-emerald-300" className="text-xs">
                      {b.title}: {b.znuReward.toLocaleString()} ZNU
                    </Badge>
                  ))}
                </div>
                <div className="mt-3 space-y-1">
                  {c.bounties.map(b => (
                    <Btn key={b.title} size="sm" variant="ghost" className="w-full justify-start text-xs" onClick={() => addBounty({ ...b, circle: c.name })}>
                      <CircleDollarSign className="w-3 h-3 mr-1" /> Añadir Bounty: {b.title}
                    </Btn>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* MJ Compliance Status */}
      <Card title="Validación Leyes MJ - FSMET/Doctorado" className="border-emerald-500/30 bg-emerald-500/5">
        <div className="grid grid-cols-3 gap-4">
          {[
            { key: "leyI", label: "Ley MJ I", desc: "No toca base material", icon: GraduationCap },
            { key: "leyII", label: "Ley MJ II", desc: "ROI ≥ 1 verificado", icon: Award },
            { key: "leyIII", label: "Ley MJ III", desc: "Gobernanza distribuida", icon: Globe }
          ].map(ley => {
            const compliance = checkFSMETMJCompliance();
            const passes = compliance[ley.key as keyof typeof compliance].passes;
            return (
              <div key={ley.key} className="p-4 text-center bg-[var(--surf2)] rounded-xl">
                <ley.icon className={`w-8 h-8 mx-auto mb-2 ${passes ? "text-emerald-400" : "text-rose-400"}`} />
                <div className="font-medium">{ley.label}</div>
                <div className="text-xs text-muted-foreground mb-2">{ley.desc}</div>
                <Badge color={passes ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"}>
                  {passes ? "✅ CUMPLE" : "❌ VIOLA"}
                </Badge>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}