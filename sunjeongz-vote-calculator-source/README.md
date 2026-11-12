# sunjeongz · DailyDuck Vote Calculator

成灿 × 元彬的 DailyDuck 投票计算器，支持中文 / English。

- 在总投票数最多的前提下，计算最少投票次数和逐笔方案。
- 对比每次 all in 的累计票数，显示本方案多投多少票。
- 统一密码入口；每次重新打开或刷新都需输入。
- 支持复制方案、分享链接、打印及保存单文件离线版。

## 本地运行 / Run locally

需要 Node.js 20 或更新版本。无需安装第三方依赖。

```sh
npm run build
npm test
npm run dev
```

打开 http://127.0.0.1:4173/ 。构建后的 `dist/index.html` 已嵌入照片和脚本，可以直接用浏览器打开或部署到静态托管服务。

## 文件 / Files

| 文件 | 用途 |
| --- | --- |
| `template.html` | 页面布局、样式及密码入口 |
| `core.js` | 整数计算、最优投法和 all in 基准 |
| `ui.js` | 中英翻译、展示、复制及分享 |
| `password-hashes.json` | 可用密码的 SHA-256 摘要 |
| `assets/` | 页面使用的两张照片 |
| `build.mjs` | 生成独立 HTML 文件 |
| `test.mjs`、`auth-test.mjs` | 计算与密码验证检查 |

修改页面、脚本或密码配置后，运行 `npm run build`。可用 Node.js 的 `crypto.createHash('sha256')` 生成新密码的摘要，再更新 `password-hashes.json`。密码列表不显示在页面上。

This is a browser-side shared-password entry screen, not server-side authentication. No accounts or personal voting data are stored. Photos are supplied by the project owner.

## 计算规则 / Rules

每次至少投 1 票；单笔投出不少于 100 票时，返还该笔票数的 10%，向下取整。返票到账后可继续投，并享受同样返还；没有单笔上限。

Each action casts at least 1 vote. Casting 100 or more earns a 10% rebate, rounded down. Rebates can be voted again and earn the same rebate. No per-action upper limit is assumed.

测试逐笔枚举 0～6000 票的所有合法选择，并核对大整数、返票门槛、次数变化边界、all in 对比及可用密码。
