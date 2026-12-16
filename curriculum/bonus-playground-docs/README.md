# Bonus: Solana Playground và docs mới

## Kết quả đầu ra

Sau hai bài bonus này, học viên có thể:

- tạo một project Anchor trong Solana Playground và đi hết bốn bước Write, Build, Deploy, Interact;
- nói được bước nào chạy trong trình duyệt, bước nào chạy trên server build, bước nào đi tới Devnet;
- dùng Playground để tách lỗi do code khỏi lỗi do toolchain trên máy;
- nêu ba giới hạn của Playground: build cần đăng nhập GitHub, bản build không kèm IDL, code nằm
  trong trình duyệt;
- tra docs mới của Solana theo ba hướng: khái niệm, viết program, RPC và CLI.

Playground là công cụ phụ. Từ Module 6, khóa vẫn tạo project trên máy và gõ code từ đầu như các
module trước. Hai bài này không có sản phẩm nộp.

## Lưu ý về thời điểm

Playground bản mới ra mắt cuối tháng 11/2026 và mang nhãn beta; giao diện có thể đổi. Mọi mô tả
dưới đây theo lần quay ngày 27/11/2026. Ghi chép khảo sát chưa tìm thấy phiên bản Anchor và Rust mà
server build dùng, nên kết quả build trên Playground không thay cho build bằng
[baseline của khóa](../../docs/setup.md).

## Bài học

1. **Solana Playground.** Trình soạn code chạy trong trình duyệt tại `playground.solana.com`, có
   rust-analyzer, terminal và trợ lý AI.
   - *Write:* starter Anchor có một instruction `initialize`; thư mục `client` và `tests` dùng biến
     `pg` có sẵn ví, kết nối và program.
   - *Build:* mã nguồn được gửi lên server build của Solana Foundation, cần đăng nhập GitHub. Server
     build này không tạo IDL (27/11/2026).
   - *Deploy:* starter tốn khoảng 0,66 SOL Devnet (27/11/2026). Ví Playground mới tạo có 0 SOL; lúc
     quay, nút Request airdrop không dùng được vì faucet qua RPC của Devnet đóng. Nhận SOL thử
     nghiệm ở faucet chính thức cho đúng địa chỉ ví Playground.
   - *Interact:* cần IDL. Build IDL trên máy rồi tải lên mới gọi được instruction từ trang.
   - *Trợ lý AI:* đọc file và lỗi build, chỉ đề xuất bản vá dạng diff; bạn bấm Apply thì code mới
     đổi. Đọc bản vá như đọc code của người khác trước khi nhận.
   - *Ví Playground:* nằm trong dữ liệu trình duyệt và tự ký giao dịch. Xóa dữ liệu trình duyệt là
     mất ví nếu chưa lưu keypair. Chỉ dùng cho Devnet; không nhập ví thật vào đây.
   - *Tutorials và Programs:* ba bài hướng dẫn (Hello Anchor, Lumberjack, Zero Copy) và mười program
     của Solana Program Library để đọc mã nguồn (27/11/2026).
   - *Mang về máy:* Export as zip, hoặc Share lên một gist trong tài khoản GitHub của bạn.
2. **Docs mới của Solana.** Docs cho developer chia theo việc muốn làm và có đường cho AI đọc.
   - *Start here và Quickstart:* năm bước chạy trên Devnet, viết bằng Solana Kit. Phần này thiên về
     client, bổ sung cho phần program của khóa; code của khóa vẫn theo code-along.
   - *How Solana works:* account, program, instruction, transaction, phí, PDA, CPI. Hợp để ôn lại
     khái niệm của Module 0, 3 và 4.
   - *Resources, nhóm Write programs:* cài đặt, Anchor, test, deploy, IDL và ví dụ.
   - *RPC:* method HTTP và WebSocket, SDK, lệnh Solana CLI.
   - *Tìm kiếm và Ask AI:* câu trả lời dẫn link tới trang nguồn và có thể sai; đối chiếu với trang
     nguồn, không nhập thông tin cá nhân.
   - *Copy page:* chép cả trang dạng Markdown để đưa cho coding agent. Xem thêm bài bonus về AI.

## Khi nào dùng cái nào

| Việc cần làm | Dùng |
| --- | --- |
| Thử nhanh một ý, đọc một program mẫu, học theo tutorial | Playground |
| Máy đang lỗi cài đặt, cần biết lỗi ở code hay ở máy | Playground, rồi xem [troubleshooting](../../docs/troubleshooting.md) |
| Project của khóa: git, test LiteSVM như Module 5, frontend, IDL | Máy của bạn |
| Quên một khái niệm như account hay PDA | Docs, mục How Solana works |
| Cú pháp Anchor, cách test, cách deploy | Docs, mục Resources, nhóm Write programs |
| Tham số của một method RPC hay một lệnh CLI | Docs, mục RPC |

## Bài thực hành (tùy chọn)

- Tạo project Anchor trong Playground, đọc `lib.rs` của starter và giải thích nó bằng kiến thức
  Module 4.
- Nếu có tài khoản GitHub và SOL Devnet: build, deploy, rồi mở program trên Explorer ở cluster Devnet.
- Export project thành file zip và mở trên máy.

Việc đăng nhập GitHub và tạo ví là của bạn. Không chia sẻ keypair đã lưu.

## Điều kiện tiên quyết

Hoàn thành [Module 4](../module-04-anchor/README.md) và [Module 5](../module-05-testing/README.md).
Không bắt buộc để hoàn thành khóa học.

## Tài liệu tham khảo

Các liên kết dưới đây đã mở được ngày 14/12/2026.

- [Solana Playground](https://playground.solana.com): bản beta, xem lưu ý về thời điểm ở trên.
- [Solana faucet](https://faucet.solana.com/): nhận SOL Devnet cho ví Playground.
- [Cài đặt khóa học](../../docs/setup.md) · [Xử lý lỗi cài đặt](../../docs/troubleshooting.md) · [Tài liệu tham khảo của khóa](../../docs/resources.md)

## Điều hướng

Module trước: [Module 5](../module-05-testing/README.md) · Module tiếp theo:
[Module 6](../module-06-voting/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
