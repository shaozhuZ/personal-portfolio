"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { profile } from "./profile";

const sections = [
  { name: "文章", slug: "posts" },
  { name: "项目", slug: "projects" },
  { name: "关于", slug: "about" },
];

function switchMode() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}
export function Header() {
  const path = usePathname();
  const current = path.split("/")[1] || "posts";
  return (
    <header className="masthead">
      <Link href="/" className="wordmark" aria-label={profile.name + " 首页"}>
        {profile.name}
        <span>LLM 应用与评测</span>
      </Link>
      <nav aria-label="主导航">
        {sections.map(({ name, slug }) => (
          <Link
            key={slug}
            href={"/" + slug + "/"}
            aria-current={current === slug ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
        <a href={profile.github} aria-label="GitHub" className="icon">
          <svg viewBox="0 0 24 24" strokeWidth="1.6">
            <path d="M9 22v-4c-4 1-4-2-6-2m12 6v-4a4 4 0 0 0-1-2.8C21 14 22 8 19 5q.5-2 0-3-2 0-4 1-3-.7-6 0-2-1-4-1-.5 1 0 3C2 8 3 14 10 15.2A4 4 0 0 0 9 18" />
          </svg>
        </a>
        <button aria-label="切换明暗主题" onClick={switchMode} className="icon">
          <Sun className="sun" />
          <Moon className="moon" />
        </button>
      </nav>
    </header>
  );
}
