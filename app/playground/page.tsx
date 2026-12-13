import { Tabs } from "../navigation";
import Experiments from "./experiments";
export const metadata = { title: "Playground" };
export default function Playground() {
  return (
    <>
      <h1 className="sr-only">Playground</h1>
      <Tabs />
      <Experiments />
    </>
  );
}
