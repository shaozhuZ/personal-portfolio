import Experiments from "./experiments";
import { Kicker } from "../ui";
export const metadata = { title: "Playground" };
export default function Playground() {
  return (
    <article className="about">
      <Kicker>附录 · Playground</Kicker>
      <h1>几个小玩意</h1>
      <p>和工作无关，写着玩的。</p>
      <Experiments />
    </article>
  );
}
