import { profile } from "../profile";
import { Kicker, Metrics, PostList, SectionHead } from "../ui";
export const metadata = { title: "Projects" };

export default function Projects() {
  const p = profile.projects[0];
  return (
    <article className="project">
      <Kicker>项目 · Projects</Kicker>
      <h1>{p.name}</h1>
      <p className="dek">{p.desc}</p>
      <p className="en">{p.descEn}</p>

      <Metrics />

      <figure className="exhibit">
        <div className="q">
          <span>问</span>
          How does vLLM reduce the memory copying overhead caused by beam search
          candidates sharing a KV cache?
        </div>
        <div className="a">
          <span>答</span>
          <div>
            vLLM uses physical block sharing so most KV-cache blocks can be
            shared across beam candidates. It applies copy-on-write only when a
            candidate’s newly generated tokens fall within an old shared block,
            so only one block needs to be copied.<sup>[1]</sup>
          </div>
        </div>
        <blockquote>
          <cite>[1] Efficient Memory Management for Large Language Model Serving with PagedAttention · chunk 56</cite>
          This frequent memory copy overhead is significantly reduced by vLLM’s
          physical block sharing.
        </blockquote>
        <figcaption>
          图 1　一次真实问答。用时 3.9 秒，一次模型调用；答案后面附上它依据的原文段落，读者可以逐句核对。
        </figcaption>
      </figure>

      <dl className="facts">
        <div>
          <dt>做法</dt>
          <dd>代码负责检索和重排（dense → Voyage rerank），模型只看 5 段编号原文，用严格 JSON 返回答案和引用。</dd>
        </div>
        <div>
          <dt>评测</dt>
          <dd>{p.note}LLM 裁判先用 20 个人工标注校准。</dd>
        </div>
        <div>
          <dt>技术</dt>
          <dd>{p.tag}</dd>
        </div>
        <div>
          <dt>代码</dt>
          <dd>
            <a href={profile.github + "/" + p.repo}>
              github.com/shaozhuZ/{p.repo} ↗
            </a>
          </dd>
        </div>
      </dl>

      <SectionHead title="相关文章" />
      <PostList only={p.posts} />
    </article>
  );
}
