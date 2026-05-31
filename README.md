# Oliver Panda Case Site

一个基于 Astro 搭建的个人多页面案例站，用来展示我主导或深度参与交付的真实项目与合作案例。

这个站点不是传统意义上的简历站，也不是技术文档站。它更偏向面向潜在合作方的案例网站，重点帮助对方快速判断：

- 我做过什么类型的项目
- 这些项目是在什么业务背景下启动的
- 它们为什么值得做
- 项目最终给客户带来了什么价值
- ROI 可以从哪些角度判断
- 这些交付经验是否能迁移到对方自己的业务里

## 站点定位

核心受众是潜在商业合作方、业务负责人、项目决策者。

因此，这个站点的内容组织不是“我会什么技术”，而是“我解决过什么业务问题”。每个项目页都应该尽量回答下面几件事：

1. 项目背景 / 契机
2. 业务问题
3. 解决方案
4. 客户价值
5. ROI 抓手
6. 落地经验总结

项目页不应该写成内部架构文档，也不应该堆过多技术术语，更不能编造业务指标或夸大结果。

## 当前内容结构

站点使用 Astro content collections 管理项目内容，核心目录如下：

```text
src/
  content/
    projects/           # 项目内容源，每个项目一个 Markdown
  layouts/
    BaseLayout.astro    # 站点共享布局
  pages/
    index.astro         # 首页
    projects/[slug].astro
  styles/
    global.css          # 全局样式
public/
  assets/
    images/             # 项目配图
    videos/             # 项目视频
src/content.config.ts   # 内容模型定义
```

## 内容模型

所有项目内容都放在 `src/content/projects/*.md`，并通过 `src/content.config.ts` 做结构校验。

当前项目条目需要提供这些字段：

- `title`
- `summary`
- `type`
- `order`
- `heroImage`
- `heroVideo`（可选）
- `background`
- `roleFocus`
- `suitableFor`
- `valueKeywords`
- `cardReason`
- `challenge`
- `solution`
- `clientValue`
- `resultAnchors`
- `contribution`
- `clientFocus`
- `lessons`
- `directValues`
- `roiSignals`

其中，`background`、`challenge`、`solution`、`clientValue`、`contribution`、`clientFocus`、`lessons`、`directValues`、`roiSignals` 是项目页最关键的信息骨架。新增项目时，优先保证这些内容完整、真实、可读。

## 页面设计原则

这个站点的视觉和信息表达遵循几个固定方向：

- 整体气质偏轻、温暖、中性、克制
- 更像可信的商业案例网站，而不是炫技作品集
- 优先保证可扫描、可阅读、移动端可读
- 项目页重点突出业务背景、价值和交付判断
- 让潜在合作方不用看很多技术细节，也能快速判断项目是否与自己相关

首页负责回答“我适合参与什么项目”；项目详情页负责回答“这个案例为什么值得看，以及它对类似业务有什么参考价值”。

## 已有页面逻辑

### 首页

首页主要包含：

- 站点定位与合作方式说明
- 我适合参与的项目类型
- 精选项目列表
- 面向合作方的判断视角
- 联系方式与合作入口

项目列表由内容集合自动读取并按 `order` 排序生成。

### 项目详情页

项目详情页由 `src/pages/projects/[slug].astro` 渲染，重点展示：

- 项目背景
- 业务问题
- 解决方案
- 客户价值
- 结果锚点
- 客户判断视角
- 客户价值表
- ROI 抓手
- 我在项目中的重点
- 落地经验总结

项目 Markdown 正文会作为“补充说明”渲染，用于承接额外背景或补充材料。

## 如何新增一个项目案例

1. 在 `src/content/projects/` 下新增一个 `.md` 文件
2. 按内容模型补全 frontmatter
3. 把项目主图和相关素材放到 `public/assets/images/` 或 `public/assets/videos/`
4. 确保项目描述优先面向合作方，而不是只面向技术评审
5. 运行构建，确认静态页面成功生成

建议新增项目时优先检查：

- 是否说清楚了项目为什么启动
- 是否说清楚了业务问题和客户价值
- 是否写出了可被理解的 ROI 抓手
- 是否避免写成纯技术实现说明
- 是否没有虚构结果和指标

## 本地开发

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

构建静态站点：

```bash
npm run build
```

本地预览构建结果：

```bash
npm run preview
```

## 在线地址

当前线上站点：

```text
https://oliver-panda-case-site.pages.dev
```

如果想看最新一次部署的预览地址，Cloudflare Pages 会在部署日志里返回类似：

```text
https://<deployment-id>.oliver-panda-case-site.pages.dev
```

## Cloudflare Pages 部署

本项目推荐先用 Cloudflare Pages 的默认 `pages.dev` 域名快速上线，不需要自购服务器，也不需要先绑定域名。

常用发布方式：

```bash
npm run deploy:cf:npx
```

如果当前环境没有 `CLOUDFLARE_API_TOKEN`，可以直接使用 Cloudflare Dashboard 手动上传 `dist/`，仓库根目录也提供了可直接上传的：

```text
dist-upload.zip
```

完整发布、更新、回滚和管理说明见：

```text
docs/cloudflare-pages-deployment.md
```

部署相关文件：

- [Cloudflare Pages 运维手册](docs/cloudflare-pages-deployment.md)
- `public/_headers`：Cloudflare Pages 响应头与缓存配置
- `dist-upload.zip`：手动上传用构建包

首次部署前需要准备 `CLOUDFLARE_API_TOKEN`，详见部署手册。

## 更新流程

1. 修改内容文件或页面模板
2. 执行 `npm run build`
3. 执行 `npm run deploy:cf:npx`

如果只做内容更新，优先改：

```text
src/content/projects/*.md
```

如果改版式或共用结构，优先看：

```text
src/pages/
src/components/
src/layouts/
src/styles/global.css
```

## 维护约束

这个项目更适合“内容驱动维护”，而不是把案例信息硬编码进页面组件。

因此后续维护时建议遵循：

- 优先修改 `src/content/projects/*.md`
- 共享布局与共享样式集中维护
- 页面模板只负责稳定呈现，不承担重复内容编写
- 新案例的文案口径要与现有站点保持一致

如果后续要继续扩展，可以优先考虑：

- 增加更多可商用项目案例
- 补充更完整的项目媒体素材
- 提升首页对不同客户类型的引导效率
- 继续优化项目页的信息密度和移动端阅读节奏

## 运维约定

- 发布前先跑 `npm run build`
- 发布失败先看 Cloudflare Pages 部署日志
- 页面缓存问题优先刷新浏览器和检查 `public/_headers`
- 需要回滚时直接在 Cloudflare Dashboard 里用 `Rollback`

## 验证要求

每次修改完成前，至少确认：

1. `npm run build` 能通过
2. 所有项目页都被正常生成
3. 新增内容字段能在模板中正确渲染
4. 页面整体仍然像面向潜在合作方的案例站，而不是技术资料页
