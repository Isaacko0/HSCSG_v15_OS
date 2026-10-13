// src/core/lib/massInnerLoop.ts
// Tipos y lógica Inner Loop: Workflow Search (Execute → Evaluate → Revise)

export interface MASSWorkflow {
  id: string;
  roles: string[];                          // ej: ["data", "features", "modeling", "audit"]
  instructions: Record<string, string>;     // trabajo por rol
  contracts: Record<string, Contract>;      // qué retorna cada rol (validaciones)
  hops: number[];                           // orden de llamada: [1,2,3,4,1,4]
  generation: number;                       // ciclo MASS
  score: number;                            // evaluación self-evaluator
  taskId: string;                           // tarea asociada
  createdAt: number;
}

export interface Contract {
  requiredFields: string[];                 // campos obligatorios en output
  validations: ValidationRule[];            // reglas de validación
}

export interface ValidationRule {
  field: string;
  check: string;                            // ej: "no_future_leakage", "train_end_before_val_start", "gte_1", "positive"
  description: string;
  severity: "error" | "warning" | "info";
}

export interface MASSState {
  champion: MASSWorkflow | null;
  candidates: MASSWorkflow[];
  iteration: number;
  feedbackHistory: Feedback[];
  currentTaskId: string | null;
}

export interface Feedback {
  iteration: number;
  candidateId: string;
  evaluatorJudgment: "win" | "lose" | "tie";
  explanation: string;
  optimizerRevision: string;
  timestamp: number;
}

export interface ResearchTask {
  id: string;
  domain: "finance" | "robotics" | "pharmacy" | "general";
  description: string;
  referenceWorkspace?: Workspace;
  requiredOutputs: string[];
  createdAt: number;
}

export interface Workspace {
  id: string;
  taskId: string;
  workflowId: string;
  artifacts: Artifact[];
  report: string;
  metrics: Record<string, number>;
  mjCompliance: MJComplianceResult;
  createdAt: number;
  seed: number;
}

export interface Artifact {
  name: string;
  type: "code" | "plot" | "data" | "model" | "validation_report";
  content: string;
  metadata?: Record<string, unknown>;
}

export interface MJComplianceResult {
  leyI: { passes: boolean; evidence: string };
  leyII: { passes: boolean; evidence: string };
  leyIII: { passes: boolean; evidence: string };
}

// Workflow de ejemplo (finanzas) del paper
export const EXAMPLE_FINANCE_WORKFLOW: Omit<MASSWorkflow, "id" | "generation" | "score" | "taskId" | "createdAt"> = {
  roles: ["data", "features", "modeling", "backtest", "audit", "reconciliation", "report"],
  instructions: {
    data: "Load raw data, split into train/val/test chronologically. Output validation_report with time-split checks.",
    features: "Construct features using only train data. Ensure no leakage. Pass feature matrix to next.",
    modeling: "Train model on train features. Tune on val. Output model artifact + predictions on val.",
    backtest: "Run backtest on test set using model predictions. Output PnL curve, Sharpe, max drawdown.",
    audit: "Verify no future leakage in data splits. Check feature construction timing. Output audit_report.",
    reconciliation: "Reconcile any discrepancies between audit and backtest. Output reconciled metrics.",
    report: "Compile final research report with all artifacts, metrics, and compliance verification."
  },
  contracts: {
    data: {
      requiredFields: ["train_data", "val_data", "test_data", "validation_report"],
      validations: [
        { field: "validation_report.no_future_leakage", check: "must_be_true", description: "No future data in train/val", severity: "error" },
        { field: "validation_report.train_end_before_val_start", check: "must_be_true", description: "Train ends before val starts", severity: "error" },
        { field: "validation_report.val_end_before_test_start", check: "must_be_true", description: "Val ends before test starts", severity: "error" }
      ]
    },
    features: {
      requiredFields: ["train_features", "val_features", "test_features", "feature_importance"],
      validations: [
        { field: "feature_importance", check: "non_empty", description: "Feature importance must be provided", severity: "warning" }
      ]
    },
    modeling: {
      requiredFields: ["model_artifact", "val_predictions", "hyperparameters"],
      validations: []
    },
    backtest: {
      requiredFields: ["pnl_curve", "sharpe", "max_drawdown", "trade_log"],
      validations: [
        { field: "sharpe", check: "gte_0", description: "Sharpe ratio should be non-negative", severity: "warning" }
      ]
    },
    audit: {
      requiredFields: ["audit_report"],
      validations: [
        { field: "audit_report.leakage_check", check: "must_pass", description: "Audit must confirm no leakage", severity: "error" },
        { field: "audit_report.timing_check", check: "must_pass", description: "Audit must confirm correct timing", severity: "error" }
      ]
    },
    reconciliation: {
      requiredFields: ["reconciled_metrics", "discrepancies"],
      validations: []
    },
    report: {
      requiredFields: ["final_report", "executive_summary", "compliance_appendix"],
      validations: [
        { field: "compliance_appendix.mj_I", check: "must_pass", description: "Ley MJ I compliance", severity: "error" },
        { field: "compliance_appendix.mj_II", check: "must_pass", description: "Ley MJ II compliance", severity: "error" },
        { field: "compliance_appendix.mj_III", check: "must_pass", description: "Ley MJ III compliance", severity: "error" }
      ]
    }
  },
  hops: [1, 2, 3, 4, 5, 6, 7]  // orden secuencial: data → features → modeling → backtest → audit → reconciliation → report
};

