// Every public word about the Amazon role lives in this file, so it can be reviewed in one place.
// Keep it high level: nothing proprietary (no internal names, architecture, metrics, dashboards or robot details).

export const fauna = {
  title: "Robotics Data Collection Researcher III",
  org: "Amazon Fauna (via Apex Systems)",
  intro:
    "Robots don't learn from code alone. They learn from examples. My job is to make those examples good, consistent and useful.",
  body: "I demonstrate tasks through teleoperation, then clean and analyze the data with Python and ROS 2, and I write the SOPs that define how training data gets captured, labeled and quality-checked, so robots can learn complex tasks.",
  cards: [
    {
      title: "Teleop demonstrations",
      body: "Operating robots remotely to show them how a task is done, one careful demonstration at a time.",
    },
    {
      title: "Data cleaning & analysis",
      body: "Turning raw demonstrations into clean training data with Python and ROS 2.",
    },
    {
      title: "Collection SOPs",
      body: "Writing the procedures that define how data is captured, labeled and quality-checked.",
    },
    {
      title: "AI-assisted debugging",
      body: "I use RAG agents to debug robotics hardware.",
    },
  ],
  stack: ["Python", "ROS 2", "Teleoperation", "Data QA", "RAG"],
} as const;

export const pipeline = [
  { id: "sop", title: "SOP", body: "Decide what a good demonstration looks like, and write it down." },
  { id: "teleop", title: "Teleop capture", body: "Demonstrate the task by operating the robot remotely." },
  { id: "qa", title: "QA", body: "Check every demo. The bad ones bounce out." },
  { id: "train", title: "Training", body: "Clean examples become a model's experience." },
  { id: "deploy", title: "Deployed robot", body: "The robot does the task on its own." },
] as const;
