---
paths:
  - "src/__tests__/**"
---

# 測試規則

## 框架與環境
- 使用 Vitest 作為測試框架，jsdom 作為 DOM 環境
- 組件測試使用 @vue/test-utils 的 `mount()` 或 `shallowMount()`
- 測試檔案放在 `src/__tests__/`，命名為 `<ComponentName>.spec.ts`

## 測試結構
- 使用 `describe` 分組，`it` 描述具體行為
- 測試描述使用英文，以動詞開頭（renders、emits、updates、throws）
- 每個 `it` 只測試一個行為

## Pinia Store 測試
- 每個測試前使用 `setActivePinia(createPinia())` 建立新的 Pinia 實例
- 放在 `beforeEach` 中確保 store 狀態隔離

## Vue Router 測試
- 需要路由的組件使用 `createRouter` + `createMemoryHistory` 建立 mock router
- 透過 `global.plugins` 注入

## 注意事項
- 非同步操作後使用 `await nextTick()` 等待 DOM 更新
- jsdom 不支援部分瀏覽器 API（canvas、IntersectionObserver），需要時手動 mock
- 避免測試實作細節，優先測試使用者可見的行為
