// src/app/screens/MASSIntegration.tsx
// Pantalla MASS: Auto-mejora recursiva multiagente

import { useMASSStore } from "@/core/state/mass";
import { Card, Badge, Btn, SectionTitle, Bar, Field, EmptyState } from "@/components/ui";
import { Zap, Brain, GitBranch, ArrowRightLeft, RefreshCw, Target, TrendingUp, Play, Pause, Settings, ChevronDown, ChevronUp, ShieldHalf, ShieldCheck, Award } from "lucide-react";
import { useState } from "react";
import { ResearchTask, MASSWorkflow, Feedback, MASSTrajectory } from "@/core/lib/massInnerLoop";
import { checkMASSMJCompliance } from "@/core/lib/massMJCompliance";

export function MASSIntegration() {
  const { 
    massState, trajectories, trainingConfig, currentModel, cyclesCompleted, isRunning,
    setChampion, addCandidate, setCurrentTask, addFeedback, incrementIteration,
    recordTrajectory, setTrainingConfig, setCurrentModel, incrementCycle, setRunning, resetMass
  } = useMASSStore();
  
  const [activePhase, setActivePhase] = useState<"inner" | "outer" | "config">("inner");
  const [taskInput, setTaskInput] = useState("");
  const [taskDomain, setTaskDomain] = useState<ResearchTask["domain"]>("general");
  const [running, setRunning] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const champion = massState.champion;
  const iteration = massState.iteration;
  const feedbackCount = massState.feedbackHistory.length;
  const candidatesCount = massState.candidates.length;

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="h-6 w-6 text-emerald-400" />
            MASS: Multi-Agent Self-Supervision
          </h1>
          <p className="text-sm text-muted-foreground">
            Auto-mejora recursiva vía optimización de workflows multiagente + distilación (Sakana AI, arXiv:2610.12176)
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <Badge color="bg-emerald-500/20 text-emerald-300">
            {currentModel}
          </Badge>
          <Badge color="bg-cyan-500/20 text-cyan-300">
            Ciclo {cyclesCompleted}/2
          </Badge>
          <Badge color={isRunning ? "bg-emerald-500/20 text-emerald-300" : "bg-muted text-muted-foreground"}>
            {isRunning ? "Ejecutando" : "Detenido"}
          </Badge>
        </div>
      </div>

      {/* Configuración Global */}
      <Card title={<span className="flex items-center gap-2"><Settings className="w-5 h-5" /> Configuración MASS</span>}>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-4">
          <Field label="Modelo Base" value={trainingConfig.baseModel} onChange={(v) => setTrainingConfig({ baseModel: v })} />
          <Field label="LoRA Rank" value={trainingConfig.loraRank} onChange={(v) => setTrainingConfig({ loraRank: v })} type="number" />
          <Field label="LoRA Alpha" value={trainingConfig.loraAlpha} onChange={(v) => setTrainingConfig({ loraAlpha: v })} type="number" />
          <Field label="Epochs" value={trainingConfig.epochs} onChange={(v) => setTrainingConfig({ epochs: v })} type="number" />
          <Field label="Trayectorias/Tarea" value={trainingConfig.trajectoriesPerTask} onChange={(v) => setTrainingConfig({ trajectoriesPerTask: v })} type="number" />
          <Field label="Training Tokens" value={trainingConfig.trainingTokens} onChange={(v) => setTrainingConfig({ trainingTokens: v })} type="number" />
        </div>
        <div className="flex gap-2">
          <Btn variant={activePhase === "config" ? "primary" : "ghost"} onClick={() => setActivePhase("config")} className="text-sm">
            <Settings className="w-4 h-4 mr-1" /> Config
          </Btn>
          <Btn variant={activePhase === "inner" ? "primary" : "ghost"} onClick={() => setActivePhase("inner")} className="text-sm">
            <GitBranch className="w-4 h-4 mr-1" /> Inner Loop
          </Btn>
          <Btn variant={activePhase === "outer" ? "primary" : "ghost"} onClick={() => setActivePhase("outer")} className="text-sm">
            <TrendingUp className="w-4 h-4 mr-1" /> Outer Loop
          </Btn>
          <Btn variant="ghost" onClick={resetMass} className="ml-auto text-sm">
            <RefreshCw className="w-4 h-4 mr-1" /> Reset MASS
          </Btn>
        </div>
      </Card>

      {/* INNER LOOP: Workflow Search */}
      {activePhase === "inner" && (
        <div className="space-y-4">
          <Card title={<span className="flex items-center gap-2"><GitBranch className="w-5 h-5" /> Inner Loop: Búsqueda Evolutiva de Workflow</span>}>
            <div className="space-y-4">
              {/* Métricas */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Iteración Actual</div>
                  <div className="font-bold text-2xl">{iteration}</div>
                </div>
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Champion</div>
                  <div className="font-bold text-xs">{champion ? "✅ Activo" : "—"}</div>
                </div>
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Candidatos</div>
                  <div className="font-bold">{candidatesCount}</div>
                </div>
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Feedback Recibido</div>
                  <div className="font-bold">{feedbackCount}</div>
                </div>
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Tarea Activa</div>
                  <div className="font-bold text-xs">{massState.currentTaskId || "—"}</div>
                </div>
              </div>

              {/* Input de tarea */}
              <div className="space-y-3">
                <div className="flex gap-2 flex-wrap">
                  <Field 
                    label="Descripción de la Tarea de Investigación" 
                    value={taskInput} 
                    onChange={setTaskInput}
                    className="flex-1 min-w-[300px]"
                  />
                  <select 
                    value={taskDomain} 
                    onChange={(e) => setTaskDomain(e.target.value as ResearchTask["domain"])}
                    className="px-3 py-2 bg-[var(--surf2)] border border-[var(--line)] rounded-xl text-sm focus:outline-none focus:border-emerald-400"
                  >
                    <option value="finance">💰 Finanzas</option>
                    <option value="robotics">🤖 Robótica</option>
                    <option value="pharmacy">💊 Farmacia</option>
                    <option value="general">📋 General</option>
                  </select>
                  <Btn 
                    onClick={() => handleRunInnerIteration()}
                    disabled={running || !taskInput.trim()}
                    className="whitespace-nowrap"
                  >
                    {running ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin mr-1" />
                        Ejecutando Iteración...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-1" />
                        Ejecutar Iteración Inner Loop
                      </>
                    )}
                  </Btn>
                  <Btn variant="ghost" onClick={() => handleResetInner()} disabled={running} className="whitespace-nowrap">
                    <RefreshCw className="w-4 h-4 mr-1" /> Reset Inner
                  </Btn>
                </div>

                {champion && (
                  <div className="border-t pt-4" style={{ borderColor: "var(--line)" }}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium flex items-center gap-2">
                        <Target className="w-4 h-4 text-emerald-400" />
                        Champion Workflow (Gen {champion.generation})
                      </h4>
                      <Badge color="bg-emerald-500/20 text-emerald-300">
                        Score: {champion.score.toFixed(3)}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs mb-3">
                      <div><span className="text-muted-foreground">Roles ({champion.roles.length}):</span> {champion.roles.join(" → ")}</div>
                      <div><span className="text-muted-foreground">Hops:</span> {champion.hops.join(" → ")}</div>
                      <div><span className="text-muted-foreground">Generación:</span> {champion.generation}</div>
                      <div><span className="text-muted-foreground">Task ID:</span> {champion.taskId}</div>
                    </div>
                    <div className="space-y-1 max-h-48 overflow-y-auto">
                      {Object.entries(champion.contracts).map(([role, contract]) => (
                        <Badge key={role} color="bg-sky-500/20 text-sky-300" className="text-xs mr-1 mb-1">
                          {role}: {contract.requiredFields.join(", ")} {contract.validations.length > 0 && `(${contract.validations.length} validaciones)`}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Historial de Feedback */}
              {feedbackCount > 0 && (
                <div className="border-t pt-4" style={{ borderColor: "var(--line)" }}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      Historial de Feedback (Self-Evaluator → Self-Optimizer)
                    </h4>
                    <Btn variant="ghost" size="sm" onClick={() => toggleSection("feedback")} className="text-xs">
                      {expandedSections.feedback ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </Btn>
                  </div>
                  {expandedSections.feedback !== false && (
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {massState.feedbackHistory.slice(-10).reverse().map((fb, i) => (
                        <div key={fb.iteration} className="text-sm p-3 bg-[var(--surf2)] rounded-xl border" style={{ borderColor: "var(--line)" }}>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge color={fb.evaluatorJudgment === "win" ? "bg-emerald-500/20 text-emerald-300" : fb.evaluatorJudgment === "lose" ? "bg-rose-500/20 text-rose-300" : "bg-amber-500/20 text-amber-300"}>
                              Iter {fb.iteration}: {fb.evaluatorJudgment.toUpperCase()}
                            </Badge>
                            <Badge color="bg-sky-500/20 text-sky-300" className="text-xs">
                              Candidate: {fb.candidateId.slice(0, 12)}...
                            </Badge>
                          </div>
                          <div className="text-muted-foreground text-xs mb-1">{fb.explanation.slice(0, 200)}...</div>
                          <div className="text-xs text-muted-foreground font-mono">Optimizer: {fb.optimizerRevision.slice(0, 120)}...</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* OUTER LOOP: Distilación + Fine-tuning */}
      {activePhase === "outer" && (
        <div className="space-y-4">
          <Card title={<span className="flex items-center gap-2"><TrendingUp className="w-5 h-5" /> Outer Loop: Distilación + Fine-tuning LoRA</span>}>
            <div className="space-y-4">
              {/* Métricas de recolección */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Trayectorias Totales</div>
                  <div className="font-bold text-2xl">{trajectories.length}</div>
                </div>
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Target por Tarea</div>
                  <div className="font-bold">{trainingConfig.trajectoriesPerTask}</div>
                </div>
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Para Entrenamiento</div>
                  <div className="font-bold">{Math.max(0, trainingConfig.trajectoriesPerTask - 1)}</div>
                </div>
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Validación</div>
                  <div className="font-bold">1</div>
                </div>
                <div className="p-3 bg-[var(--surf2)] rounded-xl">
                  <div className="text-muted-foreground">Progreso</div>
                  <div className="font-bold">
                    {Math.round((trajectories.length / trainingConfig.trajectoriesPerTask) * 100)}%
                  </div>
                </div>
              </div>

              <Bar 
                value={Math.min(trajectories.length / trainingConfig.trajectoriesPerTask, 1)} 
                color="bg-emerald-500" 
                className="h-3"
              />
              <div className="text-xs text-muted-foreground flex justify-between">
                <span>{trajectories.length} / {trainingConfig.trajectoriesPerTask} trayectorias recolectadas</span>
                <span>{trajectories.filter(t => t.trainingWeight > 0).length} training · {trajectories.filter(t => t.trainingWeight === 0).length} validation</span>
              </div>

              {/* Acciones */}
              <div className="flex gap-2 flex-wrap">
                <Btn 
                  onClick={() => handleRunOuterLoop()}
                  disabled={running || trajectories.length < 16}
                  className="whitespace-nowrap"
                >
                  {running ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin mr-1" />
                      Fine-tuning LoRA...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 mr-1" />
                      Fine-tuning LoRA (recolectar + rank + train)
                    </>
                  )}
                </Btn>
                <Btn 
                  variant={cyclesCompleted >= 2 ? "ghost" : "primary"} 
                  onClick={() => handleNextCycle()}
                  disabled={running || cyclesCompleted >= 2}
                  className="whitespace-nowrap"
                >
                  <ArrowRightLeft className="w-4 h-4 mr-1" /> 
                  Siguiente Ciclo MASS ({cyclesCompleted}/2)
                </Btn>
                <Btn variant="ghost" onClick={() => handleCollectTrajectories()} disabled={running || !champion} className="whitespace-nowrap">
                  <GitBranch className="w-4 h-4 mr-1" /> Recolectar Trayectorias (x{ trainingConfig.trajectoriesPerTask })
                </Btn>
                <Btn variant="ghost" onClick={() => handleSelfRank()} disabled={running || trajectories.length === 0} className="whitespace-nowrap">
                  <Target className="w-4 h-4 mr-1" /> Self-Rank Trayectorias
                </Btn>
              </div>

              {/* Resultados de ciclos completados */}
              {cyclesCompleted > 0 && (
                <div className="grid grid-cols-3 gap-4">
                  <Card className="p-4 text-center bg-emerald-500/5 border-emerald-500/30">
                    <div className="text-3xl font-bold text-emerald-400">1.2–1.6×</div>
                    <div className="text-xs text-muted-foreground">Mejora score/output_token</div>
                  </Card>
                  <Card className="p-4 text-center bg-cyan-500/5 border-cyan-500/30">
                    <div className="text-3xl font-bold text-cyan-400">1.4×</div>
                    <div className="text-xs text-muted-foreground">Training efficiency gain</div>
                  </Card>
                  <Card className="p-4 text-center bg-amber-500/5 border-amber-500/30">
                    <div className="text-3xl font-bold text-amber-400">{cyclesCompleted}</div>
                    <div className="text-xs text-muted-foreground">Ciclos MASS completados</div>
                  </Card>
                </div>
              )}

              {/* Trayectorias recolectadas */}
              {trajectories.length > 0 && (
                <div className="border-t pt-4" style={{ borderColor: "var(--line)" }}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <GitBranch className="w-4 h-4 text-sky-400" />
                      Trayectorias Multiagente (Training Data)
                    </h4>
                    <Btn variant="ghost" size="sm" onClick={() => toggleSection("trajectories")} className="text-xs">
                      {expandedSections.trajectories ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </Btn>
                  </div>
                  {expandedSections.trajectories !== false && (
                    <div className="space-y-2 max-h-80 overflow-y-auto">
                      {trajectories.slice(-10).reverse().map((t, i) => (
                        <div key={t.id} className="text-sm p-3 bg-[var(--surf2)] rounded-xl border" style={{ borderColor: "var(--line)" }}>
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-medium font-mono">{t.taskId}</span>
                              <Badge color="bg-sky-500/20 text-sky-300">Seed {t.seed}</Badge>
                              <Badge color={t.selfRank <= 5 ? "bg-emerald-500/20 text-emerald-300" : "bg-muted text-muted-foreground"}>
                                Rank #{t.selfRank}
                              </Badge>
                              <Badge color={t.trainingWeight > 0 ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"}>
                                {t.trainingWeight > 0 ? "Train" : "Val"}
                              </Badge>
                            </div>
                            <div className="text-xs text-muted-foreground flex items-center gap-3">
                              <span>{t.messages.length} msgs</span>
                              <span>{t.toolCalls.length} tools</span>
                              <span>{t.toolResults.length} results</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* CONFIG: Configuración avanzada */}
      {activePhase === "config" && (
        <div className="space-y-4">
          <Card title={<span className="flex items-center gap-2"><Settings className="w-5 h-5" /> Configuración Avanzada de Entrenamiento</span>}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Field label="Learning Rate" value={trainingConfig.learningRate} onChange={(v) => setTrainingConfig({ learningRate: v })} type="number" step="1e-5" />
              <Field label="Batch Size" value={trainingConfig.batchSize} onChange={(v) => setTrainingConfig({ batchSize: v })} type="number" />
              <Field label="Max Seq Length" value={trainingConfig.maxSeqLength} onChange={(v) => setTrainingConfig({ maxSeqLength: v })} type="number" />
              <Field label="Grad Accum Steps" value={trainingConfig.gradientAccumulationSteps} onChange={(v) => setTrainingConfig({ gradientAccumulationSteps: v })} type="number" />
              <Field label="Warmup Steps" value={trainingConfig.warmupSteps} onChange={(v) => setTrainingConfig({ warmupSteps: v })} type="number" />
              <Field label="Save Steps" value={trainingConfig.saveSteps} onChange={(v) => setTrainingConfig({ saveSteps: v })} type="number" />
              <Field label="Eval Steps" value={trainingConfig.evalSteps} onChange={(v) => setTrainingConfig({ evalSteps: v })} type="number" />
              <Field label="Logging Steps" value={trainingConfig.loggingSteps} onChange={(v) => setTrainingConfig({ loggingSteps: v })} type="number" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <select value={trainingConfig.optimizer} onChange={(e) => setTrainingConfig({ optimizer: e.target.value as any })} className="px-3 py-2 bg-[var(--surf2)] border border-[var(--line)] rounded-xl text-sm">
                <option value="adamw">AdamW</option>
                <option value="adamw_8bit">AdamW 8-bit</option>
              </select>
              <select value={trainingConfig.scheduler} onChange={(e) => setTrainingConfig({ scheduler: e.target.value as any })} className="px-3 py-2 bg-[var(--surf2)] border border-[var(--line)] rounded-xl text-sm">
                <option value="cosine">Cosine</option>
                <option value="linear">Linear</option>
                <option value="constant">Constant</option>
              </select>
              <select value={trainingConfig.mixedPrecision} onChange={(e) => setTrainingConfig({ mixedPrecision: e.target.value as any })} className="px-3 py-2 bg-[var(--surf2)] border border-[var(--line)] rounded-xl text-sm">
                <option value="fp16">FP16</option>
                <option value="bf16">BF16</option>
                <option value="fp32">FP32</option>
              </select>
              <input value={trainingConfig.outputDir} onChange={(e) => setTrainingConfig({ outputDir: e.target.value })} className="px-3 py-2 bg-[var(--surf2)] border border-[var(--line)] rounded-xl text-sm" placeholder="Output Directory" />
            </div>
          </Card>

          <Card title={<span className="flex items-center gap-2"><Target className="w-5 h-5" /> Benchmarks Target (Paper)</span>}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "MLR-Bench", desc: "Machine Learning Research", target: "1.2–1.6×" },
                { name: "ScienceAgentBench", desc: "Data-Driven Scientific Discovery", target: "1.2–1.6×" },
                { name: "DSBench", desc: "Data Science Benchmark", target: "1.2–1.6×" },
                { name: "AstaBench", desc: "Rigorous AI Agent Assessment", target: "1.2–1.6×" }
              ].map(b => (
                <div key={b.name} className="p-4 bg-[var(--surf2)] rounded-xl border" style={{ borderColor: "var(--line)" }}>
                  <div className="font-medium">{b.name}</div>
                  <div className="text-xs text-muted-foreground mb-2">{b.desc}</div>
                  <Badge color="bg-emerald-500/20 text-emerald-300">{b.target}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card title={<span className="flex items-center gap-2"><Zap className="w-5 h-5" /> Referencias del Paper</span>}>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>📄</span>
                <a href="https://arxiv.org/abs/2610.12176" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">
                  arXiv:2610.12176 - Recursive Self-Improvement through Multi-Agent Self-Supervision
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>🌐</span>
                <a href="https://pub.sakana.ai/mass/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">
                  Blog Sakana AI: MASS Interactive Article
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>💻</span>
                <a href="https://github.com/SakanaAI/mass" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">
                  Código: github.com/SakanaAI/mass
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>🏷️</span>
                <span>CC BY 4.0 License</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* MJ Compliance Status - siempre visible */}
      <Card title={<span className="flex items-center gap-2"><ShieldCheck className="w-5 h-5" /> Validación Leyes MJ - MASS</span>} className="border-emerald-500/30 bg-emerald-500/5">
        <div className="grid grid-cols-3 gap-4">
          {[
            { key: "leyI", label: "Ley MJ I", desc: "No toca base material", icon: ShieldHalf },
            { key: "leyII", label: "Ley MJ II", desc: "ROI ≥ 1 verificado", icon: Award },
            { key: "leyIII", label: "Ley MJ III", desc: "Lucidez + Pattern Theory", icon: Brain }
          ].map(ley => {
            const compliance = checkMASSMJCompliance();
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

// Handlers (implementar lógica real conectando con lib/massInnerLoop.ts y lib/massOuterLoop.ts)
async function handleRunInnerIteration() {
  // TODO: Implementar massExecute + massEvaluate + massOptimize
  console.log("Running inner loop iteration...");
}

function handleResetInner() {
  console.log("Resetting inner loop...");
}

async function handleRunOuterLoop() {
  // TODO: Implementar collectMASSTrajectories + selfRankTrajectories + runMASSLoRAFineTuning
  console.log("Running outer loop...");
}

async function handleCollectTrajectories() {
  console.log("Collecting trajectories...");
}

async function handleSelfRank() {
  console.log("Self-ranking trajectories...");
}

function handleNextCycle() {
  console.log("Next MASS cycle...");
}