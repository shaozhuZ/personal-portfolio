export const profile = {
  name: "shaozhuZ",
  role: "AI Application Engineering",
  email: "",
  github: "https://github.com/shaozhuZ",
  intro: "做 LLM 应用，也做它们的评测。",
  about: [
    "我主要做 LLM 应用：检索、agent，以及怎么判断它们到底好不好用。",
    "之前做过一段时间数据分析，有个习惯一直留着：改之前先定好怎么测，改完看逐题的对比，不只看平均分。",
    "这里的文章大多是论文问答项目的实验记录。文中的数字都能在项目 README 里找到出处，包括没做好的部分。",
  ],
  projects: [
    {
      name: "Paper Research Agent",
      kind: "RAG · Agent",
      repo: "paper-research-agent",
      desc: "只依据原文作答的论文问答 agent。104 道固定题上，正确且忠实从 16% 提到 78.8%，每题约 3 秒。",
      tag: "LangGraph · MCP · Milvus · FastAPI",
    },
  ],
};
