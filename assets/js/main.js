/* Edit this file to personalize your homepage. No build step is required. */

const SITE_CONFIG = {
  name: "Moping Ding",
  githubUsername: "TansyZenix",
  email: "dingmoping@gmail.com",
  googleScholarUrl: "",
  orcidUrl: "",
  // Optional project links. Leave an empty string to hide the link.
  projectLinks: {
    geotrust4d: "",
    spatialAgent: "",
    trievo: "",
    freqpcb: ""
  }
};

const translations = {
  zh: {
    navAbout: "关于我", navResearch: "研究方向", navProjects: "项目",
    navPublications: "论文", navJourney: "经历", navContact: "联系",
    heroEyebrow: "你好，欢迎来到我的小小研究空间",
    heroHello: "你好，我是",
    heroSubtitle: "计算机视觉研究者 · 多模态智能探索者",
    heroDescription: "我喜欢让视觉、几何与智能体发生有趣的连接。这里记录我的研究、项目、实验，以及一些正在生长的想法。",
    heroProjectsBtn: "看看我的项目", heroContactBtn: "联系我",
    heroFootnote: "Research, code & a little curiosity.",
    catCardLabel: "今天也要好好探索呀", catName: "研究小猫", catRole: "Curious mind, tiny paws.",
    floatingNoteOne: "保持好奇", floatingNoteTwo: "灵感生长中", scrollHint: "向下探索",
    aboutKicker: "A LITTLE INTRODUCTION", aboutTitle: "关于我 ✿",
    aboutAside: "把好奇心变成问题，再把问题变成可以验证的研究。",
    aboutCardTitle: "你好呀，很高兴认识你！",
    aboutText: "我是丁莫平（Moping Ding），计算机科学背景，主要关注计算机视觉、多模态学习与智能体。近期的研究兴趣集中在 3D/4D 场景理解、空间智能、视觉分割与高效模型适配。",
    aboutTextTwo: "我喜欢从清晰的问题出发，设计简洁、可复现的实验，并把研究想法落实为可运行的代码。这个页面会持续更新我的研究进展与开源项目。",
    nowTitle: "最近在探索", nowOne: "4D 重建与动态场景几何理解",
    nowTwo: "VLM 与空间智能 Agent", nowThree: "视觉分割与参数高效适配",
    nowFour: "可复现的研究工程与评测", nowFooter: "慢慢做，持续变好。",
    researchKicker: "WHAT I AM INTERESTED IN", researchTitle: "研究方向 ✿",
    researchAside: "从像素到几何，再到能够理解和行动的智能系统。",
    researchCv: "视觉分割、目标检测、跟踪与鲁棒视觉表征。",
    research3d: "动态场景重建、相机位姿、深度估计与时空几何。",
    researchVlm: "多视角空间感知、视觉语言理解与几何约束推理。",
    researchAgent: "工具调用、任务分解、多模态感知与可靠执行。",
    projectsKicker: "THINGS I HAVE BEEN BUILDING", projectsTitle: "精选项目 ✿",
    projectsAside: "一些正在推进的研究与工程实践。",
    projectFootnote: "项目链接可在 assets/js/main.js 中配置；未公开的研究请先保持为简介，不要放出私有代码或未公开数据。",
    publicationsTitle: "论文与发表 ✿", publicationsAside: "只列出可公开核验的论文信息。",
    publicationEmptyTitle: "论文列表正在整理中",
    publicationEmptyText: "待补充论文标题、作者顺序、会议 / 期刊、年份与公开链接。确认信息后，可在 main.js 的 PUBLICATIONS 数组中添加。",
    journeyTitle: "教育与经历 ✿", journeyAside: "每一步都在为下一次探索积累能量。",
    eduSoochow: "苏州大学 · 计算机科学与技术（硕士阶段）",
    eduSoochowDesc: "研究兴趣：计算机视觉、多模态理解与空间智能。",
    eduSwpu: "西南石油大学 · 计算机科学与技术（本科）",
    eduSwpuDesc: "GPA 4.15 / 5.0 · 专业前 5%",
    highlightsKicker: "A FEW HIGHLIGHTS", awardsLabel: "项国家级 / 省级奖项",
    patentsLabel: "项发明专利", firstAuthorLabel: "篇第一作者会议论文",
    achievementNote: "持续学习，也持续把想法做出来。",
    skillsTitle: "常用工具与技术 ✿", skillsAside: "在研究问题中不断扩展工具箱。",
    contactKicker: "SAY HELLO", contactTitle: "一起聊聊有趣的想法吧！",
    contactText: "欢迎交流计算机视觉、多模态 AI、Agent、3D / 4D 视觉，也欢迎讨论合作与实习机会。",
    footerMade: "用好奇心和一点点猫猫能量制作 ♡", backToTop: "回到顶部 ↑",
    projectLink: "查看项目", projectResearch: "研究项目", projectPrototype: "原型探索",
    projectApplied: "应用视觉", statusOngoing: "研究进行中",
    projectGeoDesc: "围绕动态场景的 4D 表征与重建展开，关注相机位姿、深度、稠密 / 稀疏跟踪等任务的一体化评估。",
    projectAgentDesc: "探索多视角图像中的空间感知流程，将目标定位、分割、深度与几何恢复连接到 VLM 推理。",
    projectTrievoDesc: "面向多领域视觉分割，研究基于 SAM2 的参数高效适配、专家路由与跨域泛化。",
    projectPcbDesc: "面向 PCB 表面缺陷检测，探索 few-shot 学习、干扰抑制与频域特征建模。"
  },
  en: {
    navAbout: "About", navResearch: "Research", navProjects: "Projects",
    navPublications: "Publications", navJourney: "Journey", navContact: "Contact",
    heroEyebrow: "Welcome to my little research corner",
    heroHello: "Hi, I'm",
    heroSubtitle: "Computer Vision Researcher · Multimodal AI Explorer",
    heroDescription: "I enjoy connecting vision, geometry, and intelligent agents. This is where I collect my research, projects, experiments, and ideas in progress.",
    heroProjectsBtn: "Explore projects", heroContactBtn: "Get in touch",
    heroFootnote: "Research, code & a little curiosity.",
    catCardLabel: "Let's explore something today", catName: "Research Kitty", catRole: "Curious mind, tiny paws.",
    floatingNoteOne: "stay curious", floatingNoteTwo: "ideas in progress", scrollHint: "SCROLL TO EXPLORE",
    aboutKicker: "A LITTLE INTRODUCTION", aboutTitle: "About Me ✿",
    aboutAside: "Turn curiosity into questions, then questions into research we can test.",
    aboutCardTitle: "Hello there, nice to meet you!",
    aboutText: "I'm Moping Ding, with a background in computer science. My interests span computer vision, multimodal learning, and intelligent agents, with a recent focus on 3D/4D scene understanding, spatial intelligence, visual segmentation, and efficient model adaptation.",
    aboutTextTwo: "I enjoy starting from a well-defined problem, designing simple and reproducible experiments, and turning research ideas into working code. This page will grow along with my research and open-source projects.",
    nowTitle: "Currently exploring", nowOne: "4D reconstruction & dynamic scene geometry",
    nowTwo: "VLMs & spatial intelligence agents", nowThree: "Visual segmentation & parameter-efficient adaptation",
    nowFour: "Reproducible research engineering and evaluation", nowFooter: "Small steps, steady progress.",
    researchKicker: "WHAT I AM INTERESTED IN", researchTitle: "Research Interests ✿",
    researchAside: "From pixels to geometry, and onward to systems that can understand and act.",
    researchCv: "Visual segmentation, object detection, tracking, and robust visual representations.",
    research3d: "Dynamic scene reconstruction, camera pose, depth estimation, and spatiotemporal geometry.",
    researchVlm: "Multi-view spatial perception, vision-language understanding, and geometry-aware reasoning.",
    researchAgent: "Tool use, task decomposition, multimodal perception, and reliable execution.",
    projectsKicker: "THINGS I HAVE BEEN BUILDING", projectsTitle: "Selected Projects ✿",
    projectsAside: "Research explorations and engineering projects in progress.",
    projectFootnote: "Configure project links in assets/js/main.js. Keep unpublished research at a high level; do not expose private code or unreleased data.",
    publicationsTitle: "Publications ✿", publicationsAside: "Only publicly verifiable bibliographic information will be listed here.",
    publicationEmptyTitle: "Publication list is being prepared",
    publicationEmptyText: "Add the title, author order, venue, year, and public URL once confirmed. You can add records to the PUBLICATIONS array in main.js.",
    journeyTitle: "Education & Journey ✿", journeyAside: "Every step adds a little energy for the next exploration.",
    eduSoochow: "Soochow University · Computer Science (M.S. track)",
    eduSoochowDesc: "Research interests: computer vision, multimodal understanding, and spatial intelligence.",
    eduSwpu: "Southwest Petroleum University · B.Eng. in Computer Science",
    eduSwpuDesc: "GPA: 4.15 / 5.0 · Top 5% in the program",
    highlightsKicker: "A FEW HIGHLIGHTS", awardsLabel: "national / provincial awards",
    patentsLabel: "invention patents", firstAuthorLabel: "first-author conference paper",
    achievementNote: "Keep learning, and keep building.",
    skillsTitle: "Tools & Technologies ✿", skillsAside: "A toolbox that keeps growing with each research question.",
    contactKicker: "SAY HELLO", contactTitle: "Let's talk about interesting ideas!",
    contactText: "Feel free to reach out about computer vision, multimodal AI, agents, 3D/4D vision, research collaboration, or internship opportunities.",
    footerMade: "Made with curiosity and a little cat energy ♡", backToTop: "Back to top ↑",
    projectLink: "View project", projectResearch: "Research project", projectPrototype: "Prototype",
    projectApplied: "Applied vision", statusOngoing: "Ongoing",
    projectGeoDesc: "Exploring 4D representations and reconstruction for dynamic scenes, with unified evaluation across camera pose, depth, and dense / sparse tracking.",
    projectAgentDesc: "Exploring a multi-view spatial perception pipeline that connects object localization, segmentation, depth, and geometric recovery to VLM reasoning.",
    projectTrievoDesc: "Multi-domain visual segmentation with SAM2, parameter-efficient adaptation, expert routing, and cross-domain generalization.",
    projectPcbDesc: "PCB surface-defect detection with few-shot learning, interference suppression, and frequency-domain feature modeling."
  }
};

