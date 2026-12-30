---
name: aixiot-deploy-verify
description: 部署结果查 GitHub commit status；线上内容验证走代理 10.100.1.140:6268（本机直连被自建 CN 屏蔽和 GFW 双重挡）
metadata:
  type: project
  author: dsh@westwellwestwell-name1
---

pdf-tools 部署链路：`git push origin main` → Vercel 自动构建 → 结果查 `gh api repos/haizeigh/pdf-tools/commits/main/status --jq .state`（success 即已上线）。本机大陆出口（58.34.76.58）直连 aixiaot.com 会被 Cloudflare 大陆全站屏蔽规则 403；vercel.app 与 api.vercel.com 被 GFW 阻断——**线上内容验证必须走代理**：`curl -x http://10.100.1.140:6268`（台湾出口，实测可用）。SPA 注意：curl 抓 HTML 只能看到 shell（title 是全局静态的），验证文章内容要抓 `/assets/index-*.js` bundle grep 特征串。
**Why:** 2026-12-30 部署 6 篇博客时，直连验证全部失败，换代理后全过；SPA 的 HTML 验证一度误导（shell 里看不到文章内容）。
**How to apply:** 每次部署后两步走：gh 查 commit status → curl 走代理抓 URL（200）+ bundle grep 文章标题确认内容上线。
