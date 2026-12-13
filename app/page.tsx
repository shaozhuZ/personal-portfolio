import Link from "next/link";
import { posts } from "../notes";
import { profile } from "./profile";
import { Kicker, Metrics, PostList, SectionHead } from "./ui";

export default function Home() {
  const lead = profile.projects[0];
  return (
    <>
      <section className="hero">
        <Kicker>技术笔记 · 2026</Kicker>
        <h1>
          做 LLM 应用，
          <br />
          也做它们的评测。
        </h1>
        <p className="dek">
          这里记录我怎么把一个论文问答 agent 从“经常编话”改到“只说原文里有的”：每一步改了什么，测出来的数字，以及没做好的地方。
        </p>
        <p className="en">{profile.introEn}</p>
      </section>

      <section className="feature">
        <SectionHead title={lead.name} aside="主要项目" />
        <Metrics />
        <p className="feature-note">
          {lead.note}{" "}
          <Link href="/projects/">项目详情 →</Link>
        </p>
      </section>

      <section>
        <SectionHead
          title="文章"
          aside={String(posts.length).padStart(2, "0") + " 篇"}
        />
        <PostList />
      </section>
    </>
  );
}
