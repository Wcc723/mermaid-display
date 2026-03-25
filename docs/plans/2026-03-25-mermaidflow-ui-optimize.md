# MermaidFlow UI 優化計畫

## Context
使用者在初版 Mermaid 編輯器完成後提出 5 項改進需求：清除空白行、預覽縮放拖曳、SVG/PNG 匯出改為預覽模式、專案更名、介面美化。

## 1. 編輯器：清除空白行按鈕

**修改檔案：** `src/components/MermaidEditor.vue`, `src/views/EditorView.vue`

- 在編輯器上方加一個小按鈕「清除空行」
- 點擊後移除連續空白行（保留單一空行分隔段落），並 trim 尾部空行
- 邏輯：`code.replace(/\n{3,}/g, '\n\n').trimEnd()`
- 透過 emit 更新 store

## 2. 預覽區：縮放 + 拖曳

**修改檔案：** `src/components/MermaidPreview.vue`

- 用 CSS `transform: scale() translate()` 實現
- 滾輪縮放（wheel event, 0.1x ~ 5x）
- 滑鼠拖曳平移（mousedown → mousemove → mouseup）
- 雙擊重置為 fit-to-view
- 右下角顯示目前縮放比例，點擊可重置

## 3. SVG 匯出改為預覽 Modal

**新增檔案：** `src/components/ExportModal.vue`
**修改檔案：** `src/views/EditorView.vue`, `src/composables/useExport.ts`

- 點 SVG 按鈕 → 開啟 modal
- Modal 內容：上方 SVG 縮圖預覽、下方 textarea 顯示 SVG 原始碼
- 按鈕：「複製程式碼」+ 「下載 SVG」

## 4. PNG 匯出改為預覽 Modal

**同一個 `ExportModal.vue`**，根據 type 切換模式

- 點 PNG 按鈕 → 開啟 modal
- Modal 內容：PNG 圖片預覽
- 按鈕：「複製圖片」+ 「下載 PNG」

## 5. 專案更名 + 淺色主題美化

- 更名為 MermaidFlow
- 淺色主題：白色背景 + indigo 品牌色 + Inter 字體
