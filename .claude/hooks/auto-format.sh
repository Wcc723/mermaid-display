#!/bin/bash
# PostToolUse hook: 編輯檔案後自動格式化
# 從 stdin 讀取 tool use 資訊，取得被編輯的檔案路徑

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

# 若無檔案路徑則跳過
if [ -z "$FILE_PATH" ]; then
  exit 0
fi

# 僅處理前端原始碼
case "$FILE_PATH" in
  *.ts|*.vue|*.js|*.jsx|*.tsx|*.css|*.json)
    ;;
  *)
    exit 0
    ;;
esac

# 優先使用 prettier，其次 eslint --fix
if command -v pnpm &>/dev/null && [ -f "node_modules/.bin/prettier" ]; then
  pnpm exec prettier --write "$FILE_PATH" 2>/dev/null
elif command -v pnpm &>/dev/null && [ -f "node_modules/.bin/eslint" ]; then
  pnpm exec eslint --fix "$FILE_PATH" 2>/dev/null
fi

exit 0
