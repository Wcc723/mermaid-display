# 測試規範

## 測試環境

| 項目 | 值 |
|------|---|
| 測試框架 | Vitest ^4.0.18 |
| 組件測試工具 | @vue/test-utils ^2.4.6 |
| DOM 環境 | jsdom ^28.1.0 |
| 設定檔 | `vitest.config.ts` |
| 測試目錄 | `src/__tests__/` |

## 現有測試檔案

| 檔案 | 測試對象 | 說明 |
|------|---------|------|
| `src/__tests__/App.spec.ts` | `App.vue` | 驗證根組件能正常掛載並顯示預期文字 |

## 執行測試

```bash
# 執行所有單元測試（watch 模式）
pnpm test:unit

# 執行一次（CI 模式）
pnpm test:unit --run

# 執行特定測試檔案
pnpm test:unit src/__tests__/App.spec.ts

# 顯示覆蓋率
pnpm test:unit --coverage
```

## Vitest 設定重點

```typescript
// vitest.config.ts
export default mergeConfig(
  viteConfig,                          // 繼承 Vite 設定（插件、別名等）
  defineConfig({
    test: {
      environment: 'jsdom',            // 模擬瀏覽器 DOM
      exclude: [...configDefaults.exclude, 'e2e/**'],  // 排除 e2e 測試
      root: fileURLToPath(new URL('./', import.meta.url)),
    },
  }),
)
```

## 撰寫新測試步驟

1. 在 `src/__tests__/` 建立 `<ComponentName>.spec.ts`
2. 基本結構：

```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MyComponent from '@/components/MyComponent.vue'

describe('MyComponent', () => {
  it('renders properly', () => {
    const wrapper = mount(MyComponent, {
      props: { /* 需要的 props */ }
    })
    expect(wrapper.text()).toContain('expected text')
  })
})
```

3. 若組件使用 Pinia store，需在測試中建立 Pinia 實例：

```typescript
import { createPinia, setActivePinia } from 'pinia'

describe('ComponentWithStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })
  // ...
})
```

4. 若組件使用 Vue Router，需提供 router mock：

```typescript
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'

const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: '/', component: { template: '<div />' } }],
})

const wrapper = mount(MyComponent, {
  global: { plugins: [router] }
})
```

## 注意事項

- 測試環境使用 jsdom，部分瀏覽器 API 可能不可用（如 `canvas`、`IntersectionObserver`）
- 非同步操作需使用 `await nextTick()` 或 `await flushPromises()` 等待 DOM 更新
- 組件掛載後記得在必要時使用 `wrapper.unmount()` 清理
