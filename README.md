# 金铲铲阵容模拟器 V1.14 PWA

## GitHub Pages（首次部署）
1. 登录 https://github.com/new ，创建公开（Public）仓库 `jcc-lineup`，可勾选 Add a README file。
2. 解压部署 ZIP。在仓库 Code 页面选择 Add file → Upload files，上传解压后的文件（不要把 ZIP 当成网站文件上传）。确保 index.html、sw.js、manifest.webmanifest、两个 PNG 图标处于仓库根目录。可同时上传数据库 JSON 和 README.md；.nojekyll 是可选的。
3. Commit changes。进入 Settings → Pages → Build and deployment，Source 选 Deploy from a branch，分支 main，文件夹 /(root)，Save。
4. 在 Pages 页面查看 GitHub 分配的实际 HTTPS 地址；一般形如 https://你的用户名.github.io/jcc-lineup/ 。打开后使用 Chrome 菜单「安装应用」或「添加到主屏幕」。

## 更新与离线
- 后续上传新版 index.html 等变动文件时，同时修改 sw.js 的 VERSION（每次新版本必须不同），提交到同一分支。新版本缓存安装成功后，在旧版所有窗口关闭后激活。
- 先联网打开一次，等 Service Worker 缓存成功后即可离线启动和计算。第三方头像仅在加载并缓存后可离线显示；初次未缓存时用原程序的回退逻辑。浏览器清理数据可能清除缓存与阵容。
- 数据库 JSON 是原内置的 S19 预览版（包含射程）。没有已验证的金铲铲正式服实时数据源。原更新设置继续有效；不会自动以 TFT 数值覆盖国服。
- 原本地 HTML 与网站使用不同的浏览器存储，阵容不会自动迁移；站点内后续升级保留同源存储。
- 复制阵容仍是文本，未实现国服官方阵容码生成。

## 本地开发
在这个目录运行 `python -m http.server 8000`，访问 http://localhost:8000/ 。不要用 file:// 或 content:// 测试 PWA 安装。