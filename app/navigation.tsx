"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { profile } from "./profile";

function MenuLink({ name }: { name: string }) {
  const path = usePathname();
  const slug = name === "Blog" ? "posts" : name.toLowerCase();
  const active =
    path.split("/")[1] === slug || (path === "/" && slug === "posts");
  return (
    <Link
      href={"/" + slug + "/"}
      aria-current={active ? "page" : undefined}
      className={active ? "active" : ""}
    >
      {name}
    </Link>
  );
}
function switchMode() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}
export function Header() {
  return (
    <header>
      <Link href="/about/" aria-label={profile.name}>
        <svg className="mark" viewBox="0 0 90 60" width="76" strokeWidth="2.6">
          <path d="M23 24C17 15 61 4 76 9Q81 12 50 28L12 49Q6 52 12 45Q24 36 59 39Q78 41 78 34M48 19Q16 31 25 35Q46 39 17 52M61 17L38 55M50 45Q60 27 60 34T72 33" />
          <path d="M8 57Q41 47 84 44" strokeWidth="1.5" />
        </svg>
      </Link>
      <nav aria-label="主导航">
        <MenuLink name="Blog" />
        <MenuLink name="Projects" />
        <MenuLink name="About" />
        <a href={profile.github} aria-label="GitHub">
          <svg viewBox="0 0 24 24" strokeWidth="1.6">
            <path d="M9 22v-4c-4 1-4-2-6-2m12 6v-4a4 4 0 0 0-1-2.8C21 14 22 8 19 5q.5-2 0-3-2 0-4 1-3-.7-6 0-2-1-4-1-.5 1 0 3C2 8 3 14 10 15.2A4 4 0 0 0 9 18" />
          </svg>
        </a>
        <button aria-label="切换明暗主题" onClick={switchMode}>
          <Sun className="sun" />
          <Moon className="moon" />
        </button>
      </nav>
    </header>
  );
}
export function Tabs() {
  return (
    <div className="tabs" role="navigation" aria-label="栏目">
      <MenuLink name="Blog" />
      <MenuLink name="Projects" />
      <MenuLink name="Playground" />
    </div>
  );
}
