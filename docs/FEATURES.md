# 功能清單

## 狀態說明

- 🟢 已完成
- 🟡 開發中
- 🔴 待開發

## 功能列表

| # | 功能 | 狀態 | 說明 |
|---|------|------|------|
| 1 | 專案基礎建設 | 🟢 | Vue 3 + Vite + TypeScript + Pinia + Vue Router 初始化 |
| 2 | 測試基礎建設 | 🟢 | Vitest + @vue/test-utils + jsdom 設定完成 |
| 3 | Mermaid 編輯器 | 🟢 | CodeMirror 6 + 語法高亮 + 清除空行功能 |
| 4 | 即時預覽 | 🟢 | 300ms debounce + 縮放拖曳 + 雙擊重置視圖 |
| 5 | 匯出功能 | 🟢 | SVG/PNG Modal 預覽 + 複製至剪貼簿 + 下載檔案 |
| 6 | 範例模板 | 🟢 | Flowchart、Sequence、Class、State、ER、Gantt 六種範例 |
| 7 | 淺色主題 | 🟢 | Inter 字體 + indigo 品牌色 + 可拖曳分割面板 |

## 功能詳細描述

### 1. 專案基礎建設

已完成 Vue 3 應用程式的初始化設定，包含：

- **Vite 建置工具**：設定 Vue 插件、DevTools 插件、`@` 路徑別名
- **TypeScript**：使用 project references 分離 app / node / vitest 設定，啟用 `noUncheckedIndexedAccess` 嚴格檢查
- **Pinia 狀態管理**：已在 main.ts 註冊，使用 composition API 風格（setup store）
- **Vue Router**：已在 main.ts 註冊，使用 HTML5 History 模式

### 2. 測試基礎建設

已完成測試環境設定：

- **Vitest**：繼承 Vite 設定，使用 jsdom 模擬瀏覽器環境
- **@vue/test-utils**：提供 `mount()` 等 Vue 組件測試工具
- **排除規則**：e2e 測試目錄排除在單元測試之外
- **範例測試**：`src/__tests__/App.spec.ts` 驗證 App 組件渲染

### 3. Mermaid 編輯器

基於 CodeMirror 6 實作的程式碼編輯器：

- **語法高亮**：針對 Mermaid 語法提供高亮顯示
- **清除空行**：工具列按鈕一鍵移除多餘空行
- **即時同步**：編輯內容自動觸發預覽更新

### 4. 即時預覽

Mermaid 圖表即時渲染預覽：

- **Debounce**：輸入後 300ms 才觸發渲染，避免頻繁重繪
- **縮放拖曳**：支援滾輪縮放與滑鼠拖曳平移圖表
- **雙擊重置**：雙擊預覽區域重置縮放與位置至預設狀態
- **錯誤顯示**：語法錯誤時顯示對應提示訊息

### 5. 匯出功能

透過 Modal 預覽並匯出圖表：

- **SVG 匯出**：原生向量格式，可無損縮放
- **PNG 匯出**：點陣圖格式，可自訂解析度
- **複製至剪貼簿**：一鍵複製圖表內容
- **下載檔案**：直接下載至本機

### 6. 範例模板

內建六種常用 Mermaid 圖表範例，快速上手：

- **Flowchart**：流程圖
- **Sequence**：循序圖
- **Class**：類別圖
- **State**：狀態圖
- **ER**：實體關係圖
- **Gantt**：甘特圖

### 7. 淺色主題

統一的視覺設計系統：

- **字體**：Inter 無襯線字體，提升閱讀體驗
- **品牌色**：indigo 系列色調
- **分割面板**：編輯器與預覽區之間可拖曳調整寬度比例
- **Tailwind CSS 4**：原子化 CSS 框架
