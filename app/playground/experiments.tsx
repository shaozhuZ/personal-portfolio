"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
function palette() {
  return Array.from(
    { length: 5 },
    () =>
      "#" +
      Math.floor(Math.random() * 16777216)
        .toString(16)
        .padStart(6, "0"),
  );
}
function Colors() {
  const [colors, mix] = useState(palette);
  return (
    <>
      <div>
        {colors.map((c, i) => (
          <i key={i} style={{ background: c }} />
        ))}
      </div>
      <code>{colors.join(" ")}</code>
      <button className="primary" onClick={() => mix(palette())}>
        换一组
      </button>
    </>
  );
}
function Music() {
  const audio = useRef<AudioContext | null>(null);
  useEffect(
    () => () => {
      audio.current?.close();
    },
    [],
  );
  function play() {
    audio.current?.close();
    const ctx = (audio.current = new AudioContext());
    ctx.resume();
    for (let j = 0; j < 8; j++) {
      const t = ctx.currentTime + j * 0.19,
        o = ctx.createOscillator(),
        g = ctx.createGain();
      o.frequency.value = [262, 294, 330, 392, 440, 523][
        Math.floor(Math.random() * 6)
      ];
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.46);
    }
  }
  return (
    <button className="primary" onClick={play}>
      播放随机旋律 ♫
    </button>
  );
}
function Canvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  function draw(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!e.buttons) return;
    const c = e.currentTarget,
      ctx = c.getContext("2d")!;
    ctx.fillStyle = "#49359e";
    ctx.fillRect(
      Math.floor((e.nativeEvent.offsetX * 16) / c.clientWidth),
      Math.floor((e.nativeEvent.offsetY * 16) / c.clientHeight),
      1,
      1,
    );
  }
  return (
    <>
      <canvas
        aria-label="像素画板"
        ref={canvas}
        width={16}
        height={16}
        onPointerDown={draw}
        onPointerMove={draw}
      />
      <button
        className="primary"
        onClick={() =>
          canvas.current?.getContext("2d")?.clearRect(0, 0, 16, 16)
        }
      >
        清空画板
      </button>
    </>
  );
}
const projects = [
  {
    name: "Hue Lab",
    desc: "一键生成五种颜色，附带可复制的十六进制色值。",
    tag: "JavaScript",
    Demo: Colors,
  },
  {
    name: "Waveform",
    desc: "从五声音阶里随机选音，合成一段短旋律。每次点击都有不同的组合。",
    tag: "Web Audio API",
    Demo: Music,
  },
  {
    name: "Pixel Cat",
    desc: "在 16 × 16 的画布上用鼠标或手指画一只像素猫。",
    tag: "Canvas",
    Demo: Canvas,
  },
];
export default function Projects() {
  const [selected, select] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const item = selected === null ? null : projects[selected];
  return (
    <>
      {projects.map(({ name }, i) => (
        <motion.button
          key={name}
          className="card"
          whileHover={reduced ? undefined : { y: -3 }}
          onClick={() => {
            select(i);
            dialog.current?.showModal();
          }}
        >
          <span className="caption">
            <strong>{name}</strong>
            <span>{["配色生成器", "随机旋律", "像素画板"][i]}</span>
            <ArrowUpRight size={18} />
          </span>
        </motion.button>
      ))}
      <dialog
        ref={dialog}
        onClose={() => select(null)}
        aria-labelledby="demo-title"
      >
        <button aria-label="关闭" onClick={() => dialog.current?.close()}>
          ×
        </button>
        <h2 id="demo-title">{item?.name}</h2>
        <p>{item?.desc}</p>
        <div id="demo">{item && <item.Demo />}</div>
      </dialog>
    </>
  );
}
