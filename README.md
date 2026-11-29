# Journey Collection

旅行计划集，基于 Vite 的原生 HTML/CSS/JavaScript 多页面静态站点，自动部署到 GitHub Pages。首页展示计划目录，每份计划有独立页面。

## 开发

```bash
npm install
npm run dev      # http://localhost:5173/Island-travel/
npm run build    # 产物在 dist/
npm run preview  # 本地预览构建产物
```

## 目录

```
index.html                       计划列表首页
plans/<计划ID>/index.html        每份计划的独立页面与正文
src/data/plans.js                首页计划目录：标题、日期、简介、标签
src/pages/home.js               首页入口
src/pages/plan.js               计划页公共入口
src/features/                   公共交互：滚动 / Tab / 图片查看 / 清单 / 显现动画
src/styles/                     基础 / 公共组件 / 首页 / 计划 / 响应式样式
public/assets/plans/<计划ID>/    各计划公开图片（原样复制到构建产物）
docs/plans/<计划ID>.md           原始资料归档，不参与构建发布
```

## 新增一份计划

1. 选一个唯一且稳定的计划 ID，例如 `dali-2027`。
2. 复制 `plans/wailingding-2026/` 为 `plans/dali-2027/`，修改页面正文、标题、描述和 `<body data-plan-id="dali-2027">`，保留 `/src/pages/plan.js` 入口。页面区块可按需增删，公共交互会跳过不存在的组件。
3. 将图片放到 `public/assets/plans/dali-2027/`，HTML 中用 `%BASE_URL%assets/plans/dali-2027/图片名.jpg` 引用；返回首页使用 `%BASE_URL%`，不要写死仓库路径。
4. 在 `src/data/plans.js` 的 `plans` 数组中添加一项，填写 `id`、`title`、`subtitle`、`dates`、`duration`、`people`、`description`、`tags`。首页会自动生成卡片，构建会自动包含 `plans/<计划ID>/index.html`，无需修改 Vite 配置。
5. 执行 `npm run build`，再用 `npm run preview` 检查首页、计划直链、图片及交互。

每份计划的清单独立保存在浏览器本地；更改计划 ID 会使用新的存储空间。原外伶仃岛清单会自动迁移。旧首页的 `#overview` 等章节链接仍会跳转到原计划对应章节。

计划 HTML 是网页内容来源，`docs/plans/` 仅作资料归档，不会自动同步到网页。订单截图放入 `public/` 后会公开发布，请先确认已脱敏。

## 部署

推送到 `main` 分支后，`.github/workflows/deploy.yml` 自动构建并发布到 GitHub Pages。

首次使用需在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。

若改用自定义域名或用户主页（根路径），构建时指定：

```bash
BASE_PATH=/ npm run build
```
