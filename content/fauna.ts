// Every public word about the Amazon role lives in this file, so it can be reviewed in one place.
// Keep it high level: nothing proprietary (no internal names, architecture, metrics, dashboards or robot details).

export const fauna = {
  title: "Robotics Data Collection Researcher III",
  org: "Amazon Fauna (via Apex Systems)",
  intro:
    "Robots don't learn from code alone. They learn from examples. My job is to make those examples good, consistent and useful.",
  body: "I design the data collection SOPs used to train robot policies in manipulation and perception: what gets demonstrated, how it is captured and labeled, and how it is quality-checked. Then I demonstrate tasks through teleoperation and clean and analyze the data with Python and ROS 2.",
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
      title: "Data collection SOPs",
      body: "Designing the SOPs that train robot policies in manipulation and perception.",
    },
    {
      title: "AI-assisted debugging",
      body: "I use RAG agents to debug robotics hardware.",
    },
  ],
  stack: ["Python", "ROS 2", "Teleoperation", "Data QA", "RAG"],
} as const;

