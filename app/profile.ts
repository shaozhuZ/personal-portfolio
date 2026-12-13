// 留空的链接不会显示
export const profile = {
  name: "shaozhuZ",
  role: "AI Application Engineering",
  email: "",
  linkedin: "",
  resume: "",
  github: "https://github.com/shaozhuZ",
  intro: "做 LLM 应用，也做它们的评测。",
  introEn: "I build LLM applications and the evaluations that keep them honest.",
  about: [
    "我主要做 LLM 应用：检索、agent，以及怎么判断它们到底好不好用。",
    "之前做过一段时间数据分析，有个习惯一直留着：改之前先定好怎么测，改完看逐题的对比，不只看平均分。",
    "这里的文章大多是论文问答项目的实验记录。文中的数字都能在项目 README 里找到出处，包括没做好的部分。",
  ],
  aboutEn: [
    "I work on LLM applications: retrieval, agents, and figuring out whether they actually work.",
    "I came to this from data analysis, and kept the habit of deciding how to measure a change before making it, then reading the per-question diff rather than just the average.",
    "Most posts here are experiment notes from a paper Q&A agent. The posts are in Chinese; every number in them is traceable to the project README.",
  ],
  projects: [
    {
      name: "Paper Research Agent",
      repo: "paper-research-agent",
      desc: "只依据原文作答的论文问答 agent。一次检索、一次模型调用，每个答案都附上它引用的原文段落。",
      descEn:
        "A paper Q&A agent that answers only from the source text, citing the passages it used. One retrieval, one model call.",
      metrics: [
        { label: "正确且忠实", en: "correct & faithful", from: "16%", to: "78.8%" },
        { label: "延迟 p50", en: "latency p50", from: "30 s", to: "3 s" },
        { label: "每题成本", en: "cost / question", from: "$0.02", to: "$0.0002" },
      ],
      note: "104 道固定开发集题；44 道验证集上，不忠实回答从 9 道降到 1 道。",
      tag: "LangGraph · MCP · Milvus · FastAPI · Docker",
      posts: ["faithfulness", "latency", "retrieval", "fast-path", "validation"],
    },
  ],
};
