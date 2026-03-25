---
paths:
  - "src/**"
---

# 前端/組件規則

## Vue SFC 結構
- 統一使用 `<script setup lang="ts">` 語法，不使用 Options API
- SFC 區塊順序：`<script setup>` → `<template>` → `<style scoped>`
- 樣式必須加 `scoped`，除非有明確理由需要全域樣式

## 組件命名
- 檔案名稱使用 PascalCase：`MermaidEditor.vue`
- 組件名稱至少兩個單詞，避免與 HTML 元素衝突
- 頁面級組件放在 `src/views/`，可複用組件放在 `src/components/`

## Props 與 Emits
- Props 使用 `defineProps<{ ... }>()` 搭配 TypeScript 型別定義
- Emits 使用 `defineEmits<{ ... }>()` 搭配 TypeScript 型別定義
- 禁止使用 runtime declaration（`defineProps({ foo: String })`）

## Import 與路徑
- 使用 `@/` 路徑別名取代相對路徑（`../` 或 `../../`）
- Vue 組合式函式以 `use` 前綴命名，放在 `src/composables/`

## Pinia Store
- 使用 composition API 風格（setup store），不使用 options 風格
- Store 檔案命名：`use<Name>Store.ts`，放在 `src/stores/`
- Store ID 使用 kebab-case 或 camelCase，與檔案名稱對應

## 路由
- 頁面組件使用 lazy loading：`() => import('@/views/XxxView.vue')`
- 路由名稱使用 kebab-case
