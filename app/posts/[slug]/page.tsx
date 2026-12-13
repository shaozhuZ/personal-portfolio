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
  const { title, category, year, minutes, Content } = await findPost(props);
  return (
    <article className="single">
      <h1>{title}</h1>
      <small>
        {year} · {category} · {minutes} min
      </small>
      <Content />
      <Link href="/posts/">← 返回文章列表</Link>
    </article>
  );
}
