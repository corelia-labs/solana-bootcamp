# Module 6: Voting App

## Kết quả đầu ra

Thiết kế và deploy program nhiều account với time rules, quan hệ PDA và test đầy đủ.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md), rồi gõ theo [code-along từng bước](./code-along.md) từ project trống đến bản `final`.

1. Poll/candidate/vote product specification
2. Poll and Candidate state schemas
3. Poll, Candidate, and Vote Receipt PDA design
4. `initialize_poll`
5. `add_candidate`
6. `vote`
7. Before-start/after-end errors
8. Full Anchor tests
9. Devnet deploy
10. Preview frontend dùng IDL

Project: [Voting App](../../projects/voting-app/README.md).

## Điều kiện tiên quyết

Hoàn thành Module 4–5.

## Tài liệu tham khảo

- [Solana docs: PDA](https://solana.com/docs/core/pda): seeds, bump và vì sao PDA không có private key.
- [Anchor: Account Constraints](https://www.anchor-lang.com/docs/references/account-constraints): `init`, `seeds`, `bump`, `has_one`.
- [Anchor: Account Space](https://www.anchor-lang.com/docs/references/space): `InitSpace` và `#[max_len]`.
- [`Clock` trong `anchor_lang`](https://docs.rs/anchor-lang/1.2.1/anchor_lang/prelude/struct.Clock.html): field `unix_timestamp`.
- [Anchor.toml Configuration](https://www.anchor-lang.com/docs/references/anchor-toml) và [Surfpool trong Solana docs](https://solana.com/docs/tools/surfpool): local validator của `anchor test`.
- [Solana faucet](https://faucet.solana.com/) và [Explorer Devnet](https://explorer.solana.com/?cluster=devnet).

## Điều hướng

Module trước: [Module 5](../module-05-testing/README.md) · Module tiếp theo: [Module 7](../module-07-spl-token/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
