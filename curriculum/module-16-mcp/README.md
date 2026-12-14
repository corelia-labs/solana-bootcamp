# Module 16: Model Context Protocol

## Kết quả đầu ra

Cung cấp Solana read và write có giới hạn qua MCP server có cấu trúc.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md), rồi gõ theo [code-along từng bước](./code-along.md) từ thư mục trống đến bản `final`.

1. Host, client, server, tool, resource, and prompt
2. stdio, SSE, and HTTP transports
3. Tool JSON Schema
4. `get_account_balance`
5. `get_token_holdings`
6. signer-gated `send_sol`
7. allowlisted `call_program`
8. Onchain state resources
9. Reusable prompts
10. Read/write authentication boundary
11. Rate and cost controls
12. Remote deployment
13. Mock-client tests

Project: [MCP Solana Server](../../projects/mcp-solana-server/README.md). Reference: [MCP architecture](../../notes/mcp.md).

## Tài liệu tham khảo

Các trang video Module 16 dẫn tới, xếp theo thứ tự xuất hiện:

- [Build with AI agents](https://solana.com/developers/docs/intro/coding-with-agents): MCP server có sẵn của Solana cho coding agent.
- [Solana RPC HTTP Methods](https://solana.com/developers/docs/rpc/http): danh sách RPC method thật đứng sau `RpcPort`.
- [getTokenAccountsByOwner](https://solana.com/developers/docs/rpc/http/gettokenaccountsbyowner): bản RPC thật của `get_token_holdings`.
- [Transaction Confirmation & Expiration](https://solana.com/developers/cookbook/transactions/confirmation): transaction thật có thể hết hạn trước khi confirm.
- [simulateTransaction](https://solana.com/developers/docs/rpc/http/simulatetransaction): simulation thật nhận gì và trả gì.
- [How to Send SOL](https://solana.com/developers/cookbook/transactions/send-sol): gửi SOL bằng client TypeScript. Trang mở mặc định ở tab Kit; các module trước của khóa dùng `@solana/web3.js` 1.x, ứng với tab "Web3.js (legacy)".

Công cụ dùng trong code-along:

- [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro): tài liệu của giao thức.
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk): package `@modelcontextprotocol/sdk`.
- [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector): công cụ thử server ở Bước 4.

## Điều kiện tiên quyết

Hoàn thành Module 3 và Module 5.

## Điều hướng

Module trước: [Module 15](../module-15-x402/README.md) · Module tiếp theo: [Module 17](../module-17-ai-agents/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
