# MermaidFlow

Mermaid 圖表即時編輯與預覽工具 — 基於 Vue 3 + Vite + TypeScript 建構的前端 SPA 應用程式。

## 技術棧

| 類別 | 技術 | 版本 |
|------|------|------|
| 框架 | Vue 3 | ^3.5.30 |
| 建置工具 | Vite | ^7.3.1 |
| 語言 | TypeScript | ~5.9.3 |
| 狀態管理 | Pinia | ^3.0.4 |
| 路由 | Vue Router | ^5.0.3 |
| 圖表渲染 | Mermaid | ^11.x |
| 程式碼編輯器 | CodeMirror | ^6.x |
| 樣式框架 | Tailwind CSS | ^4.x |
| 測試框架 | Vitest | ^4.0.18 |
| 測試工具 | @vue/test-utils | ^2.4.6 |
| 測試環境 | jsdom | ^28.1.0 |
| 開發工具 | vite-plugin-vue-devtools | ^8.0.7 |
| 套件管理 | pnpm | — |

## 快速開始

```bash
# 1. 安裝依賴
pnpm install

# 2. 啟動開發伺服器
pnpm dev

# 3. 開啟瀏覽器
# 預設在 http://localhost:5173

# 4. 執行測試
pnpm test:unit

# 5. 型別檢查
pnpm type-check

# 6. 建置生產版本
pnpm build
```

## 常用指令

| 指令 | 說明 |
|------|------|
| `pnpm dev` | 啟動 Vite 開發伺服器（HMR） |
| `pnpm build` | 型別檢查 + 生產建置 |
| `pnpm build-only` | 僅建置（跳過型別檢查） |
| `pnpm preview` | 預覽生產建置結果 |
| `pnpm test:unit` | 執行 Vitest 單元測試 |
| `pnpm type-check` | vue-tsc 型別檢查 |

## 文件索引

| 文件 | 說明 |
|------|------|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | 架構、目錄結構、資料流 |
| [DEVELOPMENT.md](./DEVELOPMENT.md) | 開發規範、命名規則、計畫歸檔流程 |
| [FEATURES.md](./FEATURES.md) | 功能清單與完成狀態 |
| [TESTING.md](./TESTING.md) | 測試規範與指南 |
| [CHANGELOG.md](./CHANGELOG.md) | 更新日誌 |

## Node.js 版本需求

- Node.js ^20.19.0 或 >=22.12.0（定義於 `package.json` engines）