/* Add confirmed publications here. Do not publish unaccepted or confidential work without permission. */
const PUBLICATIONS = [
  // {
  //   title: "Your paper title",
  //   authors: "Moping Ding, ...",
  //   venue: "Conference / Journal, Year",
  //   url: "https://doi.org/..."
  // }
];

const PROJECTS = [
  {
    id: "geotrust4d", title: "GeoTrust4D", status: "projectResearch",
    desc: "projectGeoDesc",
    subtitle: "4D Reconstruction · Dynamic Scene Understanding",
    tags: ["4D Reconstruction", "Camera Pose", "Depth", "Tracking"]
  },
  {
    id: "spatialAgent", title: "Spatial Intelligence Agent", status: "projectPrototype",
    desc: "projectAgentDesc",
    subtitle: "Multi-view Geometry · VLM · Spatial Reasoning",
    tags: ["Multi-view", "SAM3", "Depth", "VLM"]
  },
  {
    id: "trievo", title: "TriEvo-MoE-LoRA", status: "projectResearch",
    desc: "projectTrievoDesc",
    subtitle: "SAM2 · Multi-domain Segmentation · MoE",
    tags: ["SAM2", "LoRA", "MoE", "Segmentation"]
  },
  {
    id: "freqpcb", title: "FreqPCB-YOLO", status: "projectApplied",
    desc: "projectPcbDesc",
    subtitle: "PCB Defect Detection · Few-shot · Frequency Domain",
    tags: ["YOLO", "Few-shot", "Frequency", "Detection"]
  }
];

