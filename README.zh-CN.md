<div align="center">

<img src="apps/web/public/logo-256.png" width="120" alt="Vibe Tavern" />

# Vibe Tavern 简体中文版

**本地优先的 AI 角色扮演客户端 —— 社区简体中文汉化分支**

[English](./README.md) · [Русский](./README.ru.md) · **简体中文**

</div>

---

## 这是什么

本仓库是 [Noineri/vibe_tavern](https://github.com/Noineri/vibe_tavern) 的**简体中文汉化分支**，在完整保留上游代码与提交历史的基础上，增加了完整的简体中文界面。

- 上游项目：<https://github.com/Noineri/vibe_tavern>（作者 Noineri）
- 本仓库只在上游代码之上**追加汉化提交**，从不向原项目推送任何提交。
- 功能、数据格式、API 与上游保持一致，可随时用上游的新提交同步（见下文）。

安装、部署、功能说明、截图等内容请看 [README.md](./README.md)（英文）或 [README.ru.md](./README.ru.md)（俄文）；本文只说明汉化相关的事。

## 快速开始

要求与本项目上游一致：安装 [Bun](https://bun.sh)（`packageManager` 锁定 bun 1.4.4）。

```bat
:: Windows：双击运行
Start Vibe Tavern.bat
```

```bash
# 通用：安装依赖并启动开发服务器
bun install
bun run dev
```

启动后在浏览器打开终端提示的地址即可。

## 切换到中文

**方式一（推荐）**：左下角打开 **设置 → 界面 → 语言**，选择 **简体中文**。选择会被记住。

**方式二**：浏览器语言为 `zh`、`zh-CN`、`zh-Hans` 等中文区域时，首次访问会自动使用简体中文（可在设置里改回）。

语言项由 `apps/web/src/i18n/registry.ts` 统一定义，界面里的语言下拉框、`localStorage` 校验、浏览器语言探测都由它派生，无需改其他代码。

## 汉化范围

| 内容 | 状态 | 说明 |
| --- | --- | --- |
| 界面文案（`apps/web/src/i18n/locales/zh.json`） | ✅ 100% | 4372 条键全部译为简体中文，含按钮、菜单、提示、错误信息、`aria-label`、占位符 |
| 内置脚本模板注释（`apps/web/src/components/build/editors/script-templates/*.js`） | ✅ | 用户在脚本编辑器里直接看到的中文注释；模板里的**示例数据与注入给模型的文本**保持英文（属于提示词内容，见下一行） |
| 系统提示词（`services/api/assets/**/*.md`，93 个文件） | ⏸ 保留英文 | 这些是直接送给大模型的工程指令（含 JSON/XML 输出格式约束）。译为中文可能降低输出格式的稳定性，且上游每次改动都要重新对齐，因此保留英文。文本本身已在设置 → 提示词管理器中可查看和覆盖 |
| 启动脚本 / 安装器的终端输出（`scripts/start.ts`、`*.bat`） | ⏸ 保留英文 | 面向终端用户的技术信息，保持与上游一致便于排查问题 |
| README 文档 | ⏸ 保留英/俄文 | 本文件提供中文说明 |

如果希望系统提示词也汉化，欢迎在此分支上继续（见「补充或修正翻译」）。

## 术语对照

与 [SillyTavern](https://github.com/SillyTavern/SillyTavern) 官方中文翻译保持一致，避免同一概念出现两种译法：

| English | 中文 | English | 中文 |
| --- | --- | --- | --- |
| Character / Character card | 角色 / 角色卡 | World Info / Lorebook | 世界书 |
| Persona | 用户设定 | Preset | 预设 |
| Prompt / System prompt | 提示词 / 系统提示词 | Swipes | 备选回复 |
| Greeting / First message | 开场白 | Alternate greetings | 其他开场白 |
| Token | Token | Author's Note | 作者注释 |
| Quick Reply | 快速回复 | Impersonate | AI 帮答 |
| Regenerate | 重新生成 | Continue | 续写 |
| Branch | 分支 | Group | 群聊 |
| Mini-app / Experience | 小程序 | Agent / Assistant | 智能体 / 助手 |
| Skill / Skill Library | 技能 / 技能库 | Co-author | 共创 |
| Sidechat | 侧聊 | Director | 导演 |
| Scene Tracker | 场景追踪器 | Objective Tracker | 目标追踪器 |

完整术语表见 [`apps/web/src/i18n/locales/zh.json`](apps/web/src/i18n/locales/zh.json) 与上游 `docs/`。

## 翻译约定

- **占位符原样保留**：`{name}`、`{count}`、`{n}` 等单花括号插值不改名、不丢失，可调整其在中文句子中的位置。
- **SillyTavern 宏原样保留**：`{{char}}`、`{{user}}` 等在界面上是**字面量**（用于向用户演示宏语法），绝不翻译，也不能改成单花括号。
- **代码 / 标识符 / 品牌名不译**：`context.dice.roll`、`JSON`、`API`、`OKLCH`、模型名与服务商名、`Ctrl+Enter` 等保持原样。
- **复数**：中文只有一种复数形式，`_one` / `_other` / `_many` 等键使用同一份译文（键本身仍全部保留，以满足键集校验）。
- **标点**：全角标点，破折号用 `——`，省略号用 `……`；英文原文无句末句号时中文也不加。

## 与上游同步

```bash
# 只需做一次：把上游加为远端（本仓库的 origin 指向你自己的仓库）
git remote add upstream https://github.com/Noineri/vibe_tavern.git

# 同步上游更新
git fetch upstream
git merge upstream/dev
```

合并后如果上游新增了界面文案，`zh.json` 会因为缺少新键而被检查报错，按提示补译即可：

```bash
bun run i18n:check   # 提取并比对 en / ru / zh 的键集合与完成度
```

## 补充或修正翻译

1. 只改 `apps/web/src/i18n/locales/zh.json`（扁平 key → 中文），不要改 `en.json`。
2. `key` 一律不改；值必须是字符串，占位符与宏按上面的约定保留。
3. 校验：

```bash
bun run i18n:check     # 键集合 / 完成度检查
bun run --cwd apps/web i18next-cli status
bun test apps/web/src/i18n
```

4. 提交前建议跑一次 `bun run typecheck`。

欢迎通过 Issue / Pull Request 提交翻译改进。

## 许可与署名

本分支继承上游与 SillyTavern 的许可：

- 本项目以 **AGPL-3.0** 发布，见 [LICENSE](./LICENSE)。
- 上游代码中包含改编自 [SillyTavern](https://github.com/SillyTavern/SillyTavern) 的部分（AGPL-3.0），见 [NOTICE](./NOTICE)。
- 中文术语参考 SillyTavern 官方简体中文翻译（`public/locales/zh-cn.json`）。

原始项目版权归 Noineri 及 Vibe Tavern 贡献者所有；汉化部分版权归本仓库贡献者所有，同样以 AGPL-3.0 授权。
