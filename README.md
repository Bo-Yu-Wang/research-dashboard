# Boyu’s Research Dashboard

简洁的静态科研主页。没有数据库、登录、构建工具或插件。通过 `data.js` 维护科研任务、会议与论文记录。

## 部署
1. 在 GitHub 创建新的仓库 `research-dashboard`（不要覆盖原有个人主页）。普通 GitHub Pages 网站为公开访问；请不要放入未公开论文或私人数据。
2. 将 `index.html`、`data.js`、`favicon.png`、`favicon.ico` 和 `.nojekyll` 上传到仓库根目录（可以不上传本 README）。
3. Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save。
4. 部署成功后访问 `https://YOUR-USERNAME.github.io/research-dashboard/`。

## 更新
在 GitHub 仓库打开 `data.js`，点击铅笔编辑并 Commit changes。所有设备访问同一个地址，部署完成后显示更新结果。日期采用 YYYY-MM-DD。甘特图按每月上中下旬自动计算，可为一个任务填写多个日期区间。甘特图在浅色与深色模式下分别采用 `ganttPalette` 与 `ganttPaletteDark` 中的十组配色（浅色：4a6fa5、5b9a8b、8b9d77、b58376、64748b、4c8396、a3906e、5e7f6b、8c7a76、3b5d82；深色：5b84bd、4ea193、7da47a、c2887b、7c8ea6、5697ad、b8a074、64997d、a68c86、4e78a6）。任务不填写 `color` 时按顺序自动选色，用完后循环；需要固定颜色时可填写十六进制颜色（如 `color: "#4a6fa5"`，深色模式可另指定 `darkColor`）。会议的 `link` 放在会议名称上，`titleLink` 放在报告题目上，`status` 可填写 Oral、Online Oral、口头报告或 Planned。`dates` 使用 `Sep. 2-6` 格式，不重复年份；只有月份时填写 `Oct.`。论文的 `link` 指向 DOI，`history` 保存 `{ date: "YYYY-MM-DD", journal: "SS", event: "Submitted" }` 投稿事件，在页面中展开查看；会议论文的 `journal` 项采用“会议缩写（不含年份时补上年份）+ 换行 + 城市, 国家”（澳、美、加地址省略州/省名）。修改布局才需要编辑 `index.html`。

## 本地预览
将两个文件放在同一目录，浏览器打开 `index.html` 即可。

若需要仅自己查看：请使用私有仓库 README 或其他带访问控制的托管服务，不要将私有数据部署到公开 Pages。隐藏网址不是权限保护。

## 日期来源

投稿历史目前依据提供的个人记录录入：RESS → SS 对应 2024 年 Structural Safety 论文，JEM → AMM 对应 2025 年 Applied Mathematical Modelling 论文；2026 年 SS 稿件更新为 8 月 19 日投稿、10 月 25 日拒稿。这些对应关系已由本人确认。两篇已发表论文的收稿、最终修改及接收日期已依据提供的期刊截图补齐；投稿历史截止 Accepted，不列出上线或正式版本事件。个人记录中的中间修改日期保留。历史会议只给出月份时不推测具体日程。

## 论文标题规范

所有现有及新增论文均使用 Title Case：实词首字母大写；冠词、连接词和介词等虚词（如 a、an、the、and、or、of、for、with、as、in、under）小写，标题或冒号后副标题的首词仍大写。连字符连接的实词分别大写（如 Time-Dependent、Interval-Valued），缩写（如 IS、TIRA-CL）保留原样。此规范适用于 `papers` 中的每个 `title`，填写时直接存储规范化标题。

## 甘特图时间窗口

甘特图始终显示连续 7 个月，包含截止月份。只修改 `timeline.end`（`YYYY-MM`），起始月份会自动向前推 6 个月。例如 `2027-03` 显示 2026 年 9 月至 2027 年 3 月；改为 `2027-04` 后显示 2026 年 10 月至 2027 年 4 月，自动移除最前面的 9 月。任务的任何时间段都未与当前窗口重叠时，自动隐藏该行；原始任务记录保留，任务颜色也不会因其他行隐藏而改变。
