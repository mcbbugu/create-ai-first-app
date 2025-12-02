# AI-First 编码规范 v1.0

> 为 AI 协作时代重新设计的代码组织范式

## 📖 核心理念

传统编程规范为"人读人写"优化，AI-First 规范为"人+AI 协作"优化。

**关键差异：**
- 传统：模块化、分离关注点、按技术分层
- AI-First：功能内聚、上下文集中、按业务分组

**目标：**
- 减少 AI 需要跳转的文件数
- 提高上下文的局部性
- 让 AI 一次性看到完整的功能逻辑
- 降低协作成本和出错率

---

## 📋 核心规则

### 1. 功能内聚优先于文件分离

**原则：** 200-500 行以内的功能，所有相关代码放一个文件

**❌ 传统做法：**
```
/features/user/
  types.ts          (10 行)
  constants.ts      (5 行)
  api.ts           (20 行)
  hooks.ts         (30 行)
  utils.ts         (15 行)
  index.ts         (5 行)
```

**✅ AI-First：**
```
/features/
  user.ts          (85 行 - 所有东西在一起)
```

**好处：**
- AI 读一个文件就理解完整功能
- 修改时不用跳转多个文件
- 减少 import 语句

**何时拆分：**
- 单文件 > 500 行
- 功能明确可独立（如 user-profile.ts, user-settings.ts）

---

### 2. 类型定义在使用处

**原则：** 类型跟着使用它的代码，复用 ≥ 3 次才抽取

**❌ 传统做法：**
```typescript
// types/user.ts
export interface User { }
export interface UserCreateDTO { }

// features/user.ts
import { User, UserCreateDTO } from '@/types/user'
```

**✅ AI-First：**
```typescript
// features/user.ts
interface User { }
interface UserCreateDTO { }

function createUser(data: UserCreateDTO): User { }
```

**好处：**
- AI 看到函数同时看到类型
- 修改类型和逻辑在同一处
- 减少跨文件引用

**何时抽取：**
- ≥ 3 个不同文件使用同一类型
- 抽到 `shared/types.ts`

---

### 3. 硬编码优先，真需要才配置

**原则：** 能写死就写死，配置是负担不是优点

**❌ 传统做法：**
```typescript
// config/api.ts
export const API_CONFIG = {
  timeout: 5000,
  retries: 3,
  baseURL: '/api'
}

// api.ts
import { API_CONFIG } from './config/api'
```

**✅ AI-First：**
```typescript
// api.ts
const API_TIMEOUT = 5000

fetch(url, { timeout: API_TIMEOUT })
```

**好处：**
- AI 不用跳出去看配置
- 代码即文档
- 减少间接层

**何时配置化：**
- 需要在运行时切换
- 需要用户自定义
- 环境变量（开发/生产）

---

### 4. 扁平目录结构

**原则：** 目录深度 ≤ 3 层，按功能组织而非技术类型

**❌ 传统做法：**
```
/src/
  /domain/
    /user/
      /entities/
        User.ts
      /repositories/
        IUserRepository.ts
  /infrastructure/
    /persistence/
      UserRepository.ts
  /application/
    /useCases/
      CreateUser.ts
```

**✅ AI-First：**
```
/features/
  user-auth.ts
  user-profile.ts
  order-list.ts
  order-detail.ts
/shared/
  types.ts
  utils.ts
```

**好处：**
- 一眼看到所有功能
- AI 快速定位文件
- 减少"这个文件在哪层"的思考

**组织原则：**
- 按业务功能命名（user-auth, order-list）
- 不按技术分类（components, hooks, services）
- 目录名即功能名

---

### 5. 适度重复，第三次才抽取

**原则：** < 5 行的逻辑可以复制 2 次，第 3 次才抽取

**❌ 过度 DRY：**
```typescript
// utils/validate.ts
export const isEmail = (s: string) => /\S+@\S+/.test(s)

// 10 个文件都 import isEmail
```

**✅ AI-First（只用 2 次时）：**
```typescript
// user-auth.ts
const isEmail = (s: string) => /\S+@\S+/.test(s)

// user-profile.ts
const isEmail = (s: string) => /\S+@\S+/.test(s)
```

**好处：**
- AI 看到完整逻辑，不用追踪引用
- 简单逻辑重复不是坏事
- 减少过早抽象

**何时抽取：**
- 第 3 次使用相同逻辑
- 逻辑 > 10 行且会变化
- 明确是可复用的工具函数

---

### 6. 渐进式架构

**原则：** 从单文件开始，痛了再拆

**❌ 传统做法：**
```
# Day 1 就建好完整结构
/components/
/hooks/
/utils/
/services/
/types/
/constants/
/contexts/
```

**✅ AI-First：**
```
Day 1:  app.tsx (100 行)
Day 3:  app.tsx + todo.tsx (各 150 行)
Day 7:  app.tsx + todo.tsx + user.tsx + shared.tsx
Week 2: 真乱了再细分
```

**好处：**
- 不浪费时间设计"可能不需要"的架构
- AI 能快速重构，不用怕代码乱
- YAGNI（You Aren't Gonna Need It）

**何时拆分：**
- 单文件 > 500 行
- 明确的功能边界
- 团队多人协作冲突

---

### 7. 删除旧代码，别注释

**原则：** 不用的代码直接删，Git 能找回

**❌ 传统做法：**
```typescript
function newLogic() { }

// function oldLogic() {
//   ... 50 行旧代码
// }

// 2023-11-01: 临时注释，可能还要用
// function tempFunction() { }
```

**✅ AI-First：**
```typescript
function newLogic() { }
```

**好处：**
- AI 不会被注释掉的代码干扰
- 文件更清爽
- 需要时从 Git 历史找回

**例外：**
- 临时调试代码（当天内会删）
- 重要的技术决策说明（用普通注释）

---

### 8. 显式数据流

**原则：** props > context > 全局状态

**❌ 隐式：**
```typescript
// 深层组件突然能访问 user
function DeepComponent() {
  const user = useContext(UserContext)
  // AI：user 从哪来？得往上找 Provider
}
```

**✅ 显式：**
```typescript
function DeepComponent({ user }: { user: User }) {
  // AI：一眼看到 user 是参数传入
}
```

**好处：**
- AI 立刻知道数据来源
- 减少隐式依赖
- 容易追踪数据流

**何时用 context：**
- 数据需要跨 5 层以上组件
- 真正的"全局"数据（主题、语言）

---

### 9. 按功能分区，用注释分割

**原则：** 大文件用清晰的区块划分

**✅ 推荐格式：**
```typescript
// ============ TYPES ============
interface User { }
interface LoginDTO { }

// ============ CONSTANTS ============
const API_URL = '/api/user'

// ============ STATE ============
const userAtom = atom<User | null>(null)

// ============ API ============
async function loginAPI(data: LoginDTO) { }

// ============ LOGIC ============
function useLogin() { }

// ============ UI ============
function LoginForm() { }
function UserProfile() { }

// ============ EXPORTS ============
export { LoginForm, UserProfile, useLogin }
```

**好处：**
- AI 快速跳到对应区块
- 人类也容易浏览
- 结构清晰但不分散

**区块顺序建议：**
1. Types（依赖最少）
2. Constants
3. State
4. API
5. Logic（hooks/functions）
6. UI（依赖最多）
7. Exports

---

### 10. 运行时校验 > 单元测试

**原则：** 类型 + 断言覆盖大部分场景

**❌ 传统做法：**
```typescript
// user.ts
function createUser(data: any) {
  // 没校验
}

// user.test.ts (50 行测试)
describe('createUser', () => {
  it('should throw when email is missing', () => {})
  it('should throw when email is invalid', () => {})
})
```

**✅ AI-First：**
```typescript
function createUser(data: UserCreateDTO) {
  assert(data.email, 'Email required')
  assert(isEmail(data.email), 'Invalid email')
  assert(data.password.length >= 8, 'Password too short')
  
  // 业务逻辑
}
```

**好处：**
- 运行时立刻发现问题
- 代码即文档
- 减少测试代码量

**何时写测试：**
- 核心业务逻辑（支付、权限）
- 复杂算法
- 容易出 bug 的边界情况

**测试策略：**
- 简单 CRUD：类型 + 断言 + 人工测试
- 核心逻辑：单元测试
- 集成流程：E2E 测试

---

### 11. 优先用 AI 熟悉的方案

**原则：** 大众包 > AI 手写 > 冷门包

#### 为什么这条重要

AI 能搜文档、读源码，但：
- **浪费时间**：搜索 + 阅读 + 理解（20-60 秒/次）
- **浪费 token**：文档很长，可能要读几千 tokens
- **可能出错**：找到旧版文档、理解错 API
- **打断流程**：本来写代码，突然要学习新库

vs 用 AI 熟悉的方案：
- **直接写**：标准模式，3 秒完成
- **一次对**：不需要反复确认
- **零学习成本**：不用搜索和阅读

#### 决策流程

```
需要某功能
    ↓
能用原生 API？
    ↓ 是 → 用原生（最优）
    ↓ 否
    
AI 能 30 秒写出来（< 20 行）？
    ↓ 是 → 让 AI 写（次优）
    ↓ 否
    
有明显的大众最佳实践包？
    ↓ 是 → 装大众包（date-fns, zod）
    ↓ 否
    
多个包都差不多？
    ↓ 是 → 让 AI 写（避免选择困难 + 学习成本）
```

#### ✅ 应该装的包

**大众基础设施**（AI 训练数据里见过无数次）
```typescript
✅ react, next.js, vue, nuxt
✅ tailwindcss
✅ prisma, drizzle
```

**明显的最佳实践**
```typescript
✅ date-fns - 日期处理标准
✅ zod - 复杂类型校验
✅ jotai, zustand - 状态管理（简单）
```

**复杂的成熟方案**
```typescript
✅ next-auth - 认证很复杂
✅ tiptap - 富文本编辑器
✅ @tanstack/react-query - 服务端状态
```

#### ❌ 可以不装的包

**简单工具**（让 AI 写）
```typescript
❌ lodash.debounce → 10 行代码
❌ classnames → 3 行代码
❌ ms (时间转换) → 5 行代码
❌ validator (邮箱验证) → 1 行正则
```

**冷门/小众包**（AI 不熟悉，学习成本高）
```typescript
❌ react-use-xxx - 几十个类似包，AI 容易搞混
❌ GitHub < 1k star 的工具库
❌ 公司内部包 - AI 完全不知道
```

**没有明显最优的选择**
```typescript
❌ 10 种 loading spinner 包 → 让 AI 写 3 行 CSS
❌ 5 种 toast 库都差不多 → 选主流的或自己写
```

#### 实战对比

**场景 1：邮箱验证**

```typescript
// ❌ 装包（需要学习 API）
import { isEmail } from 'validator'
// AI 可能记混：是 isEmail 还是 validateEmail？
// 需要搜索确认（20 秒）

// ✅ AI 写（3 秒完成）
function isEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
```

**场景 2：日期格式化**

```typescript
// ✅ 简单场景：原生
date.toLocaleDateString('zh-CN')
date.toISOString().split('T')[0]

// ✅ 复杂场景（相对时间、时区）：用 date-fns
import { formatDistanceToNow, formatRelative } from 'date-fns'
// AI 对 date-fns 很熟悉，不会出错
```

**场景 3：debounce**

```typescript
// ❌ 装包
import debounce from 'lodash.debounce'
const fn = debounce(search, 300, { leading: true })
// AI 可能记不清第三个参数的结构

// ✅ AI 写
function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}
// 标准模式，AI 100% 写对
// 需要 leading edge？直接让 AI 加
```

#### 例外情况

**专业领域库**（AI 写不好）
```typescript
✅ three.js - 3D 渲染
✅ d3.js - 数据可视化
✅ pdf-lib - PDF 处理
✅ sharp - 图片处理
```

**团队协作**
```typescript
✅ 公司内部组件库
// 团队协作 > AI 效率
```

#### 省钱原理

**装冷门包的成本：**
```
你："用 some-lib 实现 X"
AI：（搜索文档：20 秒，2k tokens）
AI："这样对吗？"（不确定）
你："不对，应该是..."
AI：（再搜：20 秒，2k tokens）
AI："改了"
你："还是不对..."

总耗时：2 分钟
总 tokens：5k+
结果：可能还有 bug
```

**让 AI 写的成本：**
```
你："写个 X 功能"
AI：（标准模式，3 秒，500 tokens）
function x() { }

总耗时：10 秒
总 tokens：500
结果：一次对
```

**省 90% 时间，省 90% token**

#### 实践建议

**新项目只装这些：**
```json
{
  "dependencies": {
    "next": "latest",
    "react": "latest"
  }
}
```

**装包前停 10 秒问：**
- AI 熟悉这个包吗？（大众 vs 冷门）
- 我能 30 秒内让 AI 写出来吗？
- 这是明显的最佳实践吗？

3 个都是"否" → 别装

---

### 12. 避免魔法和隐式行为

**原则：** 所有行为显式表达，AI 能追踪数据流

**为什么 AI-First 特别需要：**
- 传统编程：人类能记住"这个装饰器做了什么"
- AI 协作：AI 看不到隐式行为，会漏改相关代码

