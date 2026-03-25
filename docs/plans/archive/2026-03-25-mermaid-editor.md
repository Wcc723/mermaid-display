# Mermaid Display 編輯器 — 實作計畫

## Context
建立一個 Mermaid 圖表編輯檢視工具：左側 CodeMirror 編輯器輸入 Mermaid 語法，右側即時渲染圖表。同時安裝 Tailwind CSS 4 作為樣式基礎。

## 需要安裝的套件

**Runtime:**
- `mermaid` — 圖表渲染引擎
- `codemirror`, `@codemirror/view`, `@codemirror/state`, `@codemirror/language`, `@codemirror/lang-markdown`, `@codemirror/commands` — CodeMirror 6 編輯器

**DevDependencies:**
- `tailwindcss`, `@tailwindcss/vite` — Tailwind CSS 4

## 元件架構

```
App.vue → <RouterView />
  └─ EditorView.vue (src/views/)
       ├─ EditorToolbar.vue — 範例模板選擇 + 匯出按鈕
       ├─ SplitPane.vue — 可拖曳分割面板 (slots: left/right)
       │    ├─ left: MermaidEditor.vue — CodeMirror 包裝
       │    └─ right: MermaidPreview.vue — Mermaid SVG 渲染
       └─ ErrorDisplay.vue — 語法錯誤提示
```

## 新增檔案清單

| 檔案 | 說明 |
|------|------|
| `src/assets/main.css` | `@import "tailwindcss"` |
| `src/views/EditorView.vue` | 主頁面，整合所有元件 |
| `src/components/EditorToolbar.vue` | 工具列 |
| `src/components/SplitPane.vue` | 可拖曳分割面板 |
| `src/components/MermaidEditor.vue` | CodeMirror 編輯器 |
| `src/components/MermaidPreview.vue` | Mermaid 渲染預覽 |
| `src/components/ErrorDisplay.vue` | 錯誤訊息顯示 |
| `src/composables/useMermaidRenderer.ts` | Mermaid 初始化與渲染 |
| `src/composables/useExport.ts` | SVG/PNG 匯出 |
| `src/stores/useDiagramStore.ts` | 圖表狀態管理 |
| `src/data/templates.ts` | 範例模板資料 |

## 修改既有檔案

| 檔案 | 變更 |
|------|------|
| `vite.config.ts` | 加入 `@tailwindcss/vite` 插件 |
| `src/main.ts` | 匯入 `./assets/main.css` |
| `src/App.vue` | 簡化為只有 `<RouterView />` |
| `src/router/index.ts` | 新增 `/` 路由指向 EditorView |

## 分階段實作

### Phase 1：基礎建設
1. 安裝 Tailwind CSS 4，設定 Vite 插件
2. 建立 `useDiagramStore` (code, renderedSvg, error, isRendering)
3. 建立 `src/data/templates.ts` 範例模板
4. 設定路由，更新 App.vue
5. 建立 EditorView 骨架

### Phase 2：分割面板 + 編輯器
1. 建立 `SplitPane.vue`（拖曳調整比例，clamp 20%-80%）
2. 安裝 CodeMirror 6 套件
3. 建立 `MermaidEditor.vue`，同步內容到 store

### Phase 3：Mermaid 渲染 + 即時預覽
1. 安裝 mermaid，建立 `useMermaidRenderer.ts`
2. 建立 `MermaidPreview.vue`，watch store.code 搭配 300ms debounce
3. 建立 `ErrorDisplay.vue` 顯示語法錯誤

### Phase 4：工具列 + 匯出
1. 建立 `EditorToolbar.vue`（模板選擇下拉選單 + 匯出按鈕）
2. 建立 `useExport.ts`（SVG: Blob 下載 / PNG: SVG→Canvas→Blob）
3. 整合到 EditorView

## 技術決策
- **CodeMirror 語言模式**：使用 `@codemirror/lang-markdown` 作為近似語法高亮，日後可加入自訂 Mermaid grammar
- **分割面板**：自建元件（~60 行），不引入額外套件
- **Mermaid 渲染**：使用隱藏 div 做 render target，取出 SVG 字串顯示
- **PNG 匯出**：SVG → Image → Canvas → Blob，不需外部套件

## 驗證方式
1. `pnpm dev` 啟動後開啟瀏覽器，左側編輯器可輸入 Mermaid 語法
2. 右側即時顯示渲染結果，拖曳分割線調整比例
3. 輸入錯誤語法時顯示錯誤提示
4. 選擇範例模板可載入預設程式碼
5. 匯出 SVG/PNG 可正確下載
6. `pnpm test:unit` 所有測試通過
7. `pnpm type-check` 型別檢查通過
