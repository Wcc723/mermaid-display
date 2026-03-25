# Git Commit 規則

## Message 格式
- 格式：`<type>: <描述>`
- 描述使用中文，簡潔說明變更目的
- 首字不大寫、結尾不加句號

## Type 類型

| Type | 說明 |
|------|------|
| feat | 新功能 |
| fix | 修復 bug |
| refactor | 重構（不改變功能） |
| style | 格式調整（不影響邏輯） |
| test | 新增或修改測試 |
| docs | 文件變更 |
| chore | 建置、工具、設定變更 |
| perf | 效能優化 |

## 禁止 Commit 的檔案
- `.env`、`.env.local` 等環境變數檔案
- `node_modules/`
- `dist/`
- `.DS_Store`
- 含有密鑰、token、密碼的檔案