#### ❌ 隐式副作用

```typescript
// 偷偷修改参数
function updateUser(user: User) {
  user.lastModified = Date.now()  // AI：参数被改了？
  return user
}

// 全局状态突变
let globalState = {}
function doSomething() {
  globalState.x = 1  // AI：这影响哪里？追踪不到
}
```

#### ✅ 显式表达

```typescript
// 明确返回新对象
function updateUser(user: User): User {
  return {
    ...user,
    lastModified: Date.now()
  }
}

// 状态作为参数和返回值
function doSomething(state: State): State {
  return { ...state, x: 1 }
}
```

#### ❌ 装饰器魔法

```typescript
@AutoLog        // AI：这做了什么？
@Cache(300)     // 这又做了什么？
@Retry(3)       // AI 看不到实际行为
class UserService {
  @Validate     // 这个方法被改了？
  async create(data: UserDTO) { }
}
```

**问题：**
- AI 看代码看不到装饰器的行为
- 你说"优化性能"，AI 不知道有缓存
- 你说"为什么重试了"，AI 不知道有 @Retry

#### ✅ 显式函数包装

```typescript
class UserService {
  async create(data: UserDTO) {
    // 显式校验
    validate(data)
    
    // 显式日志
    log('create user', data)
    
    // 显式缓存
    return withCache(
      () => db.user.create(data),
      { ttl: 300 }
    )
  }
}
```

**好处：**
- AI 看到完整流程
- 修改时不会漏掉相关逻辑

#### ❌ 隐式依赖注入

```typescript
// 通过全局容器注入
@Injectable()
class UserService {
  constructor(
    private repo: UserRepository,  // 从哪来？
    private logger: Logger,         // AI 不知道
    private cache: Cache
  ) {}
}
```

#### ✅ 显式传参

```typescript
// 依赖显式传入
class UserService {
  constructor(
    private repo: UserRepository,
    private logger: Logger
  ) {}
}

// 或者用函数
function createUserService(
  repo: UserRepository,
  logger: Logger
) {
  return {
    async create(data: UserDTO) {
      logger.log('create', data)
      return repo.create(data)
    }
  }
}
```

---

### 13. 文件名即功能名

**原则：** 用具体的业务名称，不用抽象的技术术语

**为什么 AI-First 需要：**
- 你说"改登录逻辑"，AI 能直接找到 `user-login.tsx`
- 如果叫 `AuthManager.tsx`，AI 要猜或者问你

#### ❌ 抽象/通用命名

```
/components/
  Container.tsx      // 什么 container？
  Wrapper.tsx        // 包装什么？
  Manager.tsx        // 管理什么？
  Helper.tsx         // 帮助什么？
  Handler.tsx        // 处理什么？
  Utils.tsx          // 什么工具？
  Common.tsx         // 什么通用逻辑？
```

**问题：**
- 你说"改用户头像显示"
- AI："是在 Container 还是 Wrapper 里？"
- 得打开多个文件找

#### ✅ 具体业务命名

```
/features/
  user-login.tsx           # 登录
  user-profile.tsx         # 个人资料
  user-avatar-upload.tsx   # 头像上传
  order-checkout.tsx       # 结账
  order-tracking.tsx       # 订单追踪
  product-search.tsx       # 商品搜索
  cart-summary.tsx         # 购物车汇总
```

**好处：**
- 你说"改头像上传"
- AI 直接找到 `user-avatar-upload.tsx`
- 零猜测

#### 命名规则

```
格式：[领域]-[动作/功能].tsx

✅ user-login.tsx
✅ order-list.tsx
✅ product-detail.tsx
✅ payment-confirm.tsx

❌ AuthManager.tsx
❌ ListContainer.tsx
❌ DetailPage.tsx
```

---

### 14. 配置集中在一个文件

**原则：** 所有配置在一处，AI 快速定位

**为什么 AI-First 需要：**
- 你说"改 API 超时时间"
- 传统：AI 要搜 config/api.ts、.env、constants/ 等多处
- AI-First：AI 知道在 config.ts

#### ❌ 配置分散

```
.env
.env.local
.env.development
.env.production
config/api.ts
config/features.ts
config/app.ts
constants/index.ts
utils/constants.ts
```

**问题：**
- AI："API_URL 在哪定义的？"
- 要搜索多个文件
- 容易漏改

#### ✅ 集中配置

