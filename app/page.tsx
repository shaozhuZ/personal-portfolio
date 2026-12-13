import Link from "next/link";
import { posts } from "../notes";
import { profile } from "./profile";
import { Tabs } from "./navigation";
export default function Blog() {
  const years = Array.from(new Set(posts.map((p) => p.year))).sort(
    (a, b) => b - a,
  );
  const lead = profile.projects[0];
  return (
    <>
      <section className="hero">
        <h1>
          你好，我是 {profile.name}。<br />
          {profile.intro}
        </h1>
        <p className="en">{profile.introEn}</p>
        <p>
          最近在做{" "}
          <Link href="/projects/">{lead.name}</Link>
          ：在固定题集上，把回答“正确且忠实于原文”的比例从{" "}
          {lead.metrics[0].from} 提到 {lead.metrics[0].to}，每题约 3 秒。
        </p>
      </section>
      <Tabs />
      {years.map((year) => (
        <section key={year}>
          <div className="year">{year}</div>
          {posts
            .filter((p) => p.year === year)
            .map(({ title, slug, category, minutes }) => (
              <Link className="entry" key={slug} href={"/posts/" + slug + "/"}>
                {title}
                <small>
                  {category} · {minutes} min
                </small>
              </Link>
            ))}
        </section>
      ))}
    </>
  );
}
