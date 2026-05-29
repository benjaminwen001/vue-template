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

## ✅ 製作 Notification 組件與 Web Push API 整合

**Context** — 系統需要一個能在 `App.vue` 透過 `useEventBus` 接收通知陣列並渲染的 Notification 元件，支援不同顏色層級 (primary, secondary, warning, danger, info)、欄位 (title, body, message, image)，並可透過參數決定是否觸發 Web Push API (Native Notification) 進行推播。

**Goal**
- 建立 `BaseNotification.vue`，實作各種通知樣式與動畫。
- 在 `App.vue` 引入並使用該組件，透過 `useEventBus` 綁定 `notification` 事件以獲取陣列。
- 在 `src/utils/browser.util.ts` 新增原生 Notification API (Web Push) 推播邏輯。

**Scope**
- `src/components/UI/BaseNotification.vue`（新增）
- `src/App.vue`（修改，引入組件）
- `src/utils/browser.util.ts`（修改，新增 Web Push 工具）
- `tests/unit/BaseNotification.spec.ts`（新增單元測試）
- `⚠ 含 UI 工作`

**Acceptance**
- [x] `BaseNotification` 能接收陣列並正確渲染多筆通知。
- [x] 支援不同顏色主題 (primary, secondary, warning, danger, info)。
- [x] 支援 title, body, message, image 欄位顯示。
- [x] 當參數指定 Web Push，能觸發瀏覽器原生 Notification (若使用者已授權)。
- [x] `App.vue` 透過 `useEventBus` 更新組件狀態。
- [x] 單元測試與 Typecheck 全綠。

**Non-goals**
- 不實作後端 Push 伺服器，僅實作客戶端 Native Notification API 與 UI 展示。

## 🚧 實作 RBAC 權限系統 (Store, Directive, Router Guard)

**Context** — 專案需要一個可擴展且易於維護的權限系統 (RBAC)，以動態控制路由存取、按鈕顯示與內容渲染。

**Goal**
- 強化 `userstore`，支援 Role 與 Permission 的精細判斷 (包含 `hasRole`, `hasAnyPermission`, `hasAllPermissions`)。
- 實作 Vue Directive (`v-permission`, `v-role`)，方便在組件中直接控制按鈕或區塊的顯示。
- 實作 Vue Router 的 Global Navigation Guard，根據路由的 `meta.permissions` 或 `meta.roles` 進行存取控制。

**Scope**
- `src/stores/userstore.ts`（修改）
- `src/directives/permission.ts`（新增）
- `src/main.ts`（修改，註冊 directive）
- `src/router/index.ts`（修改，新增路由守衛）
- `tests/unit/userstore.spec.ts`（新增單元測試）

**Acceptance**
- [ ] Store 提供檢查 Role 與 Permission 的方法 (AND / OR 邏輯)。
- [ ] 能夠透過 `<button v-permission="['edit']">` 移除無權限的 DOM 元素。
- [ ] 進入設定了 `meta.roles` 或 `meta.permissions` 的路由時，無權限會被阻擋（例如導向 403 或登入頁）。
- [ ] `userstore` 單元測試覆蓋率。
- [ ] verify / typecheck 全綠。

**Non-goals**
- 不實作後端 API 權限管理介面。
- 不實作動態路由 (Dynamic Routes) 的後端下發機制，本次僅依賴 meta 攔截。

## 🚧 製作 EventBus 接收與寄送資料的 Composable

**Context** — 系統需要一個在 Vue 組件之間跨層級或平級傳遞資料、發送事件的輕量級機制，不依賴龐大的狀態管理器。

**Goal**
- 建立一個全域 EventBus composable (`useEventBus`)，支援動態註冊接收事件與寄送資料
- 提供 `on`, `off`, `emit`, `clear` 等標準事件訂閱發布 API
- 使用 TypeScript 確保事件與資料的型別安全

**Scope**
- `src/composables/useEventBus.ts`（新增）
- `tests/unit/useEventBus.spec.ts`（新增單元測試）

**Acceptance**
- [ ] 能夠透過 `emit` 寄送特定事件與資料
- [ ] 能夠透過 `on` 註冊事件接收器，並支援 `off` 註銷以避免 memory leak
- [ ] 單一事件支援多個訂閱者 (Listeners)
- [ ] `useEventBus` 單元測試覆蓋
- [ ] verify / typecheck 全綠

**Non-goals**
- 不整合 RxJS 等大型庫，保持輕量
- 不取代 Pinia 狀態管理，僅用於短期事件傳輸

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
