import { posts } from "../../../notes";
import { notFound } from "next/navigation";
import Link from "next/link";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
async function findPost({ params }: Props) {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return { title: (await findPost(props)).title };
}
export default async function Post(props: Props) {
  const post = await findPost(props);
  const { title, category, year, minutes, Content } = post;
  const i = posts.indexOf(post);
  const next = posts[i + 1];
  return (
    <article className="single">
      <div className="kicker">
        No. {String(i + 1).padStart(2, "0")} · {category} · {year} · {minutes} min
      </div>
      <h1>{title}</h1>
      <div className="prose">
        <Content />
      </div>
      <nav className="post-nav" aria-label="文章导航">
        <Link href="/posts/">← 全部文章</Link>
        {next && (
          <Link href={"/posts/" + next.slug + "/"}>
            下一篇：{next.title} →
          </Link>
        )}
      </nav>
    </article>
  );
}
