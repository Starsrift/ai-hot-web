<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/hero-dark.png">
    <img src="docs/assets/hero-light.png" alt="AI-Hot-Web：计算机本硕视角，洞察 AI 前沿与技术变现。汇聚多源情报精选、金融投研线索与 30 篇 AI 系统工程图谱" width="100%">
  </picture>
</p>

<div align="center">

**面向计算机科学与技术（本硕）视角的 AI 前沿情报引擎 × 金融投资与技术变现洞察 × 系统工程知识图谱**

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-176b75?style=flat-square" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/Node.js-24-176b75?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 24">
  <img src="https://img.shields.io/badge/TypeScript-ESM-176b75?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/PostgreSQL-17-176b75?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL 17">
  <img src="https://img.shields.io/badge/Docker-Compose-176b75?style=flat-square&logo=docker&logoColor=white" alt="Docker Compose">
  <img src="https://img.shields.io/badge/Protocol-MCP%20%7C%20RSS%20%7C%20REST-202a30?style=flat-square" alt="MCP / RSS / REST">
</p>

<p>
  <a href="#项目定位与核心视角">核心视角</a> ·
  <a href="#三大主线聚焦">三大主线</a> ·
  <a href="#ai-与工程系统教程图谱">AI 技术学习图谱</a> ·
  <a href="#系统架构与工作流">工作流</a> ·
  <a href="#快速部署">快速部署</a> ·
  <a href="#二次定制">二次定制</a>
</p>

</div>

---

## 项目定位与核心视角

作为**计算机科学与技术（本硕）背景**的工程实践项目，本仓库试图用系统工程的方法解决 AI 时代最真实的三重痛点：

1. **信息信噪比极低**：arXiv 每日海量新论文、开源社区高频发版、行业融资与算力新闻混杂着大量情绪噪音与二次搬运，单纯靠人工刷信息流既低效又容易陷入“收藏即学会”的焦虑。
2. **技术深度与商业判断割裂**：具备计算机科班的数学、系统与算法基础，能够看懂模型架构、推理引擎与 GPU 硬件瓶颈，却常常缺少一个持续追踪的窗口，把**底层技术演进**与**金融投资定价、产品商业化与技术变现**连接起来。
3. **前沿动态与系统知识脱节**：热点新闻碎片化、半衰期短；而真正构成长期竞争力的，是把每天看到的新模型、新框架映射回完整的 CS & AI 知识体系（数理基础 → 机器学习 → AI 软件/Infra → AI 硬件）。

因此，**AI-Hot-Web** 不只是一个资讯聚合站，而是一套**「自动化 AI 情报流水线 + 常青系统工程知识图谱 + Agent/MCP 知识接口」**三位一体的个人/团队技术基础设施：

- **前端动态流**：自动采集多源一手情报，经 LLM 预筛、独立双评、结构化摘要、事件聚簇与时间衰减热度排序，沉淀为每日精选、热点榜以及日报 / 周报 / 月报。
- **常青知识库**：内置 `@aihot/engineering` 模块（`/engineering`），沉淀覆盖数学、机器学习、AI 软件/Infra 与 AI 硬件的 **30 篇深度系统教程**，与实时教程动态和站内全文检索打通。
- **Agent 原生协议**：所有前沿动态与工程教程同时通过 **Web SSR、RSS、REST API、Agent Markdown、MCP Server 与 `llms.txt`** 输出，既给人读，也直接喂给本地 IDE Agent / 研究工作流。

---

## 三大主线聚焦

### 1. AI 技术前沿（Frontier）

以计算机与系统研究的硬核标尺过滤喧嚣，重点追踪真正推动能力边界与工程范式变化的一手信号：

- **基础模型与算法演进**：前沿模型发布、开源权重与技术报告、长上下文/多模态/推理增强（Reasoning & RL）、评测基准与安全对齐。
- **AI Infra 与底层算力**：分布式训练（3D 并行、FSDP/ZeRO）、推理加速（FlashAttention、PagedAttention、投机采样、低比特量化）、CUDA / Triton 算子与高速互联（NVLink / NCCL）。
- **开源生态与研发工具**：高价值开源仓库、Coding Agent、MCP / 工具调用协议与可复现工程实践。

### 2. 金融投资与产业研究（Capital & Investment）

跳出纯“技术自嗨”，从**计算机底层规律 × 商业基本面**双维度观察 AI 产业资本与市场机会：

- **产业链与算力资本周期**：追踪云厂商 CapEx、芯片与 HBM 供给格局、单位 Token 推理成本下降曲线对上游算力与下游应用毛利的影响。
- **一级 / 二级市场关键事件**：公司融资并购、巨头战略合作、商业化 ARR 披露、关键人事变动、反垄断与行业监管政策——通过**事件聚簇时间线**连续跟踪前因后果，减少碎片化消息误判。
- **技术护城河验证**：将公开财报/融资叙事与真实技术指标（开源社区活跃度、API 定价、开发者采用度、工程落地瓶颈）交叉印证，辅助建立基于技术基本面的投研框架。

> *注：本站聚合与整理的行业、公司及市场信息仅用于技术与产业研究参考，不构成任何金融或投资建议。*

### 3. 技术变现与工程杠杆（Monetization & Leverage）

关注计算机本硕及工程师如何把技术壁垒转化为可持续的产品力与现金流：

- **AI 产品形态与商业闭环**：拆解高留存 AI 应用、垂直行业 Copilot / Agent 工作流、开源商业化（Open-Core / Cloud Hosting）与开发者工具的定价与增长路径。
- **低成本工程化落地**：实践可复用的低成本部署架构（如离峰时段自动调度 Worker 降本、预算熔断与调用回执统计、多模型路由与按步骤拆分模型成本）。
- **个人 / 团队数字资产复用**：同一套引擎即可快速定制为面向金融、量化、开发者工具或细分垂直赛道的专属情报站与知识服务，并通过 API / MCP 对外赋能自己的自动化工作流。

---

## AI 与工程：系统教程图谱

区别于纯新闻站点，本仓库在 [`modules/engineering/`](modules/engineering/) 中集成了独立的 **AI 与工程系统教程模块（`@aihot/engineering`）**，从 CS 本硕视角构建自底向上的 AI 全栈知识地图，共计 **5 大板块、30 篇深度章节**：

| 编号 | 知识板块 | 章节数 | 核心内容覆盖 |
| :---: | :--- | :---: | :--- |
| **01** | **数学基础** | 8 章 | 线性代数与张量、微积分与矩阵求导、概率统计与随机过程、最优化理论、信息论、数值分析与计算机算术、离散图论与随机算法、信号处理与傅里叶分析 |
| **02** | **机器学习** | 5 章 | 监督学习与树模型工程、无监督与对比学习、统计学习理论与泛化机制、深度学习与现代基础架构、强化学习与序列决策 |
| **03** | **AI 软件方向** | 12 章 | 模型全流程知识、AI Infra（系统底座/训练系统/推理引擎）、AI 数据工程（采集/清洗/合成/治理）、多模态工程、AI Agent 与上下文工程 |
| **04** | **AI 硬件方向** | 4 章 | GPU 微架构与硬件原理、CUDA / Triton 开发与性能剖析、GPU 互联（NVLink / NCCL）与多元硬件生态 |
| **05** | **硬件方向（预留）** | 1 章 | 数字电路 / 计算机组成 / FPGA、嵌入式总线与自定义芯片演进槽位 |

### “常青知识 + 实时动态”双轮学习闭环

- **站内图谱页（`/engineering`）**：支持按 5 大方向筛选与实时关键词检索（如 `SVD`、`RoPE`、`FSDP`、`FlashAttention`、`NCCL`、`RAG`、`Agent`），并可直达全景目录（`/atlas`）、圆弧导览（`/engineering/showcase`）、路线与算力估算（`/studio`）以及实时教程信息流（`/all?category=tip`）。
- **无缝汇入站内检索**：通过 [`modules/engineering/scripts/import-articles.ts`](modules/engineering/scripts/import-articles.ts) 可将全部 30 篇常青章节幂等导入站内 `tip`（教程）分类，无需调用大模型即可与每日新抓取的工程博客和论文统一搜索。
- **Agent / MCP 随调随学**：暴露 `GET /api/v1/engineering`、Agent Markdown（`/api/v1/agent/engineering`）以及 MCP 只读工具 `myhot_search_engineering`（不受 7 天新闻窗口限制），方便在写代码、读论文或复盘系统瓶颈时随时调用检索。

---

## 系统架构与工作流

### 情报采集与精选流水线

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/how-dark.png">
  <img src="docs/assets/how-light.png" alt="六步处理流水线：采集、预筛、独立双评、写作、事件聚簇、热点与成刊" width="100%">
</picture>

1. **多源采集与判重**：支持 RSS、网页列表、JSON API、X 账号、外部推送（如公众号或自定义脚本）六类信源；信源按权威度分为三级（官方一手 / 准官方 / 媒体与个人），抓取频率随产出动态调节。
2. **宽进预筛 + 独立双评**：用同一份评分标准独立打两次分，结合分级门槛与精选语义去重过滤标题党与重复稿件；全部提示词与阈值开源位于 [`industry/prompts/`](industry/prompts/) 与 [`industry/selection.ts`](industry/selection.ts)，支持用自标注数据集在 SelectBench 评测校准（见 [精选与校准](docs/selection.md)）。
3. **结构化写作与事实约束**：生成中文标题、结论先行的摘要、推荐理由、分类标签与实体抽取，并约束模型不得将原文未提及的公司或事实写进标题。
4. **事件聚簇与热度衰减**：

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cluster-dark.png">
  <img src="docs/assets/cluster-light.png" alt="多来源报道聚簇为单一事件并按独立来源数计算时间衰减热度" width="100%">
</picture>

- 同一事件在不同官网、媒体和社交平台的多篇报道，通过向量相似度（或文本重合度）召回候选 + LLM 关系判定（并支持独立模型复核 `GROUP_REVIEW_MODEL`）合并为同一事件及其进展时间线。
- 热度按**事件**而非单篇文章计算：48 小时窗口内每个独立来源仅计一次，24 小时半衰期衰减，避免单一渠道刷屏失真。
5. **定时成刊与对外分发**：按规则自动编排每日日报（默认 `08:00`）、周报（每周一 `10:00`）、月报（每月 1 日 `10:30`）；同时提供前端网页、RSS、REST API、Agent Markdown、`llms.txt` 与 MCP 统一读取出口。

### 核心能力一览

| 维度 | 能力说明 |
| :--- | :--- |
| **前端与性能** | React Router 服务端渲染（SSR）+ Fastify API + PostgreSQL 17 + Tailwind CSS，页面访问不触发任何 LLM 调用，模型调用全部收敛在异步 Worker 任务中 |
| **AI 学习模块** | 内置 `@aihot/engineering` 模块（30 篇 CS & AI 工程系统教程），支持前端检索、站内全文导入、REST API、Agent Markdown 与 MCP 工具 |
| **成本与运维治理** | 全链路付费调用回执（`receipts`）与预算熔断、分步骤独立配置模型（[`site/models.ts`](site/models.ts)）、外部推送/采集均带安全阀开关 |
| **Agent 生态集成** | 内置 `/agent` 接入指引、`/openapi-v1.json` 接口规范、`/api/mcp` 只读 MCP Server、`/llms.txt` 与多维度 RSS 订阅 |

---

## 快速部署

### 环境要求

