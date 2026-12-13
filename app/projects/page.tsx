import Link from "next/link";
import { profile } from "../profile";
import { posts } from "../../notes";
import { Tabs } from "../navigation";
export const metadata = { title: "Projects" };
export default function Projects() {
  return (
    <>
      <h1 className="sr-only">Projects</h1>
      <Tabs />
      {profile.projects.map((p) => (
        <article className="project" key={p.repo}>
          <h2>
            <a href={profile.github + "/" + p.repo}>{p.name} ↗</a>
          </h2>
          <p>{p.desc}</p>
          <p className="en">{p.descEn}</p>
          <dl className="metrics">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dt>
                  {m.label} <span>{m.en}</span>
                </dt>
                <dd>
                  <s>{m.from}</s> → {m.to}
                </dd>
              </div>
            ))}
          </dl>
          <small className="note">
            {p.note}
            <br />
            {p.tag}
          </small>
          <h3>相关文章</h3>
          <ul className="related">
            {p.posts.map((slug) => {
              const post = posts.find((x) => x.slug === slug);
              return (
                post && (
                  <li key={slug}>
                    <Link href={"/posts/" + slug + "/"}>{post.title}</Link>
                  </li>
                )
              );
            })}
          </ul>
        </article>
      ))}
    </>
  );
}
