# Tasks

當前任務列表。每個任務一個區塊，依任務類型走不同範本：

- 新功能 → [`templates/task.md`](../templates/task.md)
- 修改需求 → [`templates/change-request.md`](../templates/change-request.md)
- 除錯 → [`templates/bug-report.md`](../templates/bug-report.md)

任務狀態用標題前綴標示：

- `🚧` — 進行中
- `✅` — 完成（附 commit hash）
- `🚫` — 暫緩 / cancel
- `🐛` — bug report（Track C）
- `🔧` — change request（Track B）
- 無前綴 — 新功能 task（Track A）pending

---

<!-- 任務按時間倒序放，最新的在最上面 -->

## ✅ 建立登入、首頁、忘記密碼頁面與主題系統

**Context** — 專案需要基礎的使用者介面，包含登入、忘記密碼與登入後的主頁（首頁），並需要建立 SCSS 主題切換機制作為樣式基礎。

**Goal**
- 實作登入頁 (Login)、忘記密碼頁 (ForgotPassword)
- 實作主頁 (Home)，並套用一個共用 Layout 結構 (MainLayout)
- 實作 SCSS 主題機制，使用 `map-get` 與 `map-has` 提供樣式切換能力
- 設定 Vue Router 處理這三個頁面的路由，並利用巢狀路由將 Home 頁面包在 MainLayout 內

**Scope**
- `src/router/index.ts`（新增，設定 Vue Router）
- `src/main.ts` 與 `src/App.vue`（整合 Router）
- `src/pages/Login.vue`、`src/pages/Home.vue`、`src/pages/ForgotPassword.vue`（新增頁面）
- `src/components/Layout/MainLayout.vue`（新增共用 Layout）
- `src/assets/styles/_themes.scss`、`src/assets/styles/_mixins.scss`（新增 SCSS 主題相關設定）

**Acceptance**
- [ ] 能正確訪問 `/login`、`/forgot-password` 頁面
- [ ] 訪問 `/` 或 `/home` 時能看到套用 MainLayout 的首頁
- [ ] SCSS 中能使用 mixin 及 `map-get`/`map-has` 切換主題樣式
- [ ] verify 全綠

**Non-goals**
- 本次不做登入狀態的驗證保護（Auth Guard）
- 本次不做 API 串接與表單送出邏輯

## ✅ 實作全域 WebSocket 狀態管理與 Callback 註冊服務

**Context** — 系統需要一個基於 WebSocket 的機制來接收與傳遞資料。為了避免將大量、頻繁變動的完整資料存放在集中狀態管理（如 Pinia）導致效能與維護問題，需改以「註冊回呼函式 (Callback)」的方式，由各 Vue 元件自行管理資料狀態。

**Goal**
- 提供一個全域共用的 WebSocket Base Service（可動態設定連線端點）。
- 提供一個機制，利用 `Map` 來儲存及管理接值的 Callback Function (`(data:any) => any`)。
- 元件可透過此服務註冊 Callback，當 WebSocket 收到對應訊息時，自動觸發對應的 Callback，將資料交由元件內部處理。

**Scope**
- `src/services/websocket.service.ts`（新增全域 WebSocket Base Service）
- `src/stores/websocket.store.ts`（新增 Pinia store，用於管理 Map 與 Callback 註冊邏輯）
- 影響範圍為全域，不與特定 domain 綁定。

**Acceptance**
- [ ] 狀態管理提供註冊與反註冊 Callback 功能，使用 Map 管理。
- [ ] 提供可動態設定 Endpoint 的 WebSocket 連線實作。
- [ ] 收到訊息能分發到對應 Callback。
- [ ] 核心分發機制與 Map 管理有單元測試。
- [ ] verify 全綠。

**Non-goals**
- 狀態管理中不儲存業務資料內容，只存 callback mapping。
- 本次不整合具體頁面，僅建立基礎機制。

<!-- 範例（複製範本骨架後刪掉這段）：

## <第一個任務名稱>

（複製對應範本骨架貼這裡）

-->