- [Docker](https://docs.docker.com/get-started/get-docker/) 与 Docker Compose
- [Node.js 24](https://nodejs.org/en/download)（运行初始化脚本及本地开发校验用；Node 24 原生直接运行 TypeScript）
- 一个 OpenAI 兼容协议的模型 API Key（如 DeepSeek、通义千问、智谱或其他中转服务）

### 一键启动

```bash
git clone https://github.com/Starsrift/ai-hot-web.git
cd ai-hot-web
node scripts/init-env.ts --llm-key <你的模型 API Key>
docker compose up -d --build
```

启动后访问 `http://localhost:3000`：

- 首页精选：`http://localhost:3000/`
- AI 与工程系统教程图谱：`http://localhost:3000/engineering`
- Agent / MCP / RSS 接入页：`http://localhost:3000/agent`
- OpenAPI 规范：`http://localhost:3000/openapi-v1.json`

如需将 30 篇「AI 与工程」系统教程导入站内「教程」分类与全文检索，可在容器内执行（幂等，不消耗模型额度）：

```bash
docker compose exec api node modules/engineering/scripts/import-articles.ts
```

> `init-env.ts` 默认生成 DeepSeek 配置；若切换其他模型服务商，请参考 [`.env.example`](.env.example) 调整 `LLM_BASE_URL`、`LLM_MODEL`、`LLM_EXTRA_JSON` 等变量。域名 HTTPS、反代配置、中国大陆镜像加速、离峰低成本调度及非 Docker 本地开发详见 [部署文档](docs/deploy.md)。

---

## 二次定制

站点个性化配置、行业知识与扩展模块均与核心框架解耦，通常只需修改以下目录即可演进你自己的垂直站点（详见 [定制指南](docs/customize.md)）：

| 目录 / 文件 | 职责说明 |
| :--- | :--- |
| [`site/`](site/) | 站点身份与文案（`site.ts`）、分步模型配置（`models.ts`）、模块注册（`modules/`）、品牌资源（`brand/`）与条款页（`pages/`） |
| [`industry/`](industry/) | 分类与标签词表（`taxonomy.ts`）、主题页（`topics.json`）、初始信源（`sources.json`）、精选评分门槛（`selection.ts`）与全套提示词（`prompts/`） |
| [`modules/engineering/`](modules/engineering/) | 「AI 与工程」系统教程图谱模块（数据目录、前端页面、REST/Agent/MCP 接口与导入脚本） |

### 延伸文档

- [定制指南](docs/customize.md)：按步骤配置站点名称、分类、信源、提示词与品牌
- [信源配置](docs/sources.md)：六类信源接入、分级策略、全文开关与外部推送接口
- [精选与校准](docs/selection.md)：评分维度、门槛设计与基于标注样本的 SelectBench 评测
- [事件归组与评测](docs/grouping.md) / [综述评测](docs/story-digest-evaluation.md)：聚簇关系判定与综述质量对比
- [系统架构](docs/architecture.md)：进程模型、模块插件机制、在线数据库迁移规范与测试体系
- [部署与运维](docs/deploy.md)：Docker、HTTPS、备份恢复与成本控制

**技术栈**：Node.js 24 · TypeScript · Fastify · React Router (SSR) · PostgreSQL 17 · pg-boss · Tailwind CSS · Docker Compose。

---

## 致谢与许可

- 本项目底层聚合、精选、事件聚簇与成刊引擎基于开源框架 [AIHOT](https://github.com/KKKKhazix/AIHOT)（MIT License）构建，并在此基础上结合计算机本硕学习与产业研究场景集成了 `@aihot/engineering` 系统教程模块与定制化配置。
- 代码遵循 [MIT 许可证](LICENSE)；第三方字体许可信息见 [NOTICE](NOTICE)。上游项目的名称与品牌 Logo 不在 MIT 许可授权范围内，请勿在衍生部署中冒用。
