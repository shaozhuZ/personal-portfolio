import "./global.css";
import { GeistSans } from "geist/font/sans";
import { profile } from "./profile";
import { Header } from "./navigation";
import Link from "next/link";
export const metadata = {
  title: {
    default: "Blog · " + profile.name,
    template: "%s · " + profile.name,
  },
  description: profile.intro + " " + profile.introEn,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={GeistSans.variable} suppressHydrationWarning>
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
        <main>
          {children}
          <footer>
            <Link href="/about/">{profile.name}</Link> ·{" "}
            <a href={profile.github}>GitHub ↗</a>
            {profile.email && (
              <>
                {" "}·{" "}<a href={"mailto:" + profile.email}>Email ↗</a>
              </>
            )}
            <Link className="footer-aside" href="/playground/">
              Playground
            </Link>
          </footer>
        </main>
      </body>
    </html>
  );
}
