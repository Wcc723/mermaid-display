# CLAUDE.md

## 專案概述
MermaidFlow — 基於 Vue 3 + Vite + TypeScript 的 Mermaid 圖表即時編輯與預覽工具（package name: mermaid-flow）

## 常用指令
- `pnpm dev` — 啟動開發伺服器
- `pnpm build` — 型別檢查 + 建置生產版本
- `pnpm build-only` — 僅建置（跳過型別檢查）
- `pnpm test:unit` — 執行單元測試（Vitest）
- `pnpm type-check` — TypeScript 型別檢查
- `pnpm preview` — 預覽生產建置結果

## 關鍵規則
- 使用 pnpm 作為套件管理器，勿使用 npm 或 yarn
- Vue 組件使用 `<script setup lang="ts">` 語法
- 路徑別名 `@/` 對應 `src/`
- 狀態管理使用 Pinia composition API 風格（setup store）
- 功能開發使用 docs/plans/ 記錄計畫；完成後移至 docs/plans/archive/

## 詳細文件
- @docs/README.md — 項目介紹與快速開始
- @docs/ARCHITECTURE.md — 架構、目錄結構、資料流
- @docs/DEVELOPMENT.md — 開發規範、命名規則
- @docs/FEATURES.md — 功能列表與完成狀態
- @docs/TESTING.md — 測試規範與指南
- @docs/CHANGELOG.md — 更新日誌
