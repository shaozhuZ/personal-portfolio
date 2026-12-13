import Faithfulness from "./faithfulness.mdx";
import Latency from "./latency.mdx";
import Retrieval from "./retrieval.mdx";
import FastPath from "./fast-path.mdx";
import Validation from "./validation.mdx";
import NotDoing from "./not-doing.mdx";
export const posts = [
  {
    slug: "faithfulness",
    title: "答对了，但不合格",
    category: "Evaluation",
    year: 2026,
    minutes: 5,
    Content: Faithfulness,
  },
  {
    slug: "latency",
    title: "30 秒都花在了哪里",
    category: "Engineering",
    year: 2026,
    minutes: 4,
    Content: Latency,
  },
  {
    slug: "retrieval",
    title: "混合检索没帮上忙，rerank 帮上了",
    category: "Retrieval",
    year: 2026,
    minutes: 5,
    Content: Retrieval,
  },
  {
    slug: "fast-path",
    title: "一次检索，一次模型调用",
    category: "Agent",
    year: 2026,
    minutes: 5,
    Content: FastPath,
  },
  {
    slug: "validation",
    title: "换 44 道新题再测一次",
    category: "Evaluation",
    year: 2026,
    minutes: 4,
    Content: Validation,
  },
  {
    slug: "not-doing",
    title: "看完错题，先不做的三件事",
    category: "Notes",
    year: 2026,
    minutes: 3,
    Content: NotDoing,
  },
];
