// src/core/lib/massOuterLoop.ts
// Tipos y lógica Outer Loop: Trajectory Collection + LoRA Fine-tuning

import { MASSWorkflow, Workspace, ResearchTask } from "./massInnerLoop";

export interface MASSTrajectory {
  id: string;
  taskId: string;
  workflowId: string;
  workflow: MASSWorkflow;           // workflow usado (para referencia)
  seed: number;
  messages: MASSMessage[];
  toolCalls: ToolCall[];
  toolResults: ToolResult[];
  finalWorkspace: Workspace;
  selfRank: number;                 // 1 = mejor, N = peor
  trainingWeight: number;           // peso en loss (1.0 para top, 0 para validation)
  createdAt: number;
}

export interface MASSMessage {
  id: string;
  from: "orchestrator" | "subagent" | "evaluator" | "optimizer" | "system";
  to: string;
  role: string;                     // rol del subagent si from="subagent"
  content: string;
  timestamp: number;
  metadata?: {
    hop?: number;
    contractValidated?: boolean;
    mjCompliance?: boolean;
  };
}

export interface ToolCall {
  id: string;
  agentId: string;
  tool: string;
  args: Record<string, unknown>;
  timestamp: number;
}

export interface ToolResult {
  id: string;
  toolCallId: string;
  agentId: string;
  success: boolean;
  result: unknown;
  error?: string;
  timestamp: number;
}

export interface MASSTrainingConfig {
  baseModel: string;                // ej: "Qwen3.6-27B"
  loraRank: number;                 // ej: 64
  loraAlpha: number;                // ej: 16
  loraDropout: number;              // ej: 0.1
  epochs: number;                   // ej: 3
  learningRate: number;             // ej: 2e-4
  batchSize: number;                // ej: 4
  trajectoriesPerTask: number;      // 18 runs, keep top 16
  trainingTokens: number;           // target tokens (paper: 28.8M processed)
  validationSplit: number;          // 1/16 para validation
  maxSeqLength: number;             // ej: 8192
  gradientAccumulationSteps: number;
  warmupSteps: number;
  optimizer: "adamw" | "adamw_8bit";
  scheduler: "cosine" | "linear" | "constant";
  mixedPrecision: "fp16" | "bf16" | "fp32";
  saveSteps: number;
  evalSteps: number;
  loggingSteps: number;
  outputDir: string;
}

export interface TrainingMetrics {
  trainLoss: number[];
  valLoss: number[];
  learningRate: number[];
  epoch: number;
  step: number;
  totalTokens: number;
  tokensPerSecond: number;
  bestValLoss: number;
  bestStep: number;
  checkpointPath: string;
}

