# 技术设计

## 技术栈

### 前端框架
- **React 18+**：使用函数式组件和 Hooks
- **TypeScript**：提供类型安全和更好的开发体验
- **Vite**：快速的开发服务器和构建工具

### 样式方案
- **Tailwind CSS**：实用优先的 CSS 框架
- **CSS Variables**：支持主题切换
- **Framer Motion**：平滑的动画效果

### 状态管理
- **React Context API**：全局状态管理（主题、用户偏好）
- **useState/useReducer**：组件本地状态管理
- **自定义 Hooks**：封装可复用的状态逻辑

### 数据持久化
- **LocalStorage**：浏览器本地存储
- **IndexedDB**（可选）：大量数据存储
- **File API**：数据导入导出

### 开发工具
- **ESLint**：代码质量检查
- **Prettier**：代码格式化
- **Vitest**：单元测试
- **Testing Library**：组件测试

## 项目结构

```
todo-list/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/           # 可复用组件
│   │   ├── ui/              # 基础 UI 组件
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Checkbox.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Dropdown.tsx
│   │   ├── layout/          # 布局组件
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Main.tsx
│   │   ├── task/            # 任务相关组件
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   └── TaskFilters.tsx
│   │   ├── category/        # 分类相关组件
│   │   │   ├── CategoryList.tsx
│   │   │   ├── CategoryItem.tsx
│   │   │   └── CategoryForm.tsx
│   │   └── common/          # 通用组件
│   │       ├── ProgressBar.tsx
│   │       ├── EmptyState.tsx
│   │       ├── SearchBar.tsx
│   │       └── ThemeToggle.tsx
│   ├── hooks/               # 自定义 Hooks
│   │   ├── useTasks.ts
│   │   ├── useCategories.ts
│   │   ├── useLocalStorage.ts
│   │   ├── useTheme.ts
│   │   └── useKeyboardShortcuts.ts
│   ├── contexts/            # Context 定义
│   │   ├── ThemeContext.tsx
│   │   └── AppContext.tsx
│   ├── types/               # TypeScript 类型定义
│   │   ├── task.ts
│   │   ├── category.ts
│   │   └── index.ts
│   ├── utils/               # 工具函数
│   │   ├── storage.ts
│   │   ├── date.ts
│   │   ├── validation.ts
│   │   └── export.ts
│   ├── constants/           # 常量定义
│   │   ├── priorities.ts
│   │   ├── colors.ts
│   │   └── defaults.ts
│   ├── styles/              # 全局样式
│   │   ├── index.css
│   │   └── themes.css
│   ├── App.tsx              # 根组件
│   └── main.tsx             # 应用入口
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 数据模型

### Task（任务）
```typescript
interface Task {
  id: string;                  // 唯一标识
  title: string;               // 任务标题
  description?: string;        // 任务描述
  completed: boolean;          // 完成状态
  priority: 'none' | 'low' | 'medium' | 'high';  // 优先级
  categoryId: string;          // 所属分类
  dueDate?: string;            // 截止日期 (ISO 8601)
  createdAt: string;           // 创建时间
  updatedAt: string;           // 更新时间
  order: number;               // 排序权重
}
```

### Category（分类）
```typescript
interface Category {
  id: string;                  // 唯一标识
  name: string;                // 分类名称
  color: string;               // 分类颜色 (hex)
  icon?: string;               // 分类图标
  createdAt: string;           // 创建时间
}
```

### AppSettings（应用设置）
```typescript
interface AppSettings {
  theme: 'light' | 'dark' | 'auto';
  defaultView: 'list' | 'card';
  sortBy: 'dueDate' | 'priority' | 'created' | 'custom';
  sortOrder: 'asc' | 'desc';
  showCompleted: boolean;
}
```

## 状态管理架构

### Context 层级
```
AppContext
├── tasks: Task[]
├── categories: Category[]
├── filteredTasks: Task[]
├── filters: TaskFilters
└── actions
    ├── addTask
    ├── updateTask
    ├── deleteTask
    ├── toggleTask
    ├── addCategory
    └── deleteCategory

ThemeContext
├── theme: 'light' | 'dark'
└── toggleTheme
```

### 数据流
```
用户操作 → 组件事件处理 → Context Action → 状态更新 → LocalStorage
                                                              ↓
                                              组件重新渲染 ← 状态变更通知
```

## 关键技术实现

### 1. 本地存储封装
```typescript
// utils/storage.ts
export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  },
  set: <T>(key: string, value: T): void => {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove: (key: string): void => {
    localStorage.removeItem(key);
  }
};
```

### 2. 主题切换实现
- 使用 CSS Variables 定义颜色令牌
- 通过 data-theme 属性切换主题
- 支持系统主题偏好检测

### 3. 任务过滤逻辑
```typescript
type TaskFilters = {
  search: string;
  category: string | null;
  priority: string | null;
  status: 'all' | 'active' | 'completed';
};

const filterTasks = (tasks: Task[], filters: TaskFilters): Task[] => {
  return tasks.filter(task => {
    // 搜索过滤
    if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    // 分类过滤
    if (filters.category && task.categoryId !== filters.category) {
      return false;
    }
    // 优先级过滤
    if (filters.priority && task.priority !== filters.priority) {
      return false;
    }
    // 状态过滤
    if (filters.status === 'active' && task.completed) return false;
    if (filters.status === 'completed' && !task.completed) return false;
    return true;
  });
};
```

### 4. 日期处理
- 使用原生 Date API 和 Intl API
- 格式化显示（相对时间、绝对时间）
- 逾期检测逻辑

### 5. 动画效果
- 使用 Framer Motion 实现：
  - 任务添加/删除动画
  - 完成状态切换动画
  - 页面过渡动画
  - 侧边栏展开/收起动画

## 性能优化策略

### 1. 渲染优化
- 使用 React.memo 避免不必要的重渲染
- 使用 useMemo 缓存计算结果
- 使用 useCallback 缓存事件处理函数
- 虚拟滚动处理大量任务

### 2. 代码分割
- 路由级别的代码分割
- 动态导入非关键组件

### 3. 资源优化
- 图片懒加载
- CSS 按需加载（Tailwind JIT）
- Tree-shaking 移除未使用代码

## 测试策略

### 单元测试
- 工具函数测试
- 自定义 Hooks 测试
- Context 测试

### 组件测试
- UI 组件快照测试
- 用户交互测试
- 边界情况测试

### 集成测试
- 完整用户流程测试
- 数据持久化测试
- 主题切换测试

## 部署方案

### 构建配置
- 生产环境优化
- 环境变量管理
- 静态资源 CDN

### 部署平台
- Vercel / Netlify（推荐）
- GitHub Pages
- 自托管服务器
