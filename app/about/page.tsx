import { profile as p } from "../profile";
import { Tabs } from "../navigation";
export const metadata = { title: "About" };
export default function About() {
  const links = [
    { label: "GitHub", href: p.github },
    { label: "Email", href: p.email && "mailto:" + p.email },
    { label: "LinkedIn", href: p.linkedin },
    { label: "Résumé", href: p.resume },
  ].filter((l) => l.href);
  return (
    <>
      <h1 className="sr-only">About</h1>
      <Tabs />
      {p.about.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <div className="en-block" lang="en">
        {p.aboutEn.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <h3>联系 · Contact</h3>
      <p className="contact">
        {links.map((l) => (
          <a key={l.label} href={l.href}>
            {l.label} ↗
          </a>
        ))}
      </p>
    </>
  );
}
