# Module 5: Hệ thống kiểm thử Solana

## Kết quả đầu ra

Chọn và triển khai đúng tầng test cho pure logic, account constraints và transaction behavior.

## Điều kiện tiên quyết

- Hoàn thành Module 4 và chạy được PDA Counter.
- Biết derive PDA, gọi Anchor method và fetch account.
- Dùng đúng toolchain ghi trong [hướng dẫn setup](../../docs/setup.md).

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md).

1. So sánh Anchor TS, Rust unit, LiteSVM và local validator
2. Cấu trúc thư mục test tiêu chuẩn
3. Anchor integration test cơ bản
4. LiteSVM test đầu tiên
5. Account/wallet fixtures
6. Assert custom error
7. Transaction logs và debugging
8. GitHub Actions CI cơ bản

## Tài liệu thực hành

- [Project mẫu: kiểm thử PDA Counter từ Module 4](./lab/README.md)
- [Nội dung đầy đủ và code mẫu](./lessons.md)
- [Test matrix cho PDA Counter](./test-matrix.md)
- [Debug worksheet](./debug-worksheet.md)

## Code lab đang có trong repo

- [PDA Counter tests](../../projects/pda-counter/final/tests/anchor/pda-counter.ts): state transition và error cases.
- Cùng bộ test ở hai tầng còn lại: [unit test trong `state.rs`](../../projects/pda-counter/final/programs/pda-counter/src/state.rs) và [LiteSVM](../../projects/pda-counter/final/tests/litesvm/pda-counter.ts). Lệnh chạy từng tầng ở [README của `final`](../../projects/pda-counter/final/README.md).
- [Workflow CI chạy LiteSVM](../../.github/workflows/module-05-litesvm.yml).
- [Security CTF](../../exercises/security-ctf/README.md): viết regression test sau khi vá lỗ hổng.

### Preview sau Module 6

Các test dưới đây dùng domain chưa học ở thời điểm Module 5; chỉ quay lại tham khảo sau khi hoàn thành module tương ứng:

- [Voting App tests](../../projects/voting-app/final/tests/voting.ts).
- [SPL Token unit tests](../../projects/token-basics/final/tests/amounts.test.ts).
- [Escrow integration tests](../../projects/escrow/final/tests/escrow.ts).

Tham khảo thêm [chiến lược testing](../../notes/testing.md).

## Hoàn thành module khi

- điền đủ test matrix;
- chạy được test happy path và failure path (`pnpm run test:all` qua cả unit test, LiteSVM và Anchor);
- chứng minh state không đổi sau một transaction lỗi;
- biến ít nhất một bug/CTF thành regression test.

## Ghi chú cập nhật so với video

Video quay trên Anchor 0.31.1, code test nằm ở nhánh `module-05-test`. Repo hiện ở Anchor 1.2.1 và toàn bộ phần test đã nằm trong `main`:

- chỉ cần `git pull origin main`, không cần chuyển nhánh;
- file test import `@anchor-lang/core` thay cho `@coral-xyz/anchor`;
- LiteSVM cần program build riêng, `pnpm run test:litesvm` đã tự làm;
- test Anchor chạy trên `solana-test-validator` qua `pnpm run test:anchor`.

Video chia 7 phần, không trùng số với 8 lesson ở trên: tổng quan và các tầng test; Anchor test và unit test trên PDA Counter; LiteSVM; fixture và assert lỗi; đọc log trên Solscan và Relay; CI với GitHub Actions; recap cách viết test và bài tập của module.

## Tài liệu tham khảo

- [LiteSVM trong Anchor docs](https://www.anchor-lang.com/docs/testing/litesvm), [LiteSVM docs](https://www.litesvm.com/) và [repo LiteSVM](https://github.com/LiteSVM/litesvm).
- [Solscan (Devnet)](https://solscan.io/?cluster=devnet): đọc log của transaction đã gửi.
- [GitHub Actions documentation](https://docs.github.com/en/actions).
- [Anchor: Custom Errors](https://www.anchor-lang.com/docs/features/errors): số lỗi 6000 trở lên của program.

## Điều hướng

Module trước: [Module 4](../module-04-anchor/README.md) · Module tiếp theo: [Module 6](../module-06-voting/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
