# Escrow Frontend

Project của Module 9: trang web gọi program [Escrow](../README.md) của Module 8 trên Devnet. Viết bằng React, Vite, Tailwind CSS, Wallet Adapter và thư viện TypeScript của Anchor.

![Frontend flow](../../../notes/images/frontend-flow.png)

- [Final](./final/README.md)

Project này chỉ có bản `final` để đối chiếu. [Code-along Module 9](../../../curriculum/module-09-frontend/code-along.md) dựng nó từ thư mục trống, theo docs chính thức của từng công cụ.

## Gọi program

| Việc | Lệnh |
| --- | --- |
| Đọc offer | `program.account.escrow.all()` |
| Tạo offer | `program.methods.make(seed, offered, wanted)` |
| Hoàn lại | `program.methods.refund()` |
| Nhận offer | `program.methods.take()`, kèm 2 instruction tạo token account nếu chưa có |

Sau mỗi giao dịch, trang chờ mạng xác nhận rồi mới đọc lại danh sách.

## PDA và threat model

Frontend không tạo PDA mới. Anchor tự tính Escrow PDA `['escrow', maker, seed]` và vault ATA từ IDL. Ẩn nút hoàn lại với người không phải maker chỉ là giao diện; quyền do program kiểm. Trang không bao giờ yêu cầu seed phrase hay private key, việc ký luôn nằm trong ví.

## Tài nguyên sơ đồ

[Mở Mermaid source](../../../notes/images/frontend-flow.mmd) để chỉnh sửa sơ đồ.
