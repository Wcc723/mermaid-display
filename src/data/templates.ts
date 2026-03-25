export interface DiagramTemplate {
  key: string
  label: string
  code: string
}

export const TEMPLATES: DiagramTemplate[] = [
  {
    key: 'flowchart',
    label: 'Flowchart',
    code: `flowchart TD
  A[開始] --> B{判斷}
  B -->|是| C[執行]
  B -->|否| D[結束]
  C --> D`,
  },
  {
    key: 'sequence',
    label: 'Sequence Diagram',
    code: `sequenceDiagram
  Alice->>Bob: 你好
  Bob-->>Alice: 嗨
  Alice->>Bob: 最近好嗎？
  Bob-->>Alice: 很好，謝謝！`,
  },
  {
    key: 'class',
    label: 'Class Diagram',
    code: `classDiagram
  Animal <|-- Duck
  Animal <|-- Fish
  Animal : +int age
  Animal : +String gender
  Animal : +isMammal() bool
  Duck : +String beakColor
  Duck : +swim()
  Duck : +quack()
  Fish : +int sizeInFeet
  Fish : +canEat()`,
  },
  {
    key: 'state',
    label: 'State Diagram',
    code: `stateDiagram-v2
  [*] --> 待機
  待機 --> 處理中: 收到請求
  處理中 --> 完成: 處理成功
  處理中 --> 錯誤: 處理失敗
  錯誤 --> 待機: 重試
  完成 --> [*]`,
  },
  {
    key: 'er',
    label: 'ER Diagram',
    code: `erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ LINE-ITEM : contains
  CUSTOMER {
    string name
    string email
  }
  ORDER {
    int orderNumber
    date created
  }
  LINE-ITEM {
    string product
    int quantity
  }`,
  },
  {
    key: 'gantt',
    label: 'Gantt Chart',
    code: `gantt
  title 專案時程
  dateFormat YYYY-MM-DD
  section 設計
    需求分析: a1, 2026-01-01, 7d
    UI 設計: a2, after a1, 5d
  section 開發
    前端開發: b1, after a2, 14d
    後端開發: b2, after a2, 14d
  section 測試
    整合測試: c1, after b1, 7d`,
  },
]

export const DEFAULT_TEMPLATE = TEMPLATES[0]!