```typescript
// config.ts
export const CONFIG = {
  api: {
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
    timeout: 5000,
    retries: 3
  },
  
  features: {
    enableBeta: process.env.NEXT_PUBLIC_BETA === 'true',
    maxUploadSize: 10 * 1024 * 1024,
    enableAnalytics: true
  },
  
  app: {
    name: 'My App',
    version: '1.0.0',
    supportEmail: 'support@example.com'
  },
  
  ui: {
    pageSize: 20,
    toastDuration: 3000
  }
} as const

// 使用
import { CONFIG } from './config'
fetch(CONFIG.api.baseURL, { timeout: CONFIG.api.timeout })
```

**好处：**
- AI 知道所有配置在一个文件
- 修改配置不用搜索
- 类型提示完整

---

### 15. 优先函数，减少 Class

**原则：** 简单场景用函数，复杂才用 Class

**为什么 AI-First 偏好函数：**
- 函数：输入 → 输出，清晰直接
- Class：需要理解 this、继承、生命周期

#### ❌ 过度使用 Class

```typescript
class Calculator {
  private result: number = 0
  
  add(n: number): Calculator {
    this.result += n
    return this
  }
  
  multiply(n: number): Calculator {
    this.result *= n
    return this
  }
  
  getResult(): number {
    return this.result
  }
}

// 使用
const calc = new Calculator()
calc.add(5).multiply(3).getResult()
```

**问题：**
- AI 要理解状态如何变化
- 方法调用顺序很重要
- 难追踪

#### ✅ 简单函数

```typescript
function add(a: number, b: number): number {
  return a + b
}

function multiply(a: number, b: number): number {
  return a * b
}

// 使用
const result = multiply(add(0, 5), 3)
```

**好处：**
- 输入输出清晰
- 无副作用
- AI 容易理解

#### 何时用 Class

```typescript
// ✅ 需要状态管理时
class WebSocketClient {
  private ws: WebSocket
  private listeners: Set<Function>
  
  connect() { }
  disconnect() { }
  send(msg: string) { }
}

// ✅ React 组件（虽然现在用 hooks 更多）
class ErrorBoundary extends React.Component { }

// ✅ 需要继承的场景
class CustomError extends Error { }
```

---

### 16. 环境差异显式化

**原则：** 用常量代替魔法字符串

**为什么 AI-First 需要：**
- `if (process.env.NODE_ENV === 'production')` 散落各处，AI 难搜索
- 用 `if (IS_PROD)` AI 能快速找到所有环境相关代码

#### ❌ 直接判断

```typescript
// 散落在各处
if (process.env.NODE_ENV === 'production') {
  // ...
}

if (process.env.NODE_ENV === 'development') {
  console.log('debug')
}

const apiUrl = process.env.NODE_ENV === 'production' 
  ? 'https://api.prod.com'
  : 'http://localhost:3000'
```

**问题：**
- 重复的魔法字符串
- AI 搜索不便
- 容易拼写错误

#### ✅ 常量化

```typescript
// config.ts
export const IS_DEV = process.env.NODE_ENV === 'development'
export const IS_PROD = process.env.NODE_ENV === 'production'
export const IS_TEST = process.env.NODE_ENV === 'test'

// 使用
if (IS_PROD) {
  enableAnalytics()
}

if (IS_DEV) {
  console.log('debug info')
}

const API_URL = IS_PROD 
  ? 'https://api.prod.com' 
  : 'http://localhost:3000'
```

**好处：**
- AI 搜索 `IS_PROD` 找到所有环境相关代码
- 一处修改，处处生效
- 类型安全

---

## 🎯 实践指南

### 新项目起步

**第一天：**
```
project/
  ├── app.tsx        # 入口 + 路由
  └── main.css
```

**功能增加时：**
```
project/
  ├── app.tsx
  ├── user.tsx       # 第一个功能模块
  └── main.css
```

**继续增长：**
```
project/
  ├── app.tsx
  ├── user.tsx
  ├── todo.tsx
  ├── order.tsx
  ├── shared.tsx     # 复用 ≥ 3 次的才放这
  └── main.css
```

**真的大了：**
```
project/
  ├── app.tsx
  ├── features/
  │   ├── user-auth.tsx
  │   ├── user-profile.tsx
  │   ├── todo-list.tsx
  │   └── order-*.tsx
  ├── shared/
  │   ├── types.ts
  │   └── utils.ts
  └── main.css
```

### 老项目重构

**不要一次性全改！**