// Generar workflow inicial simple
export function createInitialWorkflow(taskId: string, domain: ResearchTask["domain"]): MASSWorkflow {
  const baseRoles = ["researcher", "analyst", "validator", "reporter"];
  const baseInstructions: Record<string, string> = {
    researcher: "Investigate the task, gather information, propose approach.",
    analyst: "Analyze findings, build solution, generate artifacts.",
    validator: "Verify correctness, check for errors, validate against requirements.",
    reporter: "Compile final report with all findings and artifacts."
  };
  const baseContracts: Record<string, Contract> = {
    researcher: { requiredFields: ["findings", "approach"], validations: [] },
    analyst: { requiredFields: ["solution", "artifacts"], validations: [] },
    validator: { requiredFields: ["validation_report", "passes"], validations: [] },
    reporter: { requiredFields: ["final_report"], validations: [] }
  };

  if (domain === "finance") {
    return { ...EXAMPLE_FINANCE_WORKFLOW, taskId };
  }

  return {
    roles: baseRoles,
    instructions: baseInstructions,
    contracts: baseContracts,
    hops: [1, 2, 3, 4],
    taskId,
    generation: 0,
    score: 0,
    createdAt: Date.now()
  };
}

// Ejecutar workflow multiagente (simulado - en producción usa AgentMesh)
export async function massExecute(
  workflow: MASSWorkflow,
  task: ResearchTask,
  model: string,
  seed: number
): Promise<Workspace> {
  // En implementación real:
  // 1. Spawn orchestrator + subagents via AgentMesh
  // 2. Orchestrator sigue workflow.hops
  // 3. Cada subagent recibe instruction + contract
  // 4. Subagent retorna output validado contra contract
  // 5. Orchestrator integra en workspace final
  
  // Simulación para desarrollo:
  const artifacts: Artifact[] = workflow.roles.map(role => ({
    name: `${role}_output`,
    type: "code" as const,
    content: `Output from ${role} for task ${task.id} (seed ${seed})`,
    metadata: { role, instruction: workflow.instructions[role] }
  }));

  return {
    id: `ws_${Date.now()}_${seed}`,
    taskId: task.id,
    workflowId: workflow.id,
    artifacts,
    report: `Research report for ${task.id} using workflow ${workflow.id}`,
    metrics: { steps: workflow.roles.length, seed },
    mjCompliance: { 
      leyI: { passes: true, evidence: "No base material touched" },
      leyII: { passes: true, evidence: "ROI >= 1 estimated" },
      leyIII: { passes: true, evidence: "Lucidity maintained" }
    },
    createdAt: Date.now(),
    seed
  };
}

