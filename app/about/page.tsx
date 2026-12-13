import { profile as p } from "../profile";
export const metadata = { title: "About" };
export default function About() {
  return (
    <>
      <h1>你好，我是 {p.name}。</h1>
      {p.about.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <p>
        <a href={p.github}>GitHub ↗</a>
        {p.email && <a href={"mailto:" + p.email}>　Email ↗</a>}
      </p>
    </>
  );
}
