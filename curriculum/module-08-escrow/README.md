# Module 8: Escrow

## Kết quả đầu ra

Triển khai token exchange nguyên tử bằng CPI, vault do program quản lý và PDA signer seeds.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md), rồi gõ theo [code-along từng bước](./code-along.md) từ project trống đến bản `final`.

1. Maker/taker flow
2. Escrow state
3. Vault PDA and ATA
4. CPI to Token Program
5. `make`
6. `take`
7. `refund`
8. PDA signer seeds
9. Security checklist
10. Test đầy đủ
11. Preview luồng frontend integration

Project: [Escrow](../../projects/escrow/README.md). Reference: [CPI](../../notes/cpi.md).

Video của module là một video dài chia 6 phần, đi theo các bước của code-along:

1. Giới thiệu Module 8 và luồng maker/taker (lesson 8.1, ôn nhanh token của Module 7)
2. Tạo project và state của một offer (Bước 0–1)
3. `make`: khóa token A vào vault (Bước 2)
4. `take`: đổi token nguyên tử (Bước 3)
5. `refund`: maker lấy lại token A (Bước 4)
6. Test bảo mật và tổng kết (Bước 5, lesson 8.9–8.11)

> **Preview:** frontend không phải điều kiện hoàn thành Module 8; Module 9 mới dạy wallet, transaction UX và refetch state.

## Điều kiện tiên quyết

Hoàn thành Module 4 và Module 7.

## Tài liệu tham khảo

Các trang docs video Module 8 dẫn tới:

- [Account Constraints](https://www.anchor-lang.com/docs/references/account-constraints) (docs Anchor): danh sách đầy đủ ràng buộc account (`token::`, `associated_token::`, `has_one`, `close`).
- [Cross Program Invocation](https://solana.com/developers/docs/core/cpi) (docs Solana): cách gọi CPI không qua Anchor.
- [CPIs with PDA Signers](https://solana.com/developers/docs/core/cpi/cpi-with-pda) (docs Solana): runtime kiểm tra chữ ký của PDA thế nào. Ví dụ Anchor trong docs viết `CpiContext::new(...).with_signer(seeds)`; khóa dùng `CpiContext::new_with_signer(...)`, bạn theo cách của khóa.
- [Custom Errors](https://www.anchor-lang.com/docs/features/errors) (docs Anchor): cách Anchor đánh số mã lỗi (6000, 2015, 2040… trong test bảo mật).

## Điều hướng

Module trước: [Module 7](../module-07-spl-token/README.md) · Module tiếp theo: [Module 9](../module-09-frontend/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
