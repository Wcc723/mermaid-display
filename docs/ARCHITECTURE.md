# 架構文件

## 目錄結構

```
mermaid-display/
├── index.html                  # Vite 入口 HTML，掛載 #app
├── package.json                # 專案設定、scripts、dependencies
├── vite.config.ts              # Vite 設定（vue plugin、devtools、@ 別名）
├── vitest.config.ts            # Vitest 設定（jsdom 環境、排除 e2e）
├── tsconfig.json               # TypeScript 專案參考入口
├── tsconfig.app.json           # 應用程式 TS 設定（DOM 型別、@ 路徑別名）
├── tsconfig.node.json          # Node.js 端 TS 設定（Vite config 用）
├── tsconfig.vitest.json        # Vitest 專用 TS 設定
├── env.d.ts                    # Vite 環境型別宣告（ImportMetaEnv）
├── public/
│   └── favicon.ico             # 靜態 favicon
├── src/
│   ├── main.ts                 # 應用程式進入點：建立 Vue app、註冊 Pinia 和 Router
│   ├── App.vue                 # 根組件
│   ├── router/
│   │   └── index.ts            # Vue Router 設定（HTML5 History 模式，routes 待定義）
│   ├── stores/
│   │   └── counter.ts          # Pinia store 範例（composition API 風格）
│   └── __tests__/
│       └── App.spec.ts         # App 組件單元測試
├── docs/                       # 專案文件
│   ├── plans/                  # 開發計畫
│   │   └── archive/            # 已完成計畫歸檔
└── .vscode/
    ├── settings.json           # VS Code 專案設定
    └── extensions.json         # 推薦擴充套件
```

## 啟動流程

1. **`index.html`** — 瀏覽器載入入口 HTML，包含 `<div id="app">` 掛載點和 `<script type="module" src="/src/main.ts">`
2. **`src/main.ts`** — 透過 `createApp(App)` 建立 Vue 應用實例
3. **註冊插件** — 依序註冊 `createPinia()`（狀態管理）和 `router`（路由）
4. **掛載** — `app.mount('#app')` 將 Vue 應用掛載到 DOM
5. **路由解析** — Vue Router 使用 `createWebHistory` (HTML5 History API) 解析當前 URL，匹配 routes 中的定義
6. **渲染** — `App.vue` 作為根組件渲染，`<RouterView>` 顯示匹配的路由組件

## 資料流

```
使用者操作 → Vue 組件（template + script setup）
    ↓
Pinia Store（reactive 狀態管理）
    ↓
Vue 響應式系統自動更新 DOM
```

### 狀態管理模式

使用 Pinia composition API 風格（setup store）：

```typescript
export const useXxxStore = defineStore('xxx', () => {
  const state = ref(initialValue)           // 響應式狀態
  const derived = computed(() => ...)       // 計算屬性
  function action() { ... }                 // 修改狀態的方法
  return { state, derived, action }         // 暴露給組件
})
```

## 建置流程

```
原始碼 (.vue, .ts)
    ↓ Vite + @vitejs/plugin-vue
    ↓ vue-tsc 型別檢查（build 時）
    ↓ Rollup 打包
    ↓
dist/ （靜態檔案，可部署至任何靜態伺服器）
```

### Vite 設定重點

- **Vue 插件**：`@vitejs/plugin-vue` 處理 `.vue` SFC 編譯
- **DevTools**：`vite-plugin-vue-devtools` 提供開發時偵錯面板
- **路徑別名**：`@` → `./src`，簡化 import 路徑

### TypeScript 設定重點

- **專案參考**：`tsconfig.json` 使用 project references 分離 app / node / vitest 設定
- **嚴格檢查**：啟用 `noUncheckedIndexedAccess`，陣列和物件存取需處理 undefined
- **增量編譯**：`.tsbuildinfo` 存放於 `node_modules/.tmp/` 避免污染根目錄