let currentLanguage = "zh";

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.body.dataset.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  renderProjects();
  renderPublications();
  const toggle = document.getElementById("language-toggle");
  toggle.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换为中文");
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  grid.innerHTML = PROJECTS.map((project) => {
    const status = translations[currentLanguage][project.status];
    const desc = translations[currentLanguage][project.desc];
    const url = SITE_CONFIG.projectLinks[project.id];
    const link = url
      ? `<a class="project-link" href="${escapeAttribute(url)}" target="_blank" rel="noreferrer">${translations[currentLanguage].projectLink} ↗</a>`
      : "";
    return `
      <article class="project-card reveal is-visible">
        <div class="project-card-top">
          <span class="project-symbol">${project.id === "geotrust4d" ? "◈" : project.id === "spatialAgent" ? "✧" : project.id === "trievo" ? "◉" : "⌁"}</span>
          <span class="project-status">${status}</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.subtitle}</p>
        <p class="project-description">${desc}</p>
        <div class="project-tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
        ${link}
      </article>`;
  }).join("");
}

function renderPublications() {
  const panel = document.querySelector(".publication-panel");
  if (!PUBLICATIONS.length) return;
  panel.innerHTML = PUBLICATIONS.map((paper) => `
    <article class="publication-entry">
      <h3>${escapeHtml(paper.title)}</h3>
      <p>${escapeHtml(paper.authors || "")}</p>
      <p><strong>${escapeHtml(paper.venue || "")}</strong></p>
      ${paper.url ? `<a class="project-link" href="${escapeAttribute(paper.url)}" target="_blank" rel="noreferrer">View paper ↗</a>` : ""}
    </article>
  `).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

function configureContactLinks() {
  const emailLink = document.getElementById("email-link");
  const githubLink = document.getElementById("github-link");
  const scholarLink = document.getElementById("scholar-link");

  if (SITE_CONFIG.email && !SITE_CONFIG.email.includes("YOUR_EMAIL")) {
    emailLink.href = `mailto:${SITE_CONFIG.email}`;
  } else {
    emailLink.hidden = true;
  }
  if (SITE_CONFIG.githubUsername && !SITE_CONFIG.githubUsername.includes("YOUR_")) {
    githubLink.href = `https://github.com/${encodeURIComponent(SITE_CONFIG.githubUsername)}`;
  } else {
    githubLink.hidden = true;
  }
  if (SITE_CONFIG.googleScholarUrl) {
    scholarLink.href = SITE_CONFIG.googleScholarUrl;
  } else {
    scholarLink.hidden = true;
  }
}

function setupNavigation() {
  const menuButton = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  menuButton.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

function setupScrollEffects() {
  const progress = document.getElementById("scroll-progress");
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${percent}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
  } else {
    document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("language-toggle").addEventListener("click", () => {
    applyLanguage(currentLanguage === "zh" ? "en" : "zh");
  });
  applyLanguage("zh");
  configureContactLinks();
  setupNavigation();
  setupScrollEffects();
});
