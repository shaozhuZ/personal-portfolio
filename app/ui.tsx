import Link from "next/link";
import { posts } from "../notes";
import { profile } from "./profile";

export function Kicker({ children }: { children: React.ReactNode }) {
  return <div className="kicker">{children}</div>;
}

export function SectionHead({ title, aside }: { title: string; aside?: string }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {aside && <span>{aside}</span>}
    </div>
  );
}

export function Metrics() {
  const { metrics } = profile.projects[0];
  return (
    <dl className="metrics">
      {metrics.map((m) => (
        <div key={m.label}>
          <dd>{m.to}</dd>
          <dt>
            {m.label}
            <span>起点 {m.from}</span>
          </dt>
        </div>
      ))}
    </dl>
  );
}

export function PostList({ only }: { only?: string[] }) {
  const list = only
    ? only.map((s) => posts.find((p) => p.slug === s)!).filter(Boolean)
    : posts;
  return (
    <ol className="toc">
      {list.map(({ slug, title, category, minutes }, i) => (
        <li key={slug}>
          <Link href={"/posts/" + slug + "/"}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <span className="title">{title}</span>
            <span className="meta">
              {category} · {minutes} min
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
