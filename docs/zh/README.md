# Recall Warrant Printer

> **Verify 1 recall notice before printing shelf hold labels in 60 seconds.**

Recall Warrant Printer 是一个仓库召回工作台。它不会只给召回通知写摘要，而是把 Gemini 提取、Elastic MCP 证据、确定性校验和 HOLD 标签串成一个可复查的操作流程。

## 核心流程

1. 仓库负责人打开线上 Worker。
2. 点击 **Issue hold warrant** 进入工作台。
3. Gemini 提取风险字段并生成证据查询计划。
4. Elastic MCP 返回 evidence packet、query hash 和 affected count。
5. Validator 检查 SKU、lot、packet、hash。
6. 校验通过后才出现 shelf hold packet。
7. 门店经理通过移动端 proof route 复查同一个 hold ID。

## 为什么适合这个 hackathon

- 它不是聊天机器人，屏幕上会改变 print permission。
- Elastic MCP 不是装饰，移除它以后标签不能打印。
- Gemini 负责提取和规划，但不会直接拥有打印权限。
- Cloudflare Workers 上已经有公开可访问的线上地址。

Live URL: https://recall-warrant-printer.veithly.workers.dev

