# Checkpoint 2 — Đọc offer

## Mục tiêu state

Trang gọi được program Escrow trên Devnet và hiện danh sách offer đang mở. Đây là kết quả sau Bước 2 của code-along.

## Phần đã có

`src/Offers.tsx` tạo `Program` từ IDL, đọc mọi offer bằng `program.account.escrow.all()` và hiện 3 ô thống kê cùng danh sách offer. `src/App.tsx` chỉ hiện `Offers` khi đã kết nối ví.

## Học viên cần làm

Tạo offer bằng `make` theo [Bước 3](../../../../curriculum/module-09-frontend/code-along.md#fe-3).

## Chạy và kiểm tra

Cần Escrow đã build và deploy lên Devnet theo [Bước 2](../../../../curriculum/module-09-frontend/code-along.md#fe-2). Đổi `~/code/bootcamp-labs/escrow` nếu project nằm chỗ khác:

```bash
cp ~/code/bootcamp-labs/escrow/target/idl/escrow.json ~/code/bootcamp-labs/escrow/target/types/escrow.ts src/idl/
pnpm install
pnpm run build
pnpm dev
```

Kết nối ví: trang hiện 3 ô **Offer đang mở**, **Của bạn**, **Ví** và khung **Chưa có offer nào đang mở.**