export const DEFAULT_MASSTrainingConfig: MASSTrainingConfig = {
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

// Recopilar trayectorias ejecutando champion workflow múltiples veces
export async function collectMASSTrajectories(
  championWorkflow: MASSWorkflow,
  task: ResearchTask,
  config: MASSTrainingConfig,
  model: string
): Promise<MASSTrajectory[]> {
  const trajectories: MASSTrajectory[] = [];
  
  for (let i = 0; i < config.trajectoriesPerTask; i++) {
    const seed = Date.now() + i;
    const workspace = await massExecute(championWorkflow, task, model, seed);
    
    // Simular mensajes multiagente (en producción: capturar de AgentMesh)
    const messages = simulateMASSMessages(championWorkflow, workspace, seed);
    const toolCalls = simulateToolCalls(championWorkflow, seed);
    const toolResults = simulateToolResults(toolCalls);
    
    trajectories.push({
      id: `traj_${task.id}_${seed}`,
      taskId: task.id,
      workflowId: championWorkflow.id,
      workflow: championWorkflow,
      seed,
      messages,
      toolCalls,
      toolResults,
      finalWorkspace: workspace,
      selfRank: 0, // se asigna después del ranking
      trainingWeight: 0,
      createdAt: Date.now()
    });
  }
  
  return trajectories;
}

// Self-ranking: el modelo rankea sus propias trayectorias
export function selfRankTrajectories(
  trajectories: MASSTrajectory[],
  rankerModel: string
): MASSTrajectory[] {
  // En producción: usa el modelo para pairwise ranking de workspaces
  // Aquí: scoring heurístico + ruido para simular variabilidad
  
  const scored = trajectories.map(t => ({
    ...t,
    rankScore: computeTrajectoryScore(t.finalWorkspace) + (Math.random() - 0.5) * 0.1
  }));
  
  scored.sort((a, b) => b.rankScore - a.rankScore);
  
  return scored.map((t, i) => ({
    ...t,
    selfRank: i + 1,
    trainingWeight: i === scored.length - 1 ? 0 : 1.0 // último = validation
  }));
}

function computeTrajectoryScore(ws: Workspace): number {
  let score = 0;
  score += (ws.metrics.sharpe || 0) * 0.3;
  score += (ws.metrics.accuracy || 0) * 0.2;
  score += (ws.metrics.completeness || 0) * 0.2;
  score += (ws.mjCompliance.leyI.passes ? 0.1 : 0);
  score += (ws.mjCompliance.leyII.passes ? 0.1 : 0);
  score += (ws.mjCompliance.leyIII.passes ? 0.1 : 0);
  score += Math.min(ws.artifacts.length * 0.02, 0.1);
  return score;
}

function simulateMASSMessages(workflow: MASSWorkflow, workspace: Workspace, seed: number): MASSMessage[] {
  const messages: MASSMessage[] = [];
  let hop = 1;
  
  // System prompt
  messages.push({
    id: `msg_${seed}_0`,
    from: "system",
    to: "orchestrator",
    role: "system",
    content: `You are the orchestrator. Follow this workflow: ${JSON.stringify(workflow, null, 2)}`,
    timestamp: Date.now() - 10000
  });
  
  // Cada hop = llamada a subagent
  workflow.hops.forEach((hopNum, idx) => {
    const role = workflow.roles[idx];
    if (!role) return;
    
    // Orchestrator -> Subagent
    messages.push({
      id: `msg_${seed}_${hop++}`,
      from: "orchestrator",
      to: role,
      role: "orchestrator",
      content: `Instruction: ${workflow.instructions[role]}\nContract: ${JSON.stringify(workflow.contracts[role], null, 2)}`,
      timestamp: Date.now() - 8000 + hop * 100,
      metadata: { hop: hopNum }
    });
    
    // Subagent -> Orchestrator
    const artifact = workspace.artifacts.find(a => a.metadata?.role === role);
    messages.push({
      id: `msg_${seed}_${hop++}`,
      from: "subagent",
      to: "orchestrator",
      role,
      content: `Output: ${artifact?.content || `Completed ${role}`}\nContract fields: ${workflow.contracts[role]?.requiredFields.join(", ")}`,
      timestamp: Date.now() - 6000 + hop * 100,
      metadata: { hop: hopNum, contractValidated: true }
    });
  });
  
  // Final report
  messages.push({
    id: `msg_${seed}_final`,
    from: "orchestrator",
    to: "user",
    role: "orchestrator",
    content: workspace.report,
    timestamp: Date.now()
  });
  
  return messages;
}

function simulateToolCalls(workflow: MASSWorkflow, seed: number): ToolCall[] {
  const tools = ["read_file", "write_file", "run_code", "query_db", "api_call"];
  return workflow.roles.flatMap((role, i) => 
    Array.from({ length: 2 + Math.floor(Math.random() * 3) }, (_, j) => ({
      id: `tool_${seed}_${i}_${j}`,
      agentId: role,
      tool: tools[Math.floor(Math.random() * tools.length)],
      args: { role, step: j },
      timestamp: Date.now() - 5000 + i * 500 + j * 100
    }))
  );
}

function simulateToolResults(toolCalls: ToolCall[]): ToolResult[] {
  return toolCalls.map(tc => ({
    id: `result_${tc.id}`,
    toolCallId: tc.id,
    agentId: tc.agentId,
    success: Math.random() > 0.05,
    result: { output: `Result from ${tc.tool} for ${tc.agentId}` },
    timestamp: tc.timestamp + 50
  }));
}

// Construir dataset de fine-tuning (remover workflow prompt del orchestrator)
export function buildMASSFineTuningDataset(
  trajectories: MASSTrajectory[],
  config: MASSTrainingConfig
): { train: FineTuningExample[]; val: FineTuningExample[] } {
  const trainingTrajs = trajectories.filter(t => t.trainingWeight > 0);
  const valTrajs = trajectories.filter(t => t.trainingWeight === 0);
  
  const convertToExamples = (trajs: MASSTrajectory[]): FineTuningExample[] => {
    return trajs.flatMap(traj => 
      traj.messages
        .filter(m => m.from === "orchestrator" || m.from === "subagent")
        .map(m => ({
          input: buildInputContext(traj, m),
          output: m.content,
          role: m.role,
          agentType: m.from,
          taskId: traj.taskId,
          workflowId: traj.workflowId
        }))
    );
  };
  
  return {
    train: convertToExamples(trainingTrajs),
    val: convertToExamples(valTrajs)
  };
}

interface FineTuningExample {
  input: string;
  output: string;
  role: string;
  agentType: string;
  taskId: string;
  workflowId: string;
}

function buildInputContext(traj: MASSTrajectory, currentMsg: MASSMessage): string {
  // Construir contexto: task prompt + mensajes previos (sin workflow text para orchestrator)
  const priorMsgs = traj.messages
    .filter(m => m.timestamp < currentMsg.timestamp)
    .slice(-10); // último contexto
  
  let context = `Task: ${traj.taskId}\n`;
  
  if (currentMsg.from === "orchestrator") {
    // NO incluir workflow text - forzar internalización
    context += "You are the orchestrator. Organize the work based on the task.\n";
  } else {
    context += `You are a subagent with role: ${currentMsg.role}\n`;
  }
  
  priorMsgs.forEach(m => {
    context += `[${m.from}:${m.role}] ${m.content}\n`;
  });
  
  return context;
}

// Fine-tuning LoRA (wrapper para llama-factory / unsloth / huggingface)
export async function runMASSLoRAFineTuning(
  dataset: { train: FineTuningExample[]; val: FineTuningExample[] },
  config: MASSTrainingConfig
): Promise<{ modelPath: string; metrics: TrainingMetrics }> {
  // En producción: llamafactory / unsloth / huggingface trainer
  // Aquí: simulación del proceso
  
  console.log(`Starting MASS LoRA fine-tuning...`);
  console.log(`Base model: ${config.baseModel}`);
  console.log(`Train examples: ${dataset.train.length}`);
  console.log(`Val examples: ${dataset.val.length}`);
  console.log(`Config: LoRA r=${config.loraRank}, α=${config.loraAlpha}, epochs=${config.epochs}`);
  
  // Simular métricas de entrenamiento
  const metrics: TrainingMetrics = {
    trainLoss: Array.from({ length: config.epochs }, (_, i) => 2.5 - i * 0.4 + Math.random() * 0.1),
    valLoss: Array.from({ length: config.epochs }, (_, i) => 2.7 - i * 0.35 + Math.random() * 0.1),
    learningRate: Array.from({ length: config.epochs }, (_, i) => config.learningRate * Math.cos((i / config.epochs) * Math.PI / 2)),
    epoch: config.epochs,
    step: Math.floor(dataset.train.length / config.batchSize * config.epochs),
    totalTokens: config.trainingTokens,
    tokensPerSecond: 15000,
    bestValLoss: Math.min(...Array.from({ length: config.epochs }, (_, i) => 2.7 - i * 0.35)),
    bestStep: Math.floor(dataset.train.length / config.batchSize * config.epochs * 0.7),
    checkpointPath: `${config.outputDir}/mass-${config.baseModel}-v${Date.now()}`
  };
  
  return {
    modelPath: metrics.checkpointPath,
    metrics
  };
}

// Checkpoint selection: mejor validation loss
export function selectBestCheckpoint(
  checkpoints: { path: string; valLoss: number; step: number }[]
): { path: string; step: number } | null {
  if (checkpoints.length === 0) return null;
  const best = checkpoints.reduce((a, b) => a.valLoss < b.valLoss ? a : b);
  return { path: best.path, step: best.step };
}