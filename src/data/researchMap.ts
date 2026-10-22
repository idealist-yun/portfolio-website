export type Stage = "design" | "data" | "ai" | "sim";

// Where each piece of research sits on the method path, and its short name.
export const placement: Record<string, { stage: Stage; short: string }> = {
  "disability-persona-augmentation": { stage: "data", short: "Graduate thesis" },
  "military-life-cycle-pattern": { stage: "data", short: "Soldier life-cycle patterns" },
  "idd-agent-simulation": { stage: "ai", short: "IDD agent testbed" },
  "manufacturing-worker-training-paper": { stage: "sim", short: "Factory worker training" },
  "developmental-disability-paper-1-ijhci": { stage: "data", short: "Vineland to scenarios" },
  "developmental-disability-paper-2-ridd": { stage: "data", short: "Amplification and clustering" },
  "physical-disability-3d-sim": { stage: "ai", short: "Physical disability agents" },
  "assistive-device-mapping": { stage: "sim", short: "Assistive device matching" },
  "military-hr-simulation": { stage: "sim", short: "Military HR simulation" },
  "wargame-simulation": { stage: "sim", short: "Wargame simulation" },
  "hospital-inpatient-persona": { stage: "design", short: "Long-stay inpatient personas" },
  "greenhouse-participatory-design": { stage: "design", short: "Greenhouse redesign" },
  "consumer-experience-simulation": { stage: "sim", short: "Consumer experience" },
};

