# 更新日誌

## [0.1.0] - 2026-03-25

### 新增
- 專案更名為 MermaidFlow（package name: mermaid-flow）
- Mermaid 編輯器：基於 CodeMirror 6，支援語法高亮與清除空行功能
- 即時預覽：Mermaid 11 圖表渲染，300ms debounce 防抖，語法錯誤即時提示
- 縮放拖曳：預覽區支援滾輪縮放與滑鼠拖曳平移，雙擊重置視圖
- 匯出功能：SVG/PNG Modal 預覽，支援複製至剪貼簿與下載檔案
- 範例模板：內建 Flowchart、Sequence、Class、State、ER、Gantt 六種範例
- 淺色主題：Inter 字體、indigo 品牌色、可拖曳分割面板（SplitPane）
- 樣式框架：整合 Tailwind CSS 4

## [0.0.0] - 2026-03-25

### 新增
- 專案初始化：Vue 3 + Vite 7 + TypeScript 5.9
- 狀態管理：Pinia 3（composition API 風格）
- 路由：Vue Router 5（HTML5 History 模式）
- 測試環境：Vitest 4 + @vue/test-utils + jsdom
- 開發工具：vite-plugin-vue-devtools
