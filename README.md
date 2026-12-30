# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## 改动记录

### 2026-12-30 — SEO 内容冲刺 + BlogLayout 升级（dsh@westwellwestwell-name1）
- 博客 +6 篇长尾指南（离线合并 / 加密码 / 提取图片 / 加页码 / PDF 体积诊断 / 加水印），全部带 FAQ JSON-LD
- BlogLayout 升级：每篇文章独立 document.title + meta description（修复 SPA 全站单一 title）
- sitemap 21 URL；线上验证通过（Vercel success + 代理抓包 bundle grep）
- AdSense 被拒（Low value content）→ 内容整改中，复审决策日 2027-02-27

## 待办

- [ ] 每周一从候选清单发 1~2 篇文章（清单在 项目总结.md 第七节；每周一 09:00 有提醒）（2026-12-30 提出）
- [ ] Search Console 对 6 个新 URL"请求编入索引"（2026-12-30 提出，用户手动操作）
- [ ] 2027-02-27 复审决策：看 Search Console 展示量，达标则 AdSense Request Review（2026-12-30 提出）
- [ ] 若做 HTML 输出类新工具（如 Word 转 PDF），需同步 BlogLayout 风格的营销页（2026-12-30 提出）
