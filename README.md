# Research Dashboard

简洁的静态科研主页。没有数据库、登录、构建工具或插件。示例论文及导师为占位内容。

## 部署
1. 在 GitHub 创建新的仓库 `research-dashboard`（不要覆盖原有个人主页）。普通 GitHub Pages 网站为公开访问；请不要放入未公开论文或私人数据。
2. 将 `index.html`、`data.js` 和 `.nojekyll` 上传到仓库根目录（可以不上传本 README）。
3. Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save。
4. 部署成功后访问 `https://YOUR-USERNAME.github.io/research-dashboard/`。

## 更新
在 GitHub 仓库打开 `data.js`，点击铅笔编辑并 Commit changes。所有设备访问同一个地址，部署完成后显示更新结果。日期采用 YYYY-MM-DD。甘特图按每月上中下旬自动计算，可为一个任务填写多个日期区间。颜色可选 rose、yellow、green、purple。修改布局才需要编辑 `index.html`。

## 本地预览
将两个文件放在同一目录，浏览器打开 `index.html` 即可。

若需要仅自己查看：请使用私有仓库 README 或其他带访问控制的托管服务，不要将私有数据部署到公开 Pages。隐藏网址不是权限保护。
