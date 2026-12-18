# Escrow Frontend

Project của Module 9: trang web gọi program [Escrow](../README.md) của Module 8 trên Devnet. Viết bằng React, Vite, Tailwind CSS, Wallet Adapter và thư viện TypeScript của Anchor.

![Frontend flow](../../../notes/images/frontend-flow.png)

| Trạng thái | Hết bước | Trang làm được gì |
| --- | --- | --- |
| [Starter](./starter/README.md) | 0 | Project React, Vite và Tailwind CSS trống |
| [Checkpoint 1](./checkpoint-1/README.md) | 1 | Kết nối Phantom |
| [Checkpoint 2](./checkpoint-2/README.md) | 2 | Đọc danh sách offer |
| [Checkpoint 3](./checkpoint-3/README.md) | 3 | Tạo offer |
| [Final](./final/README.md) | 5 | Hoàn lại và nhận offer |

Số bước theo [code-along Module 9](../../../curriculum/module-09-frontend/code-along.md), bài dựng project từ thư mục trống theo docs chính thức của từng công cụ. Muốn bỏ qua phần cài đặt thì bắt đầu từ `starter`; checkpoint dùng khi bị kẹt.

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