// Self-evaluator: pairwise comparison
export function massEvaluate(
  workspaceA: Workspace,
  workspaceB: Workspace,
  evaluatorModel: string
): { winner: "A" | "B" | "tie"; explanation: string; confidence: number } {
  // En producción: usa el modelo como evaluator con prompt pairwise
  // Compara: calidad report, métricas, compliance MJ, artifact completeness
  
  const scoreA = computeWorkspaceScore(workspaceA);
  const scoreB = computeWorkspaceScore(workspaceB);
  
  if (Math.abs(scoreA - scoreB) < 0.05) {
    return { winner: "tie", explanation: "Workspaces comparable in quality", confidence: 0.5 };
  }
  
  return scoreA > scoreB 
    ? { winner: "A", explanation: `Workspace A superior: ${explainDiff(workspaceA, workspaceB)}`, confidence: 0.8 }
    : { winner: "B", explanation: `Workspace B superior: ${explainDiff(workspaceB, workspaceA)}`, confidence: 0.8 };
}

function computeWorkspaceScore(ws: Workspace): number {
  let score = 0;
  // Métricas cuantitativas
  score += (ws.metrics.sharpe || 0) * 0.3;
  score += (ws.metrics.accuracy || 0) * 0.2;
  score += (ws.metrics.completeness || 0) * 0.2;
  // MJ Compliance
  score += (ws.mjCompliance.leyI.passes ? 0.1 : 0);
  score += (ws.mjCompliance.leyII.passes ? 0.1 : 0);
  score += (ws.mjCompliance.leyIII.passes ? 0.1 : 0);
  // Artifact count
  score += Math.min(ws.artifacts.length * 0.02, 0.1);
  return score;
}

function explainDiff(better: Workspace, worse: Workspace): string {
  const reasons: string[] = [];
  if ((better.metrics.sharpe || 0) > (worse.metrics.sharpe || 0)) reasons.push("higher Sharpe");
  if (better.artifacts.length > worse.artifacts.length) reasons.push("more artifacts");
  if (better.report.length > worse.report.length) reasons.push("more detailed report");
  return reasons.join(", ") || "overall quality";
}

// Self-optimizer: revise workflow based on feedback
export function massOptimize(
  currentWorkflow: MASSWorkflow,
  feedbackHistory: Feedback[],
  optimizerModel: string
): MASSWorkflow {
  // En producción: usa el modelo como optimizer con feedback history
  // Estrategias: añadir/quitar roles, modificar contracts, reordenar hops, añadir validaciones
  
  const newWorkflow: MASSWorkflow = {
    ...currentWorkflow,
    id: `wf_${Date.now()}`,
    generation: currentWorkflow.generation + 1,
    createdAt: Date.now()
  };
  
  // Análisis simple de feedback para decidir cambios
  const recentFeedback = feedbackHistory.slice(-3);
  const losses = recentFeedback.filter(f => f.evaluatorJudgment === "lose").length;
  
  if (losses >= 2) {
    // Añadir rol de validación si no existe
    if (!newWorkflow.roles.includes("validator")) {
      newWorkflow.roles.splice(-1, 0, "validator");
      newWorkflow.instructions.validator = "Verify all previous outputs for correctness and compliance.";
      newWorkflow.contracts.validator = {
        requiredFields: ["validation_report", "passes"],
        validations: [{ field: "passes", check: "must_be_true", description: "All checks must pass", severity: "error" }]
      };
      newWorkflow.hops = newWorkflow.hops.map(h => h >= 3 ? h + 1 : h);
      newWorkflow.hops.splice(3, 0, 3); // insertar validator en posición 3
    }
    // Añadir validación MJ a contracts existentes
    Object.keys(newWorkflow.contracts).forEach(role => {
      if (!newWorkflow.contracts[role].validations.some(v => v.field.includes("mj_"))) {
        newWorkflow.contracts[role].validations.push(
          { field: "mj_compliance", check: "must_pass", description: "MJ Laws I/II/III compliance", severity: "error" }
        );
      }
    });
  }
  
  return newWorkflow;
}