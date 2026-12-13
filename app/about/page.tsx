import { profile as p } from "../profile";
import { Kicker, SectionHead } from "../ui";
export const metadata = { title: "About" };

export default function About() {
  const links = [
    { label: "GitHub", href: p.github },
    { label: "Email", href: p.email && "mailto:" + p.email },
    { label: "LinkedIn", href: p.linkedin },
    { label: "Résumé", href: p.resume },
  ].filter((l) => l.href);
  return (
    <article className="about">
      <Kicker>关于 · About</Kicker>
      <h1>你好，我是 {p.name}。</h1>
      {p.about.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <div className="en-block" lang="en">
        {p.aboutEn.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <SectionHead title="联系" aside="Contact" />
      <ul className="contact">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href}>{l.label} ↗</a>
          </li>
        ))}
      </ul>
    </article>
  );
}
