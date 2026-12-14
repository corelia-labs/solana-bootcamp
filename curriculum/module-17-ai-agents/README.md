# Module 17: AI Agents on Solana

## Kết quả đầu ra

Xây agent có thể audit: đọc state, đề xuất action, đi qua deterministic guardrails, execute, confirm và log kết quả.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md), rồi gõ theo [code-along từng bước](./code-along.md) từ project trống đến bản `final`.

1. Perception-decision-action-observation loop
2. Agent wallet patterns and spending limits
3. Onchain-aware system prompts
4. Tool selection
5. Short/long-term memory
6. State reads via MCP
7. AMM swap
8. Voting action
9. x402 payment
10. Multi-agent coordination pattern
11. Approval gate and kill switch
12. Onchain action log
13. Prompt injection and wallet-drain defense
14. Retry, fee, and slippage policy
15. End-to-end Devnet simulation

Project: [AI Agent](../../projects/ai-agent-solana/README.md). Reference: [agent guardrails](../../notes/agents.md).

## Tài liệu tham khảo

Project của module chạy mock mode. Các trang video Module 17 dẫn tới cho đường lên Devnet:

- [Agentic Payments](https://solana.com/developers/docs/payments/agentic-payments): agent trả tiền thật qua x402 hoặc MPP.
- [x402 on Solana](https://solana.com/developers/docs/payments/agentic-payments/x402): viết x402 client thật cho agent. Trang hướng dẫn x402 V2 (header `PAYMENT-SIGNATURE`); `X-PAYMENT` là header của V1.
- [Retrying Transactions](https://solana.com/developers/cookbook/transactions/retry): cách thử lại transaction cho execution adapter thật. Ví dụ trong trang dùng `@solana/web3.js`.
- [simulateTransaction](https://solana.com/developers/docs/rpc/http/simulatetransaction): tham số của bước simulate trước khi gửi.

## Điều kiện tiên quyết

Hoàn thành Module 11, 15 và 16.

## Điều hướng

Module trước: [Module 16](../module-16-mcp/README.md) · Module tiếp theo: [Module 18](../module-18-security/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
