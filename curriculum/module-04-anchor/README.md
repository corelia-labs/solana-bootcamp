# Module 4: Anchor Fundamentals

## Kết quả đầu ra

Xây và deploy PDA Counter theo từng user, đồng thời giải thích được mọi Anchor abstraction đã dùng.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md).

1. Anchor workspace and `Anchor.toml`
2. `#[program]` and instruction handlers
3. `#[account]` state structs
4. `#[derive(Accounts)]` contexts
5. `init`, `mut`, `payer`, and `space`
6. PDA seeds, bump, and deterministic addresses
7. `Signer`, `Program<System>`, and `Account<T>`
8. `require!` and `#[error_code]`
9. IDL and client contract
10. Build, test và deploy Devnet

## Project

[PDA Counter](../../projects/pda-counter/README.md): initialize, increment, decrement, reset, full Anchor tests. Reference: [PDA note](../../notes/pda.md).

## Điều kiện tiên quyết

Hoàn thành Module 2–3.

## Video và lesson

Video Module 4 là một buổi code-along liền mạch, chia thành 6 phần theo nội dung trên màn hình chứ không theo 10 lesson ở trên: (1) `anchor init`, account `Counter` và `Initialize`; (2) `Signer`, System Program, `init`/`payer`/`space`, seeds và bump; (3) `increment`, `decrement`, `UpdateCounter`, `has_one`, `#[error_code]`; (4) test TypeScript và `anchor test`; (5) Devnet: deploy, IDL, test `--skip-deploy`, Explorer; (6) tổng hợp module. Phần 6 bù các ý lúc code chưa nói: lesson 4.1, 4.5, 4.7, 4.8 và 4.9.

## Tài liệu tham khảo

- [Anchor: Program Structure](https://www.anchor-lang.com/docs/basics/program-structure): `#[program]`, `#[derive(Accounts)]`, `#[account]`, discriminator.
- [Anchor: Account Space](https://www.anchor-lang.com/docs/references/space): bảng kích thước kiểu dữ liệu và `InitSpace`.
- [Anchor: Account Types](https://www.anchor-lang.com/docs/references/account-types) và [Account Constraints](https://www.anchor-lang.com/docs/references/account-constraints): `Signer`, `Account`, `Program`, `UncheckedAccount`, `init`, `seeds`, `bump`, `has_one`.
- [Anchor: Program Derived Address](https://www.anchor-lang.com/docs/basics/pda) và [Solana docs: PDA](https://solana.com/docs/core/pda): seeds và bump.
- [Anchor: Custom Errors](https://www.anchor-lang.com/docs/features/errors): `#[error_code]`, `require!`.
- [Anchor: Program IDL File](https://www.anchor-lang.com/docs/basics/idl).

## Điều hướng

Module trước: [Module 3](../module-03-solana-mental-model/README.md) · Module tiếp theo: [Module 5](../module-05-testing/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
