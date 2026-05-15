## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["React 18 应用"] --> B["Zustand 状态管理"]
        B --> C["localStorage 持久化"]
    end
```

纯前端应用，无需后端服务。数据通过 localStorage 实现本地持久化。

## 2. 技术说明

- **前端框架**：React@18 + TypeScript
- **样式方案**：Tailwind CSS@3
- **构建工具**：Vite
- **状态管理**：Zustand（含 localStorage 中间件）
- **图标库**：lucide-react
- **后端**：无
- **数据库**：无（使用 localStorage）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 主页面 — 待办事项输入、列表展示、状态管理 |

单页应用，仅一个路由。

## 4. API 定义

无后端 API。

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    TodoItem {
        string id PK
        string text
        boolean completed
        number createdAt
    }
```

### 5.2 数据结构定义

```typescript
interface TodoItem {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

interface TodoStore {
  todos: TodoItem[]
  addTodo: (text: string) => void
  toggleTodo: (id: string) => void
  clearCompleted: () => void
}
```

### 5.3 存储方案

- 使用 Zustand 的 `persist` 中间件自动同步到 localStorage
- 存储键名：`todo-storage`
- 数据格式：JSON 序列化的 `TodoItem[]`
