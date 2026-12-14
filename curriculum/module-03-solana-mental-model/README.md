# Module 3: Solana Mental Model

## Kết quả đầu ra

Giải thích được state và execution của Solana trước khi dựa vào Anchor macros.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md).

1. Transactions, instructions, programs, and accounts
2. Solana versus EVM
3. Account owner, lamports, data, and executable flag
4. Program account versus data account
5. System, Token, and Associated Token programs
6. Signer, writable, and read-only metas
7. Rent, space, and serialization
8. Đọc transaction thật trên Explorer
9. Giới hạn transaction và phí
10. PDA và CPI

Video chia thành 6 bài: Tổng quan và Account, Programs, Instructions, Transactions và phí, PDA và CPI, Tổng hợp Module 3. Bảng đối chiếu video với các mục trên nằm ở đầu [lessons](./lessons.md).

## Schema bắt buộc

- [Accounts](../../notes/accounts.md)
- [Transactions](../../notes/transactions.md)
- [Solana vs EVM](../../notes/solana-vs-evm.md)

## Tài liệu tham khảo

Video đọc trực tiếp các trang Core Concepts trong docs của Solana (có bản tiếng Việt):

- [Core Concepts](https://solana.com/docs/core) · [Accounts](https://solana.com/docs/core/accounts) · [Programs](https://solana.com/docs/core/programs) · [Program Deployment](https://solana.com/docs/core/programs/program-deployment)
- [Instructions](https://solana.com/docs/core/instructions) · [Transactions](https://solana.com/docs/core/transactions) · [Durable Nonces](https://solana.com/docs/core/transactions/durable-nonces) · [Fees](https://solana.com/docs/core/fees)
- [PDA](https://solana.com/docs/core/pda) · [CPI](https://solana.com/docs/core/cpi) · [Tokens](https://solana.com/docs/tokens)
- [Solana Explorer (Devnet)](https://explorer.solana.com/?cluster=devnet)

## Lab

Thiết kế counter không dùng Anchor; xác định program, data account, signer, instruction data, writable accounts, owner và allocated space.

## Điều kiện tiên quyết

Hoàn thành Module 1; không yêu cầu Anchor.

## Điều hướng

Module trước: [Module 2](../module-02-rust/README.md) · Module tiếp theo: [Module 4](../module-04-anchor/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
