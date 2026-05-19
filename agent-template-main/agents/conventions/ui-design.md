# UI 設計規範

鐵則 6 — UI 一律走 design token，不 hardcode 顏色、不用 emoji 當圖示。這份是通用精簡版，依專案的 design system 擴充。

## 核心原則

1. **Token 是單一資料來源** — 顏色 / 間距 / 字體 / 圓角全部走 token，不在元件層 hardcode
2. **三重編碼狀態** — 重要狀態用 **icon + 文字 + 顏色** 三件一起，不靠單一顏色傳達（色盲友善）
3. **a11y 不是 nice-to-have** — 對比度、focus-visible、aria-label、prefers-reduced-motion 都要顧
4. **元件決策樹** — 優先用既有 design system 元件，自己刻是最後手段

## Token 用法

```html
<!-- ✅ 用 token -->
<button class="bg-primary text-primary-foreground hover:bg-primary/90">

<!-- ❌ Hardcode 顏色 -->
<button class="bg-sky-900 text-white hover:bg-sky-800">
```

| 類別 | Token 範例 | 不要 hardcode |
| --- | --- | --- |
| 顏色 | `bg-primary`、`text-foreground`、`border-border` | `bg-sky-900`、`#0EA5E9` |
| 間距 | `mt-2`、`mt-4`、`mt-6`、`mt-8`（級距內） | `mt-5`、`mt-3` 沒邏輯的數字 |
| 圓角 | `rounded-md`、`rounded-lg`（級距內） | `rounded-[7px]` |
| 字體 | `text-sm`、`text-base`、`text-lg` | `text-[15px]` |

> 上面用的 class 名是 utility-first CSS 的常見寫法。你的 design system 如果是另一套（CSS-in-JS、CSS Modules 等），照樣替換概念不變 — 重點是「token 化、走級距」。

## Icon

- 用一套統一的 icon library（lucide / heroicons / phosphor / 你的 design system 內建都行），一個專案不要混用兩套以上
- **不用 emoji 當圖示** — emoji 在不同 OS / 瀏覽器渲染不一致、不能調色不能調大小
- icon-only 按鈕要有 `aria-label`
- 狀態類 icon 一定配文字：`<CheckIcon /> 已完成` 而不是只放 `<CheckIcon />`

## 元件決策樹

新元件的決策順序：

```text
1. design system 套件有現成元件 → 用它
                ↓ 沒有
2. headless 元件庫（Radix / Reka / Ark / Headless UI）有 primitive → 自組到 components/base/
                ↓ 沒有
3. 純 utility class 組合 → 放在最近使用點 or domains/<x>/components/
                ↓ 真的必要
4. 自訂 CSS（最後手段）
```

判斷尺：

- `components/base/` — 純展示、無業務邏輯（BaseButton、BaseInput）
- `domains/<x>/components/` — 業務專用（UserCard、OrderRow）
- 業務邏輯不可放 base 元件內（會把業務概念漏到通用層）

## A11y 必查 14 點

提交 / review 前自查：

1. [ ] 對比度 ≥ 4.5:1（一般文字）/ ≥ 3:1（大字 / icon）
2. [ ] `:focus-visible` 樣式看得到（不要 `outline-none` 沒補 ring）
3. [ ] Tab 順序跟視覺一致
4. [ ] 表單 `<label>` 用 `for` 對應 input id
5. [ ] 錯誤訊息加 `role="alert"`
6. [ ] Dialog 開啟時 focus trap、Esc 可關
7. [ ] Icon-only 按鈕有 `aria-label`
8. [ ] 表格用正確 `<thead>` / `<tbody>` / `<th scope="col">`
9. [ ] `prefers-reduced-motion` 有遵守（動效 ≤ 250ms、可關）
10. [ ] 狀態不靠單一顏色傳達（含 icon / 文字 / 圖案）
11. [ ] 連結文字有意義（避免 "click here"）
12. [ ] heading 階層正確（h1 → h2 → h3，不跳）
13. [ ] 圖片 `alt`（裝飾性圖用 `alt=""`）
14. [ ] 觸控目標 ≥ 44×44 px

## 反模式

| 反模式 | 改成 |
| --- | --- |
| `text-gray-400` 當主要說明 | `text-muted-foreground` 之類的語意 token |
| 用無限捲動 | Pagination（除非 UX 真的需要） |
| 動畫 > 300ms | ≤ 250ms |
| filled input 再加 border | 二擇一 |
| `!important` 蓋既有樣式 | 找根本原因改正確的層級 |
| 直接寫 hex 色碼到元件 | 走 token |
| 用色階差表達狀態（只用顏色） | + icon + 文字 |

## 動 UI 的紀律

### 新元件 / 改視覺結構

1. 先看 design system 套件有沒有現成
2. 對照「元件決策樹」決定放哪
3. 動筆前先想 a11y 14 點清單會涉及哪些
4. 寫完自查 14 點

### 只改邏輯 / props（不動視覺）

1. 直接改即可
2. 跑 verify 全綠

### 共通

- 顏色 / 間距 / 圓角一律 token
- Icon 一律走專案約定的 library、不用 emoji 當圖示
