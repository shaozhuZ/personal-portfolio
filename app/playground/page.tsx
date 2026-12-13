import Link from "next/link";
import Experiments from "./experiments";
export const metadata = { title: "Playground" };
export default function Playground() {
  return (
    <>
      <Link className="back" href="/">← 首页</Link>
      <h1 className="page-title">Playground</h1>
      <p>几个和工作无关的小玩意。</p>
      <Experiments />
    </>
  );
}
