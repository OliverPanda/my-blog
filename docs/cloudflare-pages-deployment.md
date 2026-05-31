# Cloudflare Pages 部署与运维手册

本文档用于把本 Astro 个人案例站快速发布到 Cloudflare Pages，并说明后续如何更新、管理和迁移到自定义域名。

## 当前部署方案

- 托管平台：Cloudflare Pages
- 发布产物：`dist/`
- 项目名：`oliver-panda-case-site`
- 默认访问域名：`https://oliver-panda-case-site.pages.dev`
- 当前线上地址：`https://oliver-panda-case-site.pages.dev`
- 构建命令：`npm run build`
- 发布命令：`npm run deploy:cf:npx`

这个方案不需要自己购买服务器，也不需要先绑定域名。只用 `pages.dev` 默认域名时，可以先快速上线。

## 备案与边界

使用 `*.pages.dev` 快速上线时：

- 不需要购买服务器
- 不需要配置自定义域名
- 不需要先做 ICP 备案

但如果后续要面向中国大陆稳定访问、接入大陆 CDN 或使用中国大陆境内云服务，则仍需要按要求办理 ICP 备案。Cloudflare Pages 的海外托管可以解决“先上线”的问题，但不能替代备案。

## 首次上线步骤

### 1. 安装依赖

```bash
npm install
```

### 2. 本地构建检查

```bash
npm run build
```

构建成功后会生成 `dist/` 目录。当前站点应生成 15 个静态页面，包括：

- `/`
- `/about/`
- `/case-studies/`
- `/cooperation/`
- `/extended-cases/`
- `/faq/`
- `/methodology/`
- `/products/`
- `/resume/`
- `/projects/*/`

### 3. 准备 Cloudflare API Token

因为当前环境无法交互式登录 Cloudflare，需要使用 API Token。

创建位置：

```text
Cloudflare Dashboard -> My Profile -> API Tokens
https://dash.cloudflare.com/profile/api-tokens
```

首次只发布到 Pages，建议最小权限：

- `Account - Cloudflare Pages - Edit`

如果以后要绑定自定义域名并让 Cloudflare 管理 DNS，再增加：

- `Zone - DNS - Edit`

### 4. 设置临时 Token

PowerShell：

```powershell
$env:CLOUDFLARE_API_TOKEN="你的 Cloudflare API Token"
```

这个方式只对当前终端窗口有效，不会永久写入系统环境变量。

### 5. 部署到 Cloudflare Pages

推荐使用：

```bash
npm run deploy:cf:npx
```

如果已全局安装 Wrangler，也可以使用：

```bash
npm run deploy:cf
```

如果当前网络下 Wrangler 报 DNS 解析问题，可以在 PowerShell 中临时设置 Node DNS 顺序后重试：

```powershell
$env:NODE_OPTIONS="--dns-result-order=ipv4first"
npm run deploy:cf:npx
```

部署成功后，终端会返回 Cloudflare Pages 的访问地址。默认预期地址为：

```text
https://oliver-panda-case-site.pages.dev
```

## 无 API Token 时的手动上线方式

如果暂时不想把 Cloudflare API Token 放到本地终端，也可以通过 Cloudflare Dashboard 手动上传构建产物。

### 1. 先生成静态产物

```bash
npm run build
```

确认本地出现：

```text
dist/
```

### 2. 打开 Cloudflare Pages

进入：

```text
https://dash.cloudflare.com/
```

然后选择：

```text
Workers & Pages -> Create application -> Pages
```

### 3. 选择直接上传

选择：

```text
Upload assets / Direct Upload
```

项目名填写：

```text
oliver-panda-case-site
```

上传本地 `dist/` 目录中的全部文件。

如果 Cloudflare 页面要求上传压缩包，也可以上传仓库根目录下的：

```text
dist-upload.zip
```

这个压缩包由以下命令生成：

```powershell
Compress-Archive -Path dist\* -DestinationPath dist-upload.zip -Force
```

### 4. 发布并确认地址

发布成功后，Cloudflare 会生成：

```text
https://oliver-panda-case-site.pages.dev
```

如果项目名被占用，Cloudflare 会要求换一个项目名，最终地址会随项目名变化。

### 5. 后续手动更新

每次更新时：

1. 本地运行 `npm run build`
2. 打开 Cloudflare Pages 项目
3. 进入 `Deployments`
4. 选择上传新的 `dist/`

