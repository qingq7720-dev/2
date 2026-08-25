# 本仓库所有对话必须使用子代理

对本仓库里的每一次对话、每一条用户消息都生效。

- 父代理不得自己完成工作，必须用 `Task` 启动子代理。
- 每个子代理都必须设置 `model: claude-fable-5-thinking-max-fast`。
- 禁止 `inherit` 或其他模型。
- 只有用户明确说“不要用子代理”时才能跳过。

详细规则见 `.cursor/rules/always-use-subagents.mdc`。
