# Final — Escrow Frontend

## Mục tiêu state

Trang web cho program Escrow của Module 8 trên Devnet: kết nối Phantom, đọc danh sách offer, tạo offer (`make`), hoàn lại (`refund`), nhận offer (`take`) và mở giao dịch trên Explorer.

## Phần đã có

| File | Nội dung |
| --- | --- |
| `src/polyfills.ts` | Thêm `Buffer` cho trình duyệt |
| `src/main.tsx` | Ba lớp provider: kết nối Devnet, ví, bảng chọn ví |
| `src/App.tsx` | Khung trang, nút ví, chỉ hiện `Offers` khi đã nối ví |
| `src/Offers.tsx` | `Program`, đọc offer, `make`, `refund`, `take`, trạng thái giao dịch |
| `src/index.css` | Màu, font và các class dùng lại, viết bằng Tailwind CSS |

## Học viên cần làm

Viết lại theo [code-along Module 9](../../../../curriculum/module-09-frontend/code-along.md), chỉ mở bản này để đối chiếu.

## Chạy và kiểm tra

Cần Escrow đã build (`anchor build`) và đã deploy lên Devnet. Từ thư mục này, chép IDL của bạn vào trước; đổi `~/code/bootcamp-labs/escrow` nếu project nằm chỗ khác:

```bash
cp ~/code/bootcamp-labs/escrow/target/idl/escrow.json ~/code/bootcamp-labs/escrow/target/types/escrow.ts src/idl/
pnpm install
pnpm run build
pnpm dev
```

Bản này không có test tự động. Kiểm tra bằng tay với 2 ví và 2 mint thử, theo [bước 3 đến 5 của code-along](../../../../curriculum/module-09-frontend/code-along.md#fe-3):

- số lượng 0 phải báo lỗi của program;
- `make` rồi `refund` thì offer biến mất và token A về lại ví;
- `make` rồi `take` bằng ví thứ 2 thì người nhận có token A, người tạo có token B.

## Giới hạn

- `UNIT` giả định cả 2 mint có 6 decimals. Mint khác decimals thì phải đọc `decimals` của mint trên chain.
- Chỉ dùng Token Program, chưa hỗ trợ mint Token-2022.
- `program.account.escrow.all()` đọc mọi offer; program có nhiều người dùng cần filter hoặc indexer.
