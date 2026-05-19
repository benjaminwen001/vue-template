# Agents 知識庫

這裡是 AI 員工（Claude、Cursor、Codex 等）的單一資料來源。規範本體、流程 SOP、計畫、歷史日誌都收在這裡。

## 結構

```text
agents/
├── conventions/             # 規範本體（每個議題一份）
│   ├── architecture.md            # 模組化結構（Modular Structure）
│   ├── dev-workflow.md            # ⭐ Agentic Engineering 三 track 開發流程
│   ├── jsdoc-format.md            # JSDoc 撰寫格式
│   ├── commit-message-format.md   # Conventional Commits + emoji
│   └── ui-design.md               # 視覺語言、token、a11y、反模式
├── templates/               # 給人 / AI 填空的範本
│   ├── task.md                    # Track A 新功能 brief
│   ├── change-request.md          # Track B 修改需求 brief
│   ├── bug-report.md              # Track C 除錯 brief
│   └── dev-log.md                 # 每日開發日誌
├── planning/                # 動態文件（會隨開發推進更新）
│   ├── ROADMAP.md                 # Phase / Week 規劃
│   └── tasks.md                   # 當前任務列表
└── dev-logs/                # 每日開發日誌（YYYY-MM-DD.md）
```

## 員工清單

實際員工檔案在 `.claude/`：

| 員工 | 類型 | 位置 | 用途 |
| --- | --- | --- | --- |
| `needs-analysis` | Skill | `.claude/skills/needs-analysis/SKILL.md` | dev-workflow Step 2（三 track 共用入口） |
| `dev-cycle` | Skill | `.claude/skills/dev-cycle/SKILL.md` | dev-workflow Step 3（開發紀律） |
| `code-reviewer` | Sub-agent | `.claude/agents/code-reviewer.md` | dev-workflow Step 4（fresh-context review） |
| `spec-tester` | Sub-agent | `.claude/agents/spec-tester.md` | dev-workflow Step 5（驗收 / 整合測試） |

> Skill vs Sub-agent 怎麼選？要跟使用者對話、繼承主 context 就用 Skill；要 fresh context 抗 confirmation bias 就用 Sub-agent。

## 起手式

1. 讀 [`AGENTS.md`](../AGENTS.md)（已自動 import 本檔 + dev-workflow）
2. Leader 收到需求後，先做 **Step 0** — 判斷任務屬於新功能 / 修改 / 除錯（見 [`conventions/dev-workflow.md`](conventions/dev-workflow.md)）
3. 走對應 track 子流程，由四個員工接力到 ship
4. 收尾寫 [`dev-logs/<今日>.md`](dev-logs/)（範本見 [`templates/dev-log.md`](templates/dev-log.md)）

## 核心鐵則（速查）

完整內容在各 conventions/ 檔案。違反 = 改回去重做。依專案需求增刪：

1. **typecheck / lint 零錯誤**：verify 全綠才可 commit
2. **JSDoc 強制**：每個 export 都要寫（見 [`jsdoc-format.md`](conventions/jsdoc-format.md)）
3. **模組邊界**：跨模組一律走 barrel file（見 [`architecture.md`](conventions/architecture.md)）
4. **UI 一律用 token**：不 hardcode 顏色、不用 emoji 當圖示（見 [`ui-design.md`](conventions/ui-design.md)）
5. **Commit 含 emoji**：`{type}({scope}): {emoji} {subject}`（見 [`commit-message-format.md`](conventions/commit-message-format.md)）
6. **同一輪補單元測試**：寫實作 → 同 turn 補 test
7. **每天寫 dev-log**：commit / push 前更新 [`dev-logs/`](dev-logs/)
