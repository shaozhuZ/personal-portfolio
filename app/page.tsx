import Link from "next/link";
import { posts } from "../notes";
import { Tabs } from "./navigation";
export default function Blog() {
  const years = Array.from(new Set(posts.map((p) => p.year))).sort(
    (a, b) => b - a,
  );
  return (
    <>
      <h1 className="sr-only">Blog</h1>
      <Tabs />
      {years.map((year) => (
        <section key={year}>
          <div className="year">{year}</div>
          {posts
            .filter((p) => p.year === year)
            .map(({ title, slug, Content, category, minutes }) => (
              <details key={slug}>
                <summary>
                  {title}
                  <small>
                    {category} · {minutes} min
                  </small>
                </summary>
                <article>
                  <Content />
                  <Link href={"/posts/" + slug + "/"}>独立阅读 ↗</Link>
                </article>
              </details>
            ))}
        </section>
      ))}
    </>
  );
}
