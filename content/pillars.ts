export type Pillar = {
  id: "learn" | "automate" | "agents";
  title: string;
  body: string;
  tone: "sky" | "mint" | "lilac";
};

export const pillars: Pillar[] = [
  {
    id: "learn",
    title: "Design how robots learn",
    body: "I collect robot-learning data through teleoperation, operating robots remotely to demonstrate tasks, and I write the SOPs that define how that data is captured, labeled and quality-checked.",
    tone: "sky",
  },
  {
    id: "automate",
    title: "Automate the work around them",
    body: "I use Claude Code and other AI tools to turn repetitive manual processes into automated pipelines, so people spend their time on judgment, not busywork.",
    tone: "mint",
  },
  {
    id: "agents",
    title: "Build AI agents",
    body: "On my own hardware: local-agents, an open-source suite of local AI agents; AWO, an agentic workflow orchestrator; and TARS, an autonomous coding agent. All tested on my own DGX Spark.",
    tone: "lilac",
  },
];
