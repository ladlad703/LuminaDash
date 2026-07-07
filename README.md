# LuminaDash 流光大屏

LuminaDash 是一个基于 **Vite 5 + Vue 3 + TypeScript + ECharts 5** 的深色流光科技风数据大屏示例项目。项目严格模块化，支持 Mock/API 数据源无缝切换，内置 Pinia 状态管理、统一日志、单元测试、E2E 测试与代码质量门禁。

## 技术栈

- 构建：Vite 5+
- 框架：Vue 3，`<script setup lang="ts">`
- 语言：TypeScript，`strict: true`
- 可视化：ECharts 5 + `vue-echarts`
- 状态管理：Pinia
- 大屏适配：`autofit.js`
- 测试：Vitest + @vue/test-utils + @testing-library/vue + Playwright
- 日志：`src/core/logger`
- 代码质量：ESLint + Prettier + Stylelint + husky + lint-staged + commitlint
- 包管理：npm

## 快速开始

```bash
npm install
npm run dev
```

浏览器会自动打开：

```text
http://localhost:5173
```

## 常用命令

```bash
npm run dev          # 本地开发，vite.config.ts 已设置 server.open: true
npm run build        # 类型检查 + 生产构建
npm run preview      # 预览生产构建
npm run lint         # ESLint + Stylelint
npm run format       # Prettier 格式化
npm run test         # Vitest + 覆盖率
npm run test:e2e     # Playwright E2E
npm run typecheck    # vue-tsc 类型检查
```

## 数据源切换

开发环境默认使用 Mock：

```env
VITE_DATA_SOURCE=mock
```

生产环境默认使用 API：

```env
VITE_DATA_SOURCE=api
VITE_API_BASE_URL=https://api.example.com/dashboard
```

业务层和 Pinia Store 只依赖 `DashboardDataSource` 接口，不关心底层数据来自 Mock 还是真实 API。切换时只需修改 `.env.*` 中的 `VITE_DATA_SOURCE`。

## 目录结构

```text
LuminaDash/
├─ index.html
├─ package.json
├─ vite.config.ts
├─ tsconfig.json
├─ .eslintrc.cjs
├─ .prettierrc
├─ .stylelintrc.cjs
├─ commitlint.config.cjs
├─ .env.development
├─ .env.production
├─ src/
│  ├─ main.ts
│  ├─ App.vue
│  ├─ core/
│  ├─ services/
│  ├─ mock/
│  ├─ stores/
│  ├─ modules/
│  ├─ styles/
│  └─ tests/
└─ README.md
```

## 已实现能力

- 顶部标题栏「流光大屏 LuminaDash」与实时时钟
- KPI 指标卡 ×4，带数字滚动动画
- 折线图、柱状图、环形图、仪表盘、区域散点/热力图
- 深色背景、霓虹描边、呼吸灯、流光边框、星空漂移动效
- Pinia Store 统一调度数据源
- `MockDataSource` / `ApiDataSource` 工厂切换
- `core/logger` 统一日志出口，禁止业务代码裸用 `console.*`
- Vitest 单测与 Playwright E2E 脚本
- ESLint、Prettier、Stylelint、husky、lint-staged、commitlint 质量门禁

## API 接口约定

当 `VITE_DATA_SOURCE=api` 时，`ApiDataSource` 会请求以下接口：

```text
GET /kpis
GET /trend
GET /category
GET /share
GET /realtime
GET /regions
```

返回结构请参考 `src/services/datasource/types.ts`。
