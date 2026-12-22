# Moping Ding — Cute Academic Homepage

一个奶油粉彩配色、带小猫吉祥物的中英双语个人学术主页。使用原生 HTML / CSS / JavaScript，可直接部署到 GitHub Pages，无需 Node.js、npm 或构建步骤。

## 目录结构

```text
moping-academic-homepage/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── img/
        ├── cat-mascot.svg
        └── favicon.svg
```

## 1. 部署到 GitHub Pages

1. 在 GitHub 创建一个 **Public** 仓库，仓库名必须是 `你的用户名.github.io`。
2. 将本项目压缩包解压，把 `index.html`、`README.md` 和 `assets/` 上传到仓库根目录（不要再套一层文件夹）。
3. 打开 `assets/js/main.js`，修改最上方的 `SITE_CONFIG`。
4. 进入仓库 **Settings → Pages**。
5. 在 **Build and deployment** 中选择 **Deploy from a branch**。
6. Branch 选择 `main`，目录选择 `/ (root)`，点击 Save。
7. 等待 GitHub Pages 部署完成，访问 `https://你的用户名.github.io`。

## 2. 必须修改的个人信息

打开 `assets/js/main.js`，找到：

```js
const SITE_CONFIG = {
  name: "Moping Ding",
  githubUsername: "YOUR_GITHUB_USERNAME",
  email: "YOUR_EMAIL@example.com",
  googleScholarUrl: "",
  orcidUrl: "",
  projectLinks: {
    geotrust4d: "",
    spatialAgent: "",
    trievo: "",
    freqpcb: ""
  }
};
```

建议填写：
- `githubUsername`：你的 GitHub 用户名。
- `email`：用于公开联系的邮箱；不想公开就保留占位符（Email 链接会自动隐藏）。
- `googleScholarUrl`：Google Scholar 个人主页链接；留空则隐藏。
- `projectLinks`：填入项目仓库或项目主页 URL；留空则不显示项目链接。

注意：不要在公开页面放个人隐私、API Key、服务器密码或尚未公开的研究材料。

## 3. 更新教育经历与个人简介

当前页面根据已知背景预填了以下内容：
- 西南石油大学，计算机科学与技术本科，2022–2026，GPA 4.15 / 5.0，专业前 5%。
- 苏州大学，计算机科学与技术硕士阶段。
- 研究兴趣：计算机视觉、VLM / 多模态 AI、AI Agent、3D / 4D Vision。
- 项目方向：GeoTrust4D、Spatial Intelligence Agent、TriEvo-MoE-LoRA、FreqPCB-YOLO。
- 荣誉概览：24 项国家级 / 省级奖项、2 项发明专利、1 篇第一作者会议论文。

请在正式公开前核对学校、学位状态、时间、奖项统计和项目公开状态；可直接在 `index.html` 修改对应文本。

## 4. 添加论文

在 `assets/js/main.js` 中找到 `PUBLICATIONS` 数组，按以下格式添加已公开的论文：

```js
const PUBLICATIONS = [
  {
    title: "Paper title",
    authors: "Moping Ding, Coauthor A, ...",
    venue: "Conference / Journal, Year",
    url: "https://doi.org/..."
  }
];
```

请只填写已确认、允许公开的论文信息。未录用稿件请按实际状态标注，不要写成已发表。

## 5. 修改中英文内容

`assets/js/main.js` 中的 `translations.zh` 和 `translations.en` 分别管理中文、英文文案。页面右上角按钮可切换语言。

项目卡片在同一个文件中的 `PROJECTS` 数组里配置。研究方向、技能和时间线目前直接写在 `index.html` 中，可搜索对应文本进行修改。

## 6. 自定义风格

主要颜色在 `assets/css/style.css` 顶部的 `:root` 变量中：
- `--bg`：页面背景
- `--pink`：粉色
- `--blue`：浅蓝
- `--lilac`：淡紫
- `--green`：浅绿
- `--ink`：正文颜色

猫咪插画位于 `assets/img/cat-mascot.svg`，可以直接替换为自己的 SVG 图片，但请保留相同文件名，或同步修改 HTML 中的图片路径。

## 7. 本地预览

直接双击 `index.html` 通常即可预览。也可以在项目根目录运行：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 说明

- 页面为静态网站，不需要后端。
- 字体从 Google Fonts 加载；无法访问时会自动使用系统字体。
- 页面不接入第三方统计，也不收集访客数据。
- `prefers-reduced-motion` 用户偏好会自动减少动画。