命令行部署更适合长期维护；手动上传更适合第一次快速上线。

## 日常更新流程

### 修改内容

项目案例优先修改：

```text
src/content/projects/*.md
```

页面模板和结构修改：

```text
src/pages/
src/components/
src/layouts/
src/styles/global.css
```

图片和视频素材放在：

```text
public/assets/images/
public/assets/videos/
```

### 发布更新

每次修改后执行：

```bash
npm run build
npm run deploy:cf:npx
```

或者直接：

```bash
npm run deploy:cf:npx
```

该脚本会先构建，再把最新 `dist/` 上传到 Cloudflare Pages。

## 本地预览

构建后预览：

```bash
npm run preview
```

开发时实时预览：

```bash
npm run dev
```

## Cloudflare 后台管理

进入 Cloudflare Dashboard：

```text
https://dash.cloudflare.com/
```

常用位置：

- `Workers & Pages`：查看 Pages 项目
- `Deployments`：查看每次部署记录
- `View details`：查看某次部署日志
- `Rollback`：回滚到某次历史部署
- `Custom domains`：绑定自己的域名

## 缓存与安全头

项目已在 `public/_headers` 中配置 Cloudflare Pages 会自动识别的响应头。构建后该文件会进入：

```text
dist/_headers
```

当前策略：

- HTML：`max-age=0, must-revalidate`，避免页面内容更新后长期被缓存
- Astro 静态资源：`max-age=31536000, immutable`，适合带 hash 的构建资源
- 图片和视频：缓存 7 天
- 基础安全头：`nosniff`、`strict-origin-when-cross-origin`、禁用 camera / microphone / geolocation 权限

一般情况下不需要手动修改；如果后续图片或视频更新很频繁，可以缩短 `/assets/images/*` 或 `/assets/videos/*` 的缓存时间。

## 回滚方式

如果新版本上线后发现问题：

1. 打开 Cloudflare Dashboard
2. 进入 `Workers & Pages`
3. 找到 `oliver-panda-case-site`
4. 进入 `Deployments`
5. 选择一个稳定版本
6. 点击 `Rollback`

回滚不需要重新构建本地代码。

## 自定义域名接入

当前先用 `pages.dev` 即可。如果以后要绑定自己的域名，流程是：

1. 购买域名
2. 将域名 DNS 托管到 Cloudflare，或给子域名配置 CNAME
3. 在 Cloudflare Pages 项目里添加 `Custom domain`
4. 等待 DNS 生效和 HTTPS 证书签发

注意：

- 使用海外托管加自定义域名，不等同于已经备案
- 如果后续要使用大陆境内云服务或大陆 CDN，需要另走 ICP 备案

## 常见问题

### 1. `wrangler` 提示需要 `CLOUDFLARE_API_TOKEN`

说明当前终端没有登录态。先设置：

```powershell
$env:CLOUDFLARE_API_TOKEN="你的 Cloudflare API Token"
```

再执行：

```bash
npm run deploy:cf:npx
```

### 2. `wrangler` 提示无法解析 Cloudflare API hostname

如果看到类似：

```text
Unable to resolve Cloudflare's API hostname
```

先尝试：

```powershell
$env:NODE_OPTIONS="--dns-result-order=ipv4first"
npm run deploy:cf:npx
```

如果仍失败，再检查本机代理、VPN、防火墙和 DNS 设置。

### 3. `wrangler` 命令找不到

使用带 `npx` 的脚本：

```bash
npm run deploy:cf:npx
```

### 4. 页面改了但线上没变化

依次检查：

1. 是否保存了文件
2. 是否重新运行了部署命令
3. Cloudflare Dashboard 里是否出现了新的 Deployment
4. 浏览器是否缓存，尝试强制刷新

### 5. 项目页没有生成

检查：

1. `src/content/projects/*.md` frontmatter 字段是否完整
2. `npm run build` 是否报错
3. `src/content.config.ts` 的内容模型是否校验通过

## 建议的发布纪律

每次发布前至少确认：

```bash
npm run build
```

发布后检查：

- 首页能打开
- `/case-studies/` 能打开
- `/resume/` 能打开
- 至少打开一个 `/projects/.../` 项目页
- 图片点击放大正常
- 移动端导航能横向滚动
