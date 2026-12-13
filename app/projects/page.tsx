import { profile } from "../profile";
import { Tabs } from "../navigation";
export const metadata = { title: "Projects" };
export default function Projects() {
  return (
    <>
      <h1 className="sr-only">Projects</h1>
      <Tabs />
      {profile.projects.map((p) => (
        <a className="entry" key={p.repo} href={profile.github + "/" + p.repo}>
          {p.name} ↗{" "}
          <small>
            {p.desc} · {p.tag}
          </small>
        </a>
      ))}
    </>
  );
}
