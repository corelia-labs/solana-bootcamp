# Nội dung bài học — Module 4

## 4.1 Anchor workspace

Đọc `Anchor.toml`, workspace Cargo, program crate, test client và generated IDL. Phân biệt source-controlled file với `target/` artifact.

Bạn viết và commit `Anchor.toml`, `programs/pda-counter/src/lib.rs` và `tests/`. `anchor build` sinh lại `target/deploy/pda_counter.so`, `target/idl/pda_counter.json` và `target/types/pda_counter.ts` mỗi lần build, nên không sửa tay ở đó. Riêng `target/deploy/pda_counter-keypair.json` phải giữ kín: ai có file này là deploy đè được lên đúng địa chỉ program của bạn.

## 4.2 `#[program]`

Module `#[program]` công bố instruction handlers. Handler nhận `Context<...>` và arguments đã deserialize; nó vẫn phải enforce business invariants.

Thực hành: thêm `initialize(ctx)` và log signer.

## 4.3 `#[account]`

State struct được Anchor thêm discriminator và serialization. Field order/type là layout contract; thay đổi layout ảnh hưởng account đã deploy.

Thực hành: tạo `Counter { owner: Pubkey, value: u64, bump: u8 }`.

## 4.4 `#[derive(Accounts)]`

Context struct mô tả accounts, types và validation declarative. Mỗi constraint phải trả lời “invariant nào đang được bảo vệ?”.

Thực hành: tạo `Initialize` và `UpdateCounter` contexts.

## 4.5 Init, mut, payer, space

`init` tạo account; `payer` trả lamports; `space` allocate bytes; `mut` bắt buộc nếu lamports/data đổi. Không đánh dấu writable dư thừa.

Thực hành: tính `8 + 32 + 8 + 1` bytes cho Counter.

Tổng là 49 byte: discriminator 8, `owner` 32, `value` 8, `bump` 1. `#[derive(InitSpace)]` chỉ tính phần dữ liệu (`Counter::INIT_SPACE` = 41), nên code luôn cộng thêm 8: `space = 8 + Counter::INIT_SPACE`. Rent mà `payer` bị trừ khi `init`: (49 + 128) × 6.960 = 1.231.920 lamport, khoảng 0,0012 SOL. Bảng kích thước từng kiểu: [Anchor Account Space](https://www.anchor-lang.com/docs/references/space).

## 4.6 PDA

PDA được derive từ seeds + program ID + bump, không có private key. Namespace seeds và user pubkey tạo một counter mỗi user.

Thực hành: derive cùng PDA trong Rust test và TypeScript client.

Seeds hai bên phải khớp từng byte: Rust `seeds = [b"counter", owner.key().as_ref()]`, TypeScript `[Buffer.from("counter"), owner.toBuffer()]`. Lệch một ký tự trong seed là ra địa chỉ khác. `initialize` lưu `bump` vào account, các instruction sau dùng lại bằng `bump = counter.bump`. Đọc thêm [PDA trong Solana docs](https://solana.com/docs/core/pda).

## 4.7 Anchor account types

`Signer` yêu cầu signature; `Program<System>` validate program ID; `Account<T>` validate owner/discriminator và deserialize; `UncheckedAccount` chuyển trách nhiệm validation về developer.

`mut` chỉ đặt cho account bị ghi dữ liệu hoặc bị trừ SOL: ở `Initialize`, `owner` cần `mut` vì trả rent; ở `UpdateCounter`, `owner` chỉ ký nên không có `mut`.

## 4.8 Errors

`require!` phù hợp business condition; account constraints phù hợp relationship/authority. Custom errors phải dễ hiểu và test theo code.

PDA Counter có hai lớp chặn. Constraint trong `UpdateCounter` (`seeds`, `bump = counter.bump`, `has_one = owner`) từ chối trước khi handler chạy, ví dụ khi ví khác gọi `increment` trên counter của bạn. Trong logic của `decrement`, `checked_sub(1).ok_or(CounterError::Underflow)?` giữ luật "không giảm dưới 0"; cùng luật đó viết được bằng `require!(counter.value > 0, CounterError::Underflow)`.

Thực hành: test trong video mới đi happy path. Viết thêm ba test phải thất bại và kiểm tra đúng mã lỗi: gọi `initialize` lần hai, ví khác gọi `increment`, `decrement` khi counter bằng 0. Sau đó thêm instruction `reset` dùng lại `UpdateCounter`.

## 4.9 IDL

IDL mô tả instructions, args, accounts, errors và account types cho client. IDL không thay thế PDA logic hoặc confirmation handling.

## 4.10 Build, test, deploy

Loop chuẩn: format/check → build → local test → inspect IDL/program ID → deploy Devnet → run client against correct cluster.

```bash
anchor build
anchor test
anchor keys list
anchor program deploy --provider.cluster devnet
anchor test --provider.cluster devnet --skip-deploy
```

Xem lại `[provider]` trong `Anchor.toml` để biết đang trỏ cluster nào trước khi deploy. Video gõ `anchor deploy` rồi publish IDL bằng một lệnh riêng (cách của Anchor trước 1.0); với Anchor 1.2.1 của khóa học, `anchor program deploy` tải luôn IDL lên chain. Chi tiết từng lệnh ở [Module 1 lesson 1.4 và 1.5](../module-01-orientation/lessons.md#14-deploy--upgrade-program-on-devnet). Thiếu Devnet SOL thì lấy ở [faucet chính thức](https://faucet.solana.com/); xem account Counter (PDA) và transaction trên [Explorer Devnet](https://explorer.solana.com/?cluster=devnet).

## Project

Làm [PDA Counter](../../projects/pda-counter/README.md) từ `starter` đến tests hoàn chỉnh.