**策略 1：新功能用新规范**
- 老代码保持原样
- 新加的功能按 AI-First 写
- 逐步过渡

**策略 2：重构高频修改的模块**
- 找出经常改的功能
- 优先重构这些
- 降低协作成本

**策略 3：合并碎片文件**
```bash
# Before
/features/user/
  types.ts (10 行)
  api.ts (20 行)
  hooks.ts (30 行)

# After
/features/
  user.ts (60 行)
```

### 团队协作

**个人项目：** 激进使用所有规则

**2-3 人小团队：** 适度使用
- 保持功能内聚
- 减少过度拆分
- 快速迭代

**大团队（> 5 人）：** 谨慎使用
- 可能需要更多模块化（避免冲突）
- 保留部分传统结构
- 核心是"减少 AI 跳转"，而非"所有代码在一起"

---

## ✅ 自查清单

### 结构检查

- [ ] 目录深度 ≤ 3 层
- [ ] 按功能命名，不按技术分类
- [ ] 单个功能的相关代码在一起
- [ ] 没有只有几行的碎片文件

### 依赖检查

- [ ] 类型定义在使用处附近
- [ ] 没有被 20+ 文件引用的"超级工具类"
- [ ] import 语句 < 10 个/文件
- [ ] 能看到函数调用，就能看到函数定义

### 代码检查

- [ ] 没有大量注释掉的旧代码
- [ ] 配置项都是真正需要配置的
- [ ] 简单逻辑有适度重复（< 3 次）
- [ ] 数据流向清晰可见

### AI 协作检查

**金标准测试：** 让 AI 做这些任务时是否顺畅

- [ ] "给 X 功能加个字段" → AI 能一次改对
- [ ] "修改 Y 的逻辑" → AI 不用问"在哪个文件"
- [ ] "重构 Z 功能" → AI 不会漏改相关代码
- [ ] "加个新功能" → AI 知道该放在哪

---

## 🚫 反模式警示

### 过度分层
```
不要：/domain/entities/repositories/services/controllers
宁可：/features/user.ts
```

### 过度抽象
```typescript
不要：AbstractFactoryServiceProvider
宁可：就写个普通函数
```

### 过度配置
```typescript
不要：config.json + config.dev.json + config.prod.json
宁可：代码里写 const API_URL = process.env.NODE_ENV === 'prod' ? 'X' : 'Y'
```

### 过早优化
```typescript
不要：第一次就抽成复用函数
宁可：复制两次，第三次再抽
```

---

## 🤔 何时不适用

### 这套规范不适合：

1. **大型企业级项目**
   - 严格的架构要求
   - 多团队协作
   - 长期维护（10 年+）

2. **高度模块化的库/框架**
   - 需要清晰的 API 边界
   - 给他人使用

3. **有严格编码规范的团队**
   - 已有成熟实践
   - 改变成本高

### 这套规范适合：

1. **个人项目**
2. **初创公司/小团队**
3. **快速原型/MVP**
4. **AI 协作为主的开发流程**
5. **现代全栈项目（Next.js/Nuxt/Remix）**

---

## 📊 效果预期

采用 AI-First 规范后，预期：

**提升：**
- ✅ AI 协作效率 ↑ 30-50%
- ✅ 功能开发速度 ↑ 20-40%
- ✅ 出错率 ↓ 30%
- ✅ 文件跳转次数 ↓ 50%

**可能的代价：**
- ⚠️ 单文件更长（人类浏览稍慢）
- ⚠️ 不符合传统"最佳实践"
- ⚠️ 团队成员需要适应

---

## 🔄 版本历史

**v1.0 (2024-12)** - 初始版本
- 提出 10 条核心规则
- 基于理论推导，待实践验证

**待补充：**
- 真实项目案例
- 数据对比
- 工具支持

---

## 💬 反馈与改进

这是一份**实验性规范**，期待你的反馈：

- 哪些规则真的有效？
- 哪些是我瞎说的？
- 遇到什么问题？
- 有什么改进建议？

---

## 📚 关于这份规范

**灵感来源：**
- 实际 AI 协作中的痛点观察
- 与开发者的讨论
- 对传统规范的反思

**不基于：**
- 某本书或论文
- 大规模实验数据
- 成熟的理论体系

**这是实验性的、待验证的想法。**

---

**开始用这套规范，记录你的体验，然后告诉我效果如何。**

如果真的有用，我们一起做工具推广。
如果不行，至少我们试过了。

---

*Built with ❤️ for the AI-First era*

