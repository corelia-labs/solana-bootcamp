# Nội dung bài học — Module 9

## 9.0 Luồng dữ liệu

`Nút bấm → Program (từ IDL) → ví ký → RPC gửi → mạng xác nhận → đọc lại account → màn hình`.

Nhiều lỗi frontend blockchain đến từ việc làm sai thứ tự này. Ví dụ: xóa offer khỏi màn hình ngay khi người dùng bấm, trong khi giao dịch chưa thành công. Trang của module luôn đọc lại dữ liệu sau khi mạng xác nhận.

## 9.1 Công cụ của trang web

- **HTML** là khung, **CSS** là cách trình bày, **JavaScript** là phản ứng khi người dùng bấm.
- **React** vẽ giao diện theo dữ liệu. Component là một hàm viết hoa, trả về thứ cần vẽ. State là dữ liệu của component; state đổi thì React vẽ lại. Ở đây state chính là danh sách offer.
- **TypeScript** thêm kiểu cho giá trị. `anchor build` sinh kiểu từ struct Rust: struct → IDL → kiểu TypeScript, nên gõ sai tên field là thấy lỗi ngay. Số `u64` của Rust thành `BN`. Kiểu chỉ có lúc viết code, không còn khi chạy.
- **Vite** là dev server lúc viết code (`pnpm dev`) và công cụ đóng gói khi xong (`pnpm run build`).
- **Tailwind CSS** là bộ class dựng sẵn, mỗi class làm một việc, viết ngay trong JSX.

AI viết code hộ được, nhưng bạn vẫn cần đọc hiểu: trang này đưa giao dịch cho người dùng ký.

## 9.2 Kết nối ví

Phantom là extension chạy tách riêng với trang web. Private key được mã hóa và cất trong bộ nhớ của Phantom, trang không đọc được. SOL và token nằm trên blockchain, không nằm trong Phantom. Phantom gắn vào trang một "cổng" (provider) để trang gửi yêu cầu.

Có 2 bước:

1. **Kết nối:** trang xin phép, người dùng đồng ý, trang nhận được địa chỉ ví. Lúc này trang chưa chuyển được gì.
2. **Ký:** trang soạn giao dịch và đưa cho Phantom, người dùng xem và duyệt, Phantom ký bên trong nó rồi chỉ trả chữ ký ra ngoài.

Trên điện thoại, Phantom là một app riêng nên Chrome không thấy cổng ví. Có 2 cách:

| Cách | Chạy ở đâu |
| --- | --- |
| [Mobile Wallet Adapter](https://docs.solanamobile.com/mobile-wallet-adapter/web-apps): chuyển qua lại giữa trình duyệt và app ví | Chrome trên Android, không có trên iPhone |
| Mở trang bằng trình duyệt nằm trong app Phantom | Android và iPhone |

Trong code, Wallet Adapter lo phần nói chuyện với ví. `ConnectionProvider` giữ kết nối, `WalletProvider` giữ ví, `WalletModalProvider` mở bảng chọn. Component bên trong lấy ra bằng `useConnection` và `useAnchorWallet`.

## 9.3 IDL và đọc offer

IDL cho biết program có instruction nào và account nào. `AnchorProvider` gộp kết nối với ví. IDL cộng provider thành `Program`, và cả trang chỉ dùng 2 cách gọi:

- `program.account.escrow.all()` để đọc;
- `program.methods.<tên>(…)` để gửi giao dịch.

Program ID nằm trong IDL, nên IDL phải là bản của đúng program đã deploy lên mạng mà trang đang đọc. Số lượng trên chain là đơn vị nhỏ nhất, phải chia theo decimals của mint trước khi hiện.

## 9.4 Gửi giao dịch

Một lần bấm đi qua 4 bước: ví ký, RPC gửi, mạng xác nhận, trang đọc lại danh sách. `.rpc()` của Anchor lo 3 bước đầu và chỉ trả về signature khi giao dịch đạt mức `commitment` đã chọn (`confirmed`).

Trang cần cho người dùng thấy 3 trạng thái: đang chờ, thành công, lỗi. Khóa nút trong lúc chờ để không gửi 2 lần. Lỗi từ program (như số lượng bằng 0) hiện nguyên dòng chữ viết trong `#[msg(…)]`. Link Explorer phải có `?cluster=devnet`, thiếu nó thì Explorer tìm trên Mainnet.

Không tự động gửi lại một giao dịch chuyển token khi chưa biết lần trước đã thành công hay chưa.

## 9.5 Hoàn lại và nhận offer

`refund` và `take` dùng chung hàm `run` với `make`. Khác nhau ở account:

- `refund` chỉ cần maker và token account A của maker.
- `take` có 2 người và 2 loại token. Người nhận có thể chưa có token account A, maker có thể chưa có token account B, nên trang gắn thêm 2 instruction `createAssociatedTokenAccountIdempotent` chạy trước. Tất cả nằm chung một giao dịch: hoặc xong hết, hoặc không có gì xảy ra.

Trang chỉ hiện nút hoàn lại cho maker, nhưng đó là giao diện. Người chặn thật là program, như đã test ở Module 8.

## Làm thêm

Những phần video không làm, nên thử khi đã chạy xong:

- Bắt lỗi của `load()` và báo lên màn hình khi RPC không trả lời.
- Đọc `decimals` của từng mint thay cho hằng số `UNIT`.
- Đọc lại danh sách định kỳ, để thấy offer của người khác mà không phải tải lại trang.
- Lọc offer theo maker bằng filter của `all()` thay vì đọc tất cả.
- Dịch các lỗi thường gặp (từ chối ký, thiếu SOL, thiếu token) thành câu dễ hiểu.

## Hoàn thành module khi

- Trang kết nối được Phantom trên Devnet và hiện đúng Program ID của bạn.
- Nhập số lượng 0 thì thấy lỗi của program.
- Tạo offer, hoàn lại, rồi tạo lại và nhận bằng ví thứ 2; số dư khớp 100 token A và 2,5 token B.
- Có link Explorer Devnet của cả 3 loại giao dịch.
- Tải lại trang, danh sách vẫn đúng với dữ liệu trên chain.
