# type_safty-project - Agent Instructions

跨 AI Coding 工具共用的專案規範。CLAUDE.md 透過 `@AGENTS.md` 把這份接進去；Cursor / Codex / Copilot / Gemini CLI 等工具直接讀這份。

## 開工前必讀

@agents/README.md
@agents/conventions/dev-workflow.md

## Project Overview

一兩句話描述：此專案為個人的公司客戶管理系統ERP

## Tech Stack

依你實際使用的填，例如：

- 語言 / 執行環境：TypeScript, Node.js 20
- 主要 framework：Vue.js
- 狀態管理：Pinia
- 樣式 / UI：Ionic
- 測試：Vitest
- Lint / Type：lint
- Package Manager：pnpm
- 部署：Docker

> 這份範本對 stack 中立。範例都會註明假設、你的 stack 不一樣就照樣替換即可。

## Build & Test

依你的 stack 填，例如：

- 安裝：`<install 指令>`
- 開發：`<dev 指令>`
- 型別檢查：`<typecheck 指令>`
- Lint：`<lint 指令>`
- 測試：`<test 指令>`
- 全套驗證（commit 前要過、需全綠）：`<verify 指令>`
- 打包：`<build 指令>`

## Architecture

採 Modular Structure（業務模組化）— 每個業務模組自帶內部結構，對外只透過 barrel file 公開介面。詳見 [`agents/conventions/architecture.md`](agents/conventions/architecture.md)。

## Development Workflow

採 **Agentic Engineering** 流程，三 track 對應三類開發任務。Leader（主 agent）每次任務開頭先做 **Step 0 — 判斷任務類型**：

| 類型     | 觸發訊號                                    | Track | 產出 brief                           |
| -------- | ------------------------------------------- | ----- | ------------------------------------ |
| 新功能   | 「想做 X」「加上 X」「需求是 X」            | A     | `agents/templates/task.md`           |
| 修改需求 | 「把 X 改成 Y」「X 加排序」（既有功能調整） | B     | `agents/templates/change-request.md` |
| 除錯     | 「X 壞了」「點 X 沒反應」「報錯：」         | C     | `agents/templates/bug-report.md`     |

四個員工跨三 track：

- `needs-analysis`（Skill）— Step 2 需求 / 變更分析 / bug triage
- `dev-cycle`（Skill）— Step 3 開發週期紀律
- `code-reviewer`（Sub-agent）— Step 4 fresh-context review
- `spec-tester`（Sub-agent）— Step 5 acceptance → 整合測試

完整流程、Step 0 判斷尺、員工配置、回滾決策表見 [`agents/conventions/dev-workflow.md`](agents/conventions/dev-workflow.md)。

## Code Style

依專案實際慣例填。`agents/conventions/` 內附了幾份示範性慣例，看你的專案需要哪幾條就留哪幾條，不需要就直接刪掉檔案。

基本通則（範本預設啟用）：

- 命名一致（依專案約定）
- 每個 `export` 補一行 JSDoc 描述語意 — 詳見 [`agents/conventions/jsdoc-format.md`](agents/conventions/jsdoc-format.md)

`agents/conventions/` 內可保留 / 移除的慣例：

- `architecture.md` — Modular Structure 模組邊界規則
- `commit-message-format.md` — Conventional Commits + emoji
- `ui-design.md` — UI token / a11y 規範

## Testing Rules

- 改 code 跟補測試在同一輪做完（拖了就會變成「為了 pass 而 pass」）
- verify 全綠才能 commit

詳細覆蓋率要求 / 測試框架選擇依專案實況補。

## Git Workflow

- 一個邏輯改動一個 commit
- commit / push 前在 `agents/dev-logs/<YYYY-MM-DD>.md` 新增 / 更新當日日誌

commit message 格式建議走 Conventional Commits（範例 + emoji 對照表見 [`agents/conventions/commit-message-format.md`](agents/conventions/commit-message-format.md)）。專案如果用別的格式就改這條。

## Security

基本通則：

- secret / API key / token / 密碼不寫進 code、不 commit
- `.env` 不 commit；`.env.example` 只放空白範本

其他依專案需求補（auth / authz、敏感資料處理、權限規則、金流 endpoint 信任邊界等）。

## 明確排除的事

列出這個專案明確不做的事跟原因，例如：

- 不引入 `<某類功能>`，原因：`<原因>`
- 不使用 `<某個技術>`，原因：`<原因>`
