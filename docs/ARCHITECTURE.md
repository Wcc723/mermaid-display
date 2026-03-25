# 架構文件

## 目錄結構

```
mermaid-flow/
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
│   │   └── index.ts            # Vue Router 設定（HTML5 History 模式）
│   ├── stores/
│   │   └── diagram.ts          # Pinia store：編輯器內容、匯出狀態管理
│   ├── components/             # 可重用 UI 組件
│   │   ├── MermaidEditor.vue   # CodeMirror 6 程式碼編輯器組件
│   │   ├── MermaidPreview.vue  # 圖表即時預覽組件（縮放拖曳）
│   │   ├── ExportModal.vue     # SVG/PNG 匯出 Modal 組件
│   │   └── SplitPane.vue       # 可拖曳分割面板組件
│   ├── composables/            # 組合式函式（業務邏輯封裝）
│   │   ├── useMermaidRender.ts # Mermaid 渲染邏輯（debounce）
│   │   ├── useExport.ts        # SVG/PNG 匯出邏輯
│   │   └── usePanZoom.ts       # 縮放拖曳邏輯
│   ├── views/                  # 頁面級組件
│   │   └── EditorView.vue      # 主編輯頁面（整合編輯器 + 預覽）
│   ├── data/                   # 靜態資料
│   │   └── examples.ts         # 六種 Mermaid 範例模板定義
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
使用者輸入（編輯器）
    ↓
useDiagramStore（Pinia：儲存圖表原始碼）
    ↓
useMermaidRender（composable：300ms debounce）
    ↓
Mermaid.render()（SVG 產生）
    ↓
MermaidPreview（組件：顯示 SVG + 縮放拖曳）
```

### 匯出資料流

```
使用者點擊匯出
    ↓
useExport（composable：取得目前 SVG）
    ↓
ExportModal（Modal 預覽 SVG/PNG）
    ↓
複製至剪貼簿 或 下載檔案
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
- **Tailwind CSS**：透過 `@tailwindcss/vite` 插件整合 Tailwind CSS 4

### TypeScript 設定重點

- **專案參考**：`tsconfig.json` 使用 project references 分離 app / node / vitest 設定
- **嚴格檢查**：啟用 `noUncheckedIndexedAccess`，陣列和物件存取需處理 undefined
- **增量編譯**：`.tsbuildinfo` 存放於 `node_modules/.tmp/` 避免污染根目錄
