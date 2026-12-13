import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource/noto-serif-sc/600.css";
import "@fontsource/noto-sans-sc/400.css";
import "@fontsource/noto-sans-sc/600.css";
import "./global.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { profile } from "./profile";
import { Header } from "./navigation";
import Link from "next/link";
export const metadata = {
  title: {
    default: profile.name + " · LLM 应用与评测",
    template: "%s · " + profile.name,
  },
  description: profile.intro + " " + profile.introEn,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="zh-CN"
      className={GeistSans.variable + " " + GeistMono.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch{}',
          }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <footer>
          <span>
            © 2026 {profile.name}
          </span>
          <span className="footer-links">
            <a href={profile.github}>GitHub</a>
            {profile.email && <a href={"mailto:" + profile.email}>Email</a>}
            <Link href="/playground/">Playground</Link>
          </span>
        </footer>
      </body>
    </html>
  );
}
