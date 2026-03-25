#!/bin/bash
# PostToolUse hook: 編輯原始碼後自動執行對應測試
# 從 stdin 讀取 tool use 資訊，取得被編輯的檔案路徑

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

# 若無檔案路徑則跳過
if [ -z "$FILE_PATH" ]; then
  exit 0
fi

# 僅處理 src/ 下的 .ts 和 .vue 檔案（排除測試檔案本身）
case "$FILE_PATH" in
  */src/*__tests__/*|*.spec.ts|*.test.ts)
    exit 0
    ;;
  */src/*.ts|*/src/*.vue)
    ;;
  *)
    exit 0
    ;;
esac

# 取得檔案基本名稱（不含副檔名）
BASENAME=$(basename "$FILE_PATH" | sed 's/\.\(ts\|vue\)$//')

# 尋找對應的測試檔案
TEST_FILE=$(find src/__tests__ -name "${BASENAME}.spec.ts" 2>/dev/null | head -1)

if [ -n "$TEST_FILE" ]; then
  pnpm exec vitest run "$TEST_FILE" --reporter=verbose 2>&1
fi

exit 0
