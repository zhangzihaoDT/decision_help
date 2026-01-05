### 📱 项目概览

该项目是一个标准的微信小程序，包含以下核心部分：

1. 首页 (决策核心) ：[pages/index](file:///Users/zihao_/Documents/github/decision_help/pages/index/)
   - 场景输入：用户输入当前纠结的场景。
   - 3 张终极卡片：严格按照逻辑顺序（① → ② → ③）展示问题。
   - 逻辑引擎：实现了所有判断规则（如“能回滚 + 不会变好” → “现在就动”）。
   - 结果展示：使用绿/黄/红交通灯颜色编码展示最终建议。
2. 历史记录：[pages/logs](file:///Users/zihao_/Documents/github/decision_help/pages/logs/)
   - 本地存储：每次决策结果会自动保存在本地缓存中。
   - 列表展示：按时间倒序展示历史决策、场景及建议结果。
3. 项目配置：
   - [app.json](file:///Users/zihao_/Documents/github/decision_help/app.json)、[project.config.json](file:///Users/zihao_/Documents/github/decision_help/project.config.json) 等配置文件已就绪。

### 📂 代码结构

- [app.json](file:///Users/zihao_/Documents/github/decision_help/app.json)：小程序全局配置。
- [index.js](file:///Users/zihao_/Documents/github/decision_help/pages/index/index.js)：核心决策逻辑（包含所有状态跳转规则）。
- [index.wxml](file:///Users/zihao_/Documents/github/decision_help/pages/index/index.wxml)：卡片式 UI 结构。
- [logs.js](file:///Users/zihao_/Documents/github/decision_help/pages/logs/logs.js)：历史记录读取与清除。

### 🚀 如何运行

由于这是微信小程序代码，您需要使用 微信开发者工具 来运行：

1. 打开 微信开发者工具。
2. 选择 导入项目。
3. 选择目录：[decision_help](file:///Users/zihao_/Documents/github/decision_help)。
4. AppID 可使用测试号或您自己的 AppID。
5. 点击 编译 即可体验完整的决策流程。

您可以直接在模拟器中测试输入场景，并尝试不同的回答组合来验证 3 张卡片的跳转逻辑。
