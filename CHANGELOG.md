# Changelog

All notable changes to this project will be documented in this file.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added — 2026-12-30 (dsh@westwellwestwell-name1)
- 博客 +6 篇长尾指南（`src/pages/blog/`）：MergeOfflineBlogPage、PasswordProtectBlogPage、ExtractImagesBlogPage、PageNumbersBlogPage、WhyPdfLargeBlogPage、WatermarkPdfBlogPage，均带 FAQPage JSON-LD、工具内链与文章互链
- `FaqJsonLd.tsx` 组件：FAQPage 结构化数据复用
- 路由（App.tsx）与博客列表（BlogHomePage.tsx）同步接线

### Changed — 2026-12-30 (dsh@westwellwestwell-name1)
- `BlogLayout.tsx` 升级：新增 `description` prop + useEffect，所有文章（含旧 5 篇）现在每页有独立 `document.title` 与 meta description——修复 SPA 全站共用单一 title 的 SEO 短板
- `sitemap.xml` 新增 6 个博客 URL（现 21 个）

### 运维 — 2026-12-30 (dsh@westwellwestwell-name1)
- AdSense 被拒（Low value content）：整改 = 内容扩充 + 持续周更，复审决策日 2027-02-27
- Cloudflare：大陆全站屏蔽、HTML 30min 边缘缓存（Crawler Hints 对文章页生效）
- 周更候选关键词清单已入 项目总结.md 第七节
