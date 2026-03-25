# 開發規範

## 命名規則

| 類別 | 規則 | 範例 |
|------|------|------|
| Vue 組件檔案 | PascalCase | `MermaidEditor.vue` |
| 組合式函式 | camelCase，`use` 前綴 | `useMermaidParser.ts` |
| Pinia Store | camelCase，`use` 前綴 + `Store` 後綴 | `useDiagramStore.ts` |
| TypeScript 型別/介面 | PascalCase | `DiagramConfig` |
| 工具函式檔案 | camelCase | `parseMarkdown.ts` |
| 常數 | UPPER_SNAKE_CASE | `MAX_DIAGRAM_SIZE` |
| CSS class | kebab-case | `diagram-container` |
| 目錄名稱 | kebab-case | `mermaid-editor/` |
| 測試檔案 | 與原始檔同名 + `.spec.ts` | `App.spec.ts` |

## 模組系統

- 專案使用 ESM（`"type": "module"` in package.json）
- 使用 `@/` 路徑別名取代相對路徑 import：`import Foo from '@/components/Foo.vue'`
- Vue 組件統一使用 `<script setup lang="ts">` 語法

## 新增 Vue 組件步驟

1. 在 `src/components/` 或對應功能目錄建立 `ComponentName.vue`
2. 使用 `<script setup lang="ts">` + `<template>` + `<style scoped>` 結構
3. 若需要 props，使用 `defineProps<{ ... }>()` 搭配 TypeScript 型別
4. 若需要 emit，使用 `defineEmits<{ ... }>()` 搭配 TypeScript 型別
5. 在 `src/__tests__/` 建立對應的 `ComponentName.spec.ts` 測試

## 新增路由步驟

1. 在 `src/views/` 或 `src/pages/` 建立頁面組件
2. 在 `src/router/index.ts` 的 `routes` 陣列中加入路由定義：
   ```typescript
   {
     path: '/diagram',
     name: 'diagram',
     component: () => import('@/views/DiagramView.vue')  // 使用 lazy loading
   }
   ```
3. 在 `App.vue` 中確認有 `<RouterView />` 組件

## 新增 Pinia Store 步驟

1. 在 `src/stores/` 建立 `useXxxStore.ts`
2. 使用 composition API 風格（setup store）：
   ```typescript
   import { ref, computed } from 'vue'
   import { defineStore } from 'pinia'

   export const useXxxStore = defineStore('xxx', () => {
     const state = ref(initialValue)
     const derived = computed(() => state.value * 2)
     function action() { state.value++ }
     return { state, derived, action }
   })
   ```
3. 在組件中使用：`const store = useXxxStore()`

## 環境變數

| 變數 | 用途 | 必要 | 預設值 |
|------|------|------|--------|
| `BASE_URL` | 應用程式部署的基礎路徑 | 否 | `/` |
| `MODE` | Vite 模式（development / production） | 自動 | — |

- 環境變數檔案：`.env`、`.env.local`、`.env.development`、`.env.production`
- 自訂變數需以 `VITE_` 前綴命名才能在客戶端存取
- 透過 `import.meta.env.VITE_XXX` 存取

## 計畫歸檔流程

1. 計畫檔案命名格式：`YYYY-MM-DD-<feature-name>.md`
2. 計畫文件結構：User Story → Spec → Tasks
3. 功能完成後：移至 `docs/plans/archive/`
4. 更新 `docs/FEATURES.md` 和 `docs/CHANGELOG.md`

## Git 分支策略

- `main` — 主分支，保持可部署狀態
- `feature/<name>` — 功能開發分支
- `fix/<name>` — 修復分支
