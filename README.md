# shaozhuZ · Blog

白底单栏技术博客，使用 Next.js App Router、TypeScript、MDX、Tailwind CSS 和 Geist。文章与站点一起静态导出，无需数据库。默认浅色，主题选择保存在浏览器中。

## 开发

推荐 Node.js 22 或 24，使用 npm。

```sh
npm ci
npm run dev
```

打开 http://localhost:3000/posts/ 。首页和 /posts/ 共用同一个文章列表。

## 内容维护

- 新文章放到 `notes/文章标识.mdx`，在 `notes/index.ts` 导入组件并添加记录。slug 需唯一，建议使用小写英文及连字符。列表按年份倒序，同一年内按记录顺序展示。每篇文章会生成独立的 `/posts/文章标识/` 页面。
- 在 `app/profile.ts` 修改个人简介（中英文）、联系方式和项目。email、linkedin、resume 留空时不显示。
- 在 `app/navigation.tsx` 编辑签名图形和导航，样式在 `app/global.css`。
- 互动实验位于 `app/playground/experiments.tsx`，入口在页脚。

## 构建和部署

```sh
npm run typecheck
npm run build
```

将 `out/` 目录内全部文件放在静态站点根目录，保留 `_next/` 和各级 index.html。也可以在 Vercel 中导入源码仓库，使用 Next.js 预设。

本地预览静态文件可执行 `python3 -m http.server 3000 --directory out`。请使用 HTTP 访问，直接双击 HTML 文件无法加载根路径资源。
