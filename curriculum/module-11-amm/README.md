# Module 11: Simple AMM / Stable Swap Lite

## Kết quả đầu ra

Triển khai liquidity và swap constant-product trước khi học stable-swap math nâng cao.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md), rồi gõ theo [code-along từng bước](./code-along.md) từ project trống đến bản `final`.

1. AMM concept
2. Pool account
3. Token A/B vaults
4. LP token
5. `x * y = k`
6. Slippage limit
7. Add/remove liquidity
8. Stable-swap overview
9. Oracle overview
10. Swap tests

Project: [Simple AMM](../../projects/simple-amm/README.md).

## Tài liệu tham khảo

Các trang docs video Module 11 dẫn tới:

- [Create a Token Account](https://www.anchor-lang.com/docs/tokens/basics/create-token-account) (docs Anchor): tạo vault là ATA và token account là PDA.
- [Create a Token Mint](https://www.anchor-lang.com/docs/tokens/basics/create-mint) (docs Anchor): tạo LP mint bằng `mint::decimals`, `mint::authority`.
- [CPIs with PDA Signers](https://solana.com/developers/docs/core/cpi/cpi-with-pda) (docs Solana): Pool PDA ký `mint_to` và transfer từ vault.
- [Account Constraints](https://www.anchor-lang.com/docs/references/account-constraints) (docs Anchor): các ràng buộc `token::`, `associated_token::`, `seeds`.
- [MEV Protection](https://solana.com/developers/docs/defi/mev-protection) (docs Solana): sandwich attack và cách giảm rủi ro khi swap.
- [Best Practices](https://docs.pyth.network/pro/best-practices) (docs Pyth): kiểm tra giá cũ và khoảng tin cậy khi đọc oracle.

## Điều kiện tiên quyết

Hoàn thành Module 7–10.

## Điều hướng

Module trước: [Module 10](../module-10-stablecoin/README.md) · Module tiếp theo: [Module 12](../module-12-privacy-zk/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
