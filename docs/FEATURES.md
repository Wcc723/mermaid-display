# 功能清單

## 狀態說明

- 🟢 已完成
- 🟡 開發中
- 🔴 待開發

## 功能列表

| # | 功能 | 狀態 | 說明 |
|---|------|------|------|
| 1 | 專案基礎建設 | 🟢 | Vue 3 + Vite + TypeScript + Pinia + Vue Router 初始化 |
| 2 | 測試基礎建設 | 🟢 | Vitest + @vue/test-utils + jsdom 設定完成 |

## 功能詳細描述

### 1. 專案基礎建設

已完成 Vue 3 應用程式的初始化設定，包含：

- **Vite 建置工具**：設定 Vue 插件、DevTools 插件、`@` 路徑別名
- **TypeScript**：使用 project references 分離 app / node / vitest 設定，啟用 `noUncheckedIndexedAccess` 嚴格檢查
- **Pinia 狀態管理**：已在 main.ts 註冊，提供 counter store 作為範例（composition API 風格）
- **Vue Router**：已在 main.ts 註冊，使用 HTML5 History 模式，routes 陣列待填入

### 2. 測試基礎建設

已完成測試環境設定：

- **Vitest**：繼承 Vite 設定，使用 jsdom 模擬瀏覽器環境
- **@vue/test-utils**：提供 `mount()` 等 Vue 組件測試工具
- **排除規則**：e2e 測試目錄排除在單元測試之外
- **範例測試**：`src/__tests__/App.spec.ts` 驗證 App 組件渲染
