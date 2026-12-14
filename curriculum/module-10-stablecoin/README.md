# Module 10: Stablecoin Lite

## Kết quả đầu ra

Xây protocol token giáo dục với role rõ ràng và emergency controls.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md), rồi gõ theo [code-along từng bước](./code-along.md) từ project trống đến bản `final`.

1. Admin/config mental model
2. Config account
3. Minter allowance
4. Pause/unpause
5. Authorized mint
6. Burn
7. Freeze/force-transfer concept and risk
8. Token-2022 extension overview
9. Test đầy đủ
10. Thiết kế admin client

Project: [Stablecoin Lite](../../projects/stablecoin-lite/README.md). Đây không phải hạ tầng stablecoin production.

## Tài liệu tham khảo

Các trang docs video Module 10 dẫn tới:

- [Create a Token Mint](https://www.anchor-lang.com/docs/tokens/basics/create-mint) (docs Anchor): tạo mint trong program. Trang này dùng `init` với `mint::authority`, `mint::decimals`; code-along tạo mint bằng hai CPI tay trong handler.
- [Account Constraints](https://www.anchor-lang.com/docs/references/account-constraints) (docs Anchor): `has_one`, `seeds`, `init_if_needed`.
- [Custom Errors](https://www.anchor-lang.com/docs/features/errors) (docs Anchor): `#[error_code]`, `require!`, mã lỗi từ 6000.
- [CPIs with PDA Signers](https://solana.com/developers/docs/core/cpi/cpi-with-pda) (docs Solana): Config PDA ký CPI `mint_to_checked`. Ví dụ trong docs viết `CpiContext::new(...).with_signer(seeds)`; code-along dùng `CpiContext::new_with_signer(...)`.
- [Extension Guide](https://www.solana-program.com/docs/token-2022/extensions) (docs Token-2022) và [Extensions](https://www.anchor-lang.com/docs/tokens/extensions) (docs Anchor): extension của Token-2022.

## Điều kiện tiên quyết

Hoàn thành Module 7–9.

## Điều hướng

Module trước: [Module 9](../module-09-frontend/README.md) · Module tiếp theo: [Module 11](../module-11-amm/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
