# 開發流程（Agentic Engineering SOP）

三種開發任務的標準流程。靈感來源：[Vibe Coding 升級教學：2026 Agentic Engineering 六階段實戰 SOP](https://israynotarray.com/ai/20260517/3851629074/) 的「員工分工」框架。

角色設定：**使用者 = 監督者 / 產品負責人**；**Leader = 主 agent（Claude）**；員工 = Skill 或 Sub-agent。

---

## Step 0 — Leader 判斷任務類型（每次必做）

收到使用者訊息後，先判斷任務屬於哪一類，才能決定走哪條 track：

| 類型 | 觸發訊號 | 走 |
| --- | --- | --- |
| 新功能 | 「想做 X」「加上 X」「我們來做 X」「需求是 X」「新增⋯」 | Track A |
| 修改需求 | 「把 X 改成 Y」「X 加 Y」「X 換成 Y」「X 太⋯，改成⋯」 | Track B |
| 除錯 | 「X 壞了」「X 不動」「點 X 沒反應」「報錯：」「應該 X 結果變 Y」 | Track C |
| 不確定 | — | AskUserQuestion 釐清類型再分流 |

判斷錯會白做一輪。使用者描述同時含「修改 + 新增」就拆兩個 task 分別走 Track B 跟 A。

---

## 流程總覽

```text
                  Step 0：類型判斷
                        │
        ┌───────────────┼───────────────┐
        │               │               │
   Track A         Track B         Track C
   （新功能）       （修改需求）      （除錯）
        │               │               │
   1 提需求         1 描述變更        1 回報 bug
   2 需求分析       2 變更分析        2 Bug triage
   3 開發           3 開發+regression 3 修 root cause
   4 Code Review    4 Review+compat   4 Review+root cause
   5 驗收測試       5 既+新 acceptance 5 regression test
   6 回報           6 回報            6 回報
   7 驗收+push      7 驗收+push       7 驗收+push
        │               │               │
        └───────────────┴───────────────┘
                        │
              共用：員工 / 規範 / 回滾
```

---

## Track A — 新功能

### Step 1 — 使用者提需求

使用者自然語言描述要做什麼。不用事先寫 task brief。

### Step 2 — Leader 呼叫 **Skill: needs-analysis**

員工：Skill（主 context、可對話）

工作項目：

1. 比對 `architecture.md` 看影響哪些 domain / 資料節點
2. 列出模糊處 / 邊界 / 衝突
3. 識別 UI 影響範圍（新元件 / 改視覺結構 / 改 token）— 任一答 yes 就在 brief Scope 標 `⚠ 含 UI 工作`
4. 模糊處主動 `AskUserQuestion` 釐清
5. 套 [`templates/task.md`](../templates/task.md) 範本寫到 `planning/tasks.md`
6. Q&A 記到當日 [`dev-log`](../templates/dev-log.md) 「詢問與裁決」

完成判定：task brief 五欄位（Context / Goal / Scope / Acceptance / Non-goals）填齊。

### Step 3 — Leader 呼叫 **Skill: dev-cycle**

員工：Skill（繼承 spec 上下文）

工作項目：

1. 依 task.md Scope 列檔案清單
2. Scope 標 `⚠ 含 UI 工作` 就先對照 [`ui-design.md`](ui-design.md) 動手
3. 逐檔修改 — 每檔同一輪補單元測試（重要 helper 高覆蓋、hook happy + 1 error）
4. 一個邏輯改動一個 commit（依 [`commit-message-format.md`](commit-message-format.md)）
5. 非顯而易見決策 → `AskUserQuestion` → Q&A 記 dev-log

每檔完成前自查：

- [ ] 重要邏輯抽成可測 helper？
- [ ] 單元測試同一輪寫完？
- [ ] verify 沒掛？
- [ ] commit message 符合格式？
- [ ] UI 工作 → 樣式對 token？a11y 14 點自查？

### Step 4 — Leader 呼叫 **Sub-agent: code-reviewer**

員工：Sub-agent（fresh context 抗 confirmation bias）

派工 prompt 骨架見 [`.claude/agents/code-reviewer.md`](../../.claude/agents/code-reviewer.md)。六大檢查點：Schema / 模組邊界 / Security / UI 規範 / JSDoc·測試 / 改 A 壞 B 訊號。

回路：

| 結論 | 動作 |
| --- | --- |
| ✅ 全過 | 進 Step 5 |
| ⚠ 執行細節錯 | 回 Step 3 修（`git restore` / `/rewind`） |
| ⚠ 架構 / 方向錯 | 回 Step 2 砍 plan 重寫 |
| ⚠ Spec 有漏 | 回 Step 2 補 spec |

### Step 5 — Leader 呼叫 **Sub-agent: spec-tester**

員工：Sub-agent（獨立 context）

> Step 3 已經補完單元測試。Step 5 寫的是驗收 / 整合測試 — 兩者層級不同不衝突。

工作項目：

1. 把每條 Acceptance 翻成整合測試
2. 測「使用者能不能做到 X」，不是「函式回傳什麼」
3. verify + build 全綠
4. Acceptance 翻不出測試就回報「spec 太抽象」

### Step 6 — Leader 回報使用者 + 更新文件

員工：Leader 自己（不派員工）

1. 整理交付清單（完成項目 / 影響檔案 / commit hash）
2. 更新 `planning/tasks.md` — 標題前加 `✅ <commit hash>`
3. 寫 / 更新當日 dev-log（6 個區塊都填）
4. 回報清單貼給使用者

### Step 7 — 使用者驗收 + commit/push

1. 使用者實際操作驗收
2. 點頭 → Leader 執行 `git push`
3. 打回票 → 回 Step 2/3/4 看是哪一層出錯

---

## Track B — 修改需求

既有功能要改、要擴充、要換規則。最高風險：改 A 壞 B + backward compatibility。

### Step 1 — 使用者描述變更

使用者說「把 X 改成 Y」、「X 加排序」、「X 太慢、要快一點」。

### Step 2 — Leader 呼叫 **Skill: needs-analysis（變更分析模式）**

員工：同 Track A 的 needs-analysis，走「變更分析」子流程：

1. 先讀既有實作 — 用 Grep / Glob / Read 把所有相關檔案、既有 task brief、既有測試找出來
2. 列出影響範圍：哪些檔案 / 模組 / 資料節點會被動到
3. **Backward compat 評估**（Track B 重點）：
   - 既有使用者的哪些行為會被改？
   - 哪些是擴充（無破壞）？哪些是破壞性變更？
   - 既有 acceptance 哪些仍要過、哪些被取代、哪些被刪？
4. 識別 UI 影響範圍（同 Track A Step 2.3）
5. 模糊處 `AskUserQuestion` 釐清
6. 套 [`templates/change-request.md`](../templates/change-request.md) 範本寫到 `planning/tasks.md`
7. Q&A 記 dev-log

完成判定：change-request brief 含「既有行為 / 變更內容 / 影響範圍 / Backward compat / 新 Acceptance / Non-goals」六欄位。

### Step 3 — Leader 呼叫 **Skill: dev-cycle（含 regression 模式）**

同 Track A，但特別強調 regression：

- 改檔案前先看現有測試
- 改完跑全部測試（不只新寫的），看既有測試是否還綠
- 既有 spec 如果反映舊行為，要同步更新

### Step 4 — Leader 呼叫 **Sub-agent: code-reviewer（含 backward compat 重點）**

派工 prompt 額外加：

```text
本次屬於 Track B 修改需求，重點額外加 backward compat 檢查：
1. 既有 acceptance 還能過嗎？
2. 既有測試還都綠嗎？掛掉的是該掛還是 regression？
3. 相關場景有沒有漏改？（同一個邏輯在別處也用 → 都要改）
4. 舊行為的使用者文件 / 範例 / dev-log 紀錄是否需要更新？
```

### Step 5 — Leader 呼叫 **Sub-agent: spec-tester（既有 + 新 acceptance）**

1. 跑既有 acceptance（regression）— 還沒被取代的 acceptance 一定要全綠
2. 新增 acceptance 對應的整合測試
3. 被取代的舊測試刪除或更新

### Step 6 / 7 — 同 Track A

---

## Track C — 除錯修正

既有功能壞了。最大盲區：表面修而非 root cause；核心紀律：regression test 防複發。

### Step 1 — 使用者回報 bug

理想：症狀 + 重現步驟 + 期望行為三件套。
常見：「X 壞了」這種模糊描述，Leader 要主動釐清。

### Step 2 — Leader 呼叫 **Skill: needs-analysis（bug triage 模式）**

員工：同一個 needs-analysis skill，走「bug triage」子流程。

1. 重現確認 — 跟使用者確認重現步驟；模糊就 `AskUserQuestion`
2. 無法重現 → 標 `🚫 cannot reproduce` 並回問使用者（不要硬猜）
3. 找 root cause — 用 Glob / Grep / Read 定位真正肇因，不是表面症狀
   - 表面症狀：「按鈕點了沒反應」
   - root cause：「event handler 在 unmount 後仍 reference 已釋放的 ref」
4. 影響範圍掃描（Track C 核心盲點）— 同一個 root cause 在別處也有嗎？
5. 套 [`templates/bug-report.md`](../templates/bug-report.md) 範本寫到 `planning/tasks.md`
6. Q&A 記 dev-log

完成判定：bug-report 含「症狀 / 重現步驟 / 期望行為 / Root cause / 影響範圍 / 修法策略 / Regression case」七欄位。

### Step 3 — Leader 呼叫 **Skill: dev-cycle（修 root cause）**

鐵則：

- 修 root cause，不是症狀 — 在錯的層修只是讓 bug 換個地方爆
- 同一輪寫 regression test（測「不再發生 bug」的 case）
- 影響範圍清單上的其他位置一併修

### Step 4 — Leader 呼叫 **Sub-agent: code-reviewer（root cause 重點）**

派工 prompt 額外加：

```text
本次屬於 Track C 除錯。重點額外檢查：
1. root cause 真的解決了？還是只修了症狀？
2. regression test 覆蓋的 case 真的能觸發原本的 bug？
3. 影響範圍清單上的其他位置都修了嗎？
4. 修法有沒有引入新的副作用（改 A 壞 B）？
```

### Step 5 — Leader 呼叫 **Sub-agent: spec-tester（regression test）**

1. 跑既有測試（regression）— 全綠才算沒退步
2. dev-cycle 在 Step 3 補的是單元級 regression → spec-tester 補整合級 regression（用使用者實際操作觸發那個 bug 場景）
3. bug-report 的「期望行為」當 acceptance 寫測試

### Step 6 / 7 — 同 Track A

---

## 共用：員工配置清單

| # | 員工 | 類型 | 位置 | 三 track 角色 |
| --- | --- | --- | --- | --- |
| 1 | `needs-analysis` | Skill | `.claude/skills/needs-analysis/SKILL.md` | A：需求分析 / B：變更分析 / C：bug triage |
| 2 | `dev-cycle` | Skill | `.claude/skills/dev-cycle/SKILL.md` | 三 track 都用，B 加 regression、C 修 root cause |
| 3 | `code-reviewer` | Sub-agent | `.claude/agents/code-reviewer.md` | A：常規 / B：+backward compat / C：+root cause |
| 4 | `spec-tester` | Sub-agent | `.claude/agents/spec-tester.md` | A：驗收 / B：既+新 acceptance / C：regression |

同一批員工、不同派工重點。Leader 在派工 prompt 註明走哪條 track 即可。

---

## 共用：跟既有規範對齊

| 規範 | 落實位置 |
| --- | --- |
| 鐵則 typecheck / lint 零錯誤 | Step 3 / 5 的 verify |
| 鐵則 JSDoc 強制 | Step 4 review |
| 鐵則 模組邊界 | Step 4 review |
| 鐵則 UI 一律用 token | Step 3 / 4 |
| 同一輪補測試 | Step 3（單元）；Step 5（驗收 / regression） |
| Commit 切點 | Step 3 |
| dev-log 更新 | Step 2 即時記 Q&A；Step 6 完整整理 |

---

## 共用：失誤救援回滾決策表

| 情境 | 動作 |
| --- | --- |
| AI 剛改的東西 review 完不對 | `/rewind` 或 `Esc + Esc` 回上個 checkpoint |
| 單檔實作細節錯、方向 OK | `git restore <檔案>` 重做 |
| 多檔壞掉、方向 OK | `git restore` 多檔重做 |
| AI 套錯架構 / 誤解需求 | 回 Step 2 砍 plan 重寫 |
| 補的測試蓋不到實作意圖 | 砍 test → 回 Step 2 看 spec → 回 Step 5 重補 |
| AI 一次改太多看不出哪邊好 | `git restore .` 全部回滾（小 commit 的價值） |
| verify 大規模爆掉 | 高機率方向錯，停手檢查 task / change-request / bug-report |
| Track C：bug 修完 1 週內又復發 | regression test 沒蓋到 root cause，回 Step 2 重新 triage |
| Track B：變更後線上有人回報「以前可以」 | backward compat 沒抓全，回 Step 2 補影響範圍 |
