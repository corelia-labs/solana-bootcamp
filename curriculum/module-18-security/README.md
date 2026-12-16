# Module 18: Security & Production Launch

## Kết quả đầu ra

Tạo security review có bằng chứng và Devnet launch package có thể tái lập.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md). Làm project theo [code-along từng bước](./code-along.md).

1. Common Solana vulnerabilities
2. Account validation
3. PDA seeds and bump
4. Reinitialization attacks
5. Duplicate accounts
6. Authority management
7. Multisig/Squads overview
8. RPC provider strategy
9. Compute budget and priority fees
10. Blockhash expiry and retry
11. User-friendly errors
12. Monitoring and logging
13. Audit preparation

## Sản phẩm nộp

Hoàn thành [security checklist](../../docs/security-checklist.md) với liên kết tới constraints/tests/rationale, Devnet program ID, lệnh deploy, authority plan, retry policy, monitoring plan và known limitations.

Project: [Secure Treasury](../../projects/secure-treasury/README.md) — quỹ SOL 2-trên-3, vá từng lỗ hổng bằng test đỏ rồi xanh, kèm `SECURITY.md` mẫu.

Code exercise: [Solana Security CTF](../../exercises/security-ctf/README.md).

## Tài liệu tham khảo

Các trang video Module 18 dẫn tới, xếp theo bước của code-along:

- [Anchor: Account Constraints](https://www.anchor-lang.com/docs/references/account-constraints): danh sách ràng buộc account, gồm quy tắc chặn account trùng (Bước 2 và 5).
- [Anchor: Account Types](https://www.anchor-lang.com/docs/references/account-types): bảng các kiểu account (Bước 3).
- [Anchor: Program Derived Address](https://www.anchor-lang.com/docs/basics/pda): cách viết `seeds` và `bump` (Bước 4).
- [Anchor: Sealevel Attacks](https://www.anchor-lang.com/docs/references/security-exploits): các kiểu tấn công hay gặp kèm bản vá (Bước 6). Trang dẫn tiếp sang repo [sealevel-attacks](https://github.com/coral-xyz/sealevel-attacks); ví dụ trong repo có thể dùng Anchor cũ hơn baseline của khóa.
- [Production Readiness](https://solana.com/developers/docs/tools/production-readiness): checklist RPC, phí ưu tiên, retry và mục Launch Checklist (Bước 7 và 8).
- [Compute Budget](https://solana.com/developers/docs/core/fees/compute-budget): các instruction của Compute Budget Program (Bước 7).
- [Deploying Programs](https://solana.com/developers/docs/programs/deploying): lệnh đổi upgrade authority và cờ `--final` (Bước 8).
- [Squads](https://docs.squads.so/main): multisig giữ upgrade authority ở production (lesson 18.7).
- [Solana faucet](https://faucet.solana.com/) và [Solana Explorer (Devnet)](https://explorer.solana.com/?cluster=devnet): dùng ở Bước 8.

## Điều kiện tiên quyết

Hoàn thành các project thuộc track đã chọn.

## Điều hướng

Module trước: [Module 17](../module-17-ai-agents/README.md) · Module tiếp theo: [Module 19](../module-19-career/README.md) · [Capstone](../../capstones/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
