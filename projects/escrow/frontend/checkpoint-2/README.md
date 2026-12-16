# Checkpoint 2 — Đọc và tạo offer

## Mục tiêu state

Trang đọc được offer trên Devnet và tạo offer bằng `make`. Đây là kết quả sau Bước 3 của code-along.

## Phần đã có

`src/Offers.tsx` có `Program`, danh sách offer, form, hàm `make`, và hàm `run` lo trạng thái chờ, thành công, lỗi.

## Học viên cần làm

Thêm `refund` theo [Bước 4](../../../../curriculum/module-09-frontend/code-along.md#fe-4) và `take` theo [Bước 5](../../../../curriculum/module-09-frontend/code-along.md#fe-5).

## Chạy và kiểm tra

Cần Escrow đã build và deploy lên Devnet, và 2 mint thử theo [Bước 2](../../../../curriculum/module-09-frontend/code-along.md#fe-2). Đổi `~/code/bootcamp-labs/escrow` nếu project nằm chỗ khác:

```bash
cp ~/code/bootcamp-labs/escrow/target/idl/escrow.json ~/code/bootcamp-labs/escrow/target/types/escrow.ts src/idl/
pnpm install
pnpm run build
pnpm dev
```

Nhập số lượng 0 thì thấy lỗi của program. Nhập đúng thì offer mới hiện trong danh sách và có link Explorer.
