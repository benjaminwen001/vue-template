# Dev Logs

每日開發日誌存放處，一天一檔，命名 `YYYY-MM-DD.md`。

## 撰寫範本

見 [`agents/templates/dev-log.md`](../templates/dev-log.md)。六個固定區塊：**完成 / 進行中 / 詢問與裁決 / 決策 / 卡點 / 下一步**

## 強制要求

寫在 [`AGENTS.md`](../../AGENTS.md) 跟 [`agents/conventions/dev-workflow.md`](../conventions/dev-workflow.md)：

> 每次結束開發前，要在這裡新增 / 更新今天的日誌。

## 為什麼

- **追蹤進度**：不用每次回頭翻 git log 才知道做到哪
- **設計沿革**：哪天決定什麼、為什麼，未來重看不會疑惑
- **AI 起手**：每次新進來的 AI 看最新一份就知道現在進度跟接下來該做什麼
- **交接**：團隊新成員快速上手

## 跟 commit / push 的關係

dev-log 應該跟 commit / push 對齊：

- 開始一個 task → dev-log 「進行中」加一條
- 完成一個子任務 → 「完成」加一條 + commit hash
- 跟使用者有 Q&A → 「詢問與裁決」即時記下
- 一天結束 → 補完「下一步」、commit / push
