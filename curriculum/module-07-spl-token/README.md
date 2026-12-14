# Module 7: SPL Token Basics

## Kết quả đầu ra

Giải thích và thao tác an toàn với mint, token account, ATA và token authority.

## Bài học

Xem video, đọc [nội dung chi tiết từng lesson](./lessons.md), rồi làm bài tập: gõ theo [code-along từng bước](./code-along.md) từ project trống đến bản `final`.

Video của module gồm 6 bài. Năm bài đầu dạy token bằng docs của Solana và `spl-token` CLI trên Devnet; bài cuối ôn lại và giao lab TypeScript làm bài tập:

1. Token trên Solana: các khái niệm chính
2. Mint account, token account và ATA
3. Tạo token và mint bằng `spl-token` CLI
4. Chuyển token và burn
5. Freeze và Token-2022
6. Recap và bài tập (lab [SPL Token Basics](../../projects/token-basics/README.md))

Các lệnh CLI trong video được ghi lại ở [Thực hành bằng `spl-token` CLI](./lessons.md#thực-hành-bằng-spl-token-cli-trên-devnet-theo-video). Nội dung giáo trình chia theo 10 mục:

1. Mint account
2. Token account
3. Associated Token Account
4. Mint and freeze authorities
5. Create mint
6. Mint tokens
7. Transfer checked tokens
8. Burn tokens
9. Đọc và hiển thị balance bằng client script
10. Test every operation

Project: [SPL Token Basics](../../projects/token-basics/README.md). Reference: [SPL Token model](../../notes/spl-token.md).

> **Preview:** UI wallet và transaction UX đầy đủ được triển khai ở Module 9. Module này chỉ yêu cầu CLI/client script.

## Điều kiện tiên quyết

Hoàn thành Module 3 và Module 5.

## Tài liệu tham khảo

- [Tokens on Solana](https://solana.com/docs/tokens): docs chính thức về mint account, token account, ATA và hai token program.
- [Token Extensions](https://solana.com/docs/tokens/extensions): danh sách extension của Token-2022 (video Freeze và Token-2022).
- [SPL Token CLI](https://www.solana-program.com/docs/token): tài liệu lệnh `spl-token` (`create-token`, `create-account`, `mint`, `transfer`, `authorize`).
- [Token-2022](https://www.solana-program.com/docs/token-2022): Token-2022 khác Token Program cổ điển ở đâu.
- [Solana Explorer](https://explorer.solana.com/?cluster=devnet): xem mint, token account, Mint Authority và Freeze Authority trên Devnet.
- [Solana Faucet](https://faucet.solana.com/): xin Devnet SOL để trả phí cho các lệnh CLI.

## Điều hướng

Module trước: [Module 6](../module-06-voting/README.md) · Module tiếp theo: [Module 8](../module-08-escrow/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
