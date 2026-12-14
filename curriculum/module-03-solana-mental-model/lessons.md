# Nội dung bài học — Module 3

Video của module đi theo trang [Core Concepts trong docs của Solana](https://solana.com/docs/core) và chia bài khác với các mục dưới đây. Bảng này cho biết mỗi bài video ứng với mục nào:

| Video | Nội dung | Mục trong tài liệu này | Docs Solana |
| --- | --- | --- | --- |
| 3.1 Tổng quan và Account (00:00) | Năm field của account, executable, owner, rent | 3.3, 3.7 | [Accounts](https://solana.com/docs/core/accounts) |
| 3.2 Programs (04:02) | Program account, deploy/upgrade/close, core programs, precompile, syscall | 3.4, 3.5 | [Programs](https://solana.com/docs/core/programs), [Program Deployment](https://solana.com/docs/core/programs/program-deployment) |
| 3.3 Instructions (08:58) | Program ID, accounts, data; AccountMeta | 3.1, 3.6 | [Instructions](https://solana.com/docs/core/instructions) |
| 3.4 Transactions và phí (11:21) | Atomic, giới hạn kích thước, blockhash, durable nonce, base fee và priority fee | 3.1, 3.9 | [Transactions](https://solana.com/docs/core/transactions), [Durable Nonces](https://solana.com/docs/core/transactions/durable-nonces), [Fees](https://solana.com/docs/core/fees) |
| 3.5 PDA và CPI (17:50) | PDA, seeds, `invoke` và `invoke_signed` | 3.10 | [PDA](https://solana.com/docs/core/pda), [CPI](https://solana.com/docs/core/cpi) |
| 3.6 Tổng hợp Module 3 (22:56) | Solana khác EVM, signer/writable, space, ký quỹ, Token Program và ATA | 3.2, 3.5, 3.6, 3.7, 3.8 | [Tokens](https://solana.com/docs/tokens) |

Video có ba thẻ đính chính trên màn hình; tài liệu này ghi theo nội dung đã đính chính:

- **3.4:** các instruction trong một transaction chạy lần lượt theo thứ tự, không chạy song song. Solana chạy song song các transaction không ghi vào cùng account.
- **3.4:** Compute Budget Program không dùng để "lấy dữ liệu tính fee"; transaction gửi kèm instruction `SetComputeUnitLimit` và `SetComputeUnitPrice` để đặt phí.
- **3.5:** `invoke_signed` dùng khi PDA của program phải ký lời gọi (ví dụ PDA chuyển SOL hay token), không phải cứ "làm việc với dữ liệu trên PDA"; program ghi vào PDA của chính nó thì không cần CPI. Giới hạn 5 là độ sâu stack tính cả instruction gốc, tức A → B → C → D → E là 4 lần CPI.

## 3.1 Transaction, instruction và account

Transaction là envelope có chữ ký chứa một hoặc nhiều instructions. Mỗi instruction gồm program ID, account metas và instruction data. Runtime kiểm tra signature, khóa writable accounts và thực thi atomic: các instruction chạy lần lượt theo thứ tự, một instruction lỗi thì cả transaction bị hoàn tác nhưng phí vẫn bị trừ.

Thực hành: phân rã một transaction theo [transaction schema](../../notes/transactions.md).

## 3.2 Solana khác EVM

Solana program thường stateless; dữ liệu nằm trong accounts được truyền vào. Client phải khai báo trước read/write set, tạo cơ hội thực thi song song. Ví dụ Counter: trên EVM, contract giữ cả hàm `increment()` lẫn biến `count`; trên Solana, program Counter chỉ có code, con số nằm trong một account riêng có owner là program Counter, nên một program phục vụ được counter của nhiều người.

Thực hành: chuyển một contract counter kiểu EVM thành danh sách program + data accounts + instruction inputs.

## 3.3 Account schema

Mỗi account có public key, owner program, lamports, data bytes và executable flag. Owner program mới được sửa data hoặc debit lamports. Ví cũng là một account (không executable, owner là System Program). Trên Explorer, account của program có executable bật và trỏ tới một account dữ liệu chứa code đã biên dịch.

Thực hành: đọc một account trên Explorer/RPC và xác định năm field này.

## 3.4 Program account và data account

Program account chứa executable code; data account chứa serialized application state. Program ID không phải nơi lưu từng poll/counter của user. Program mặc định upgrade được bằng ví giữ upgrade authority; bỏ authority thì program thành bất biến. Upgrade tải code mới lên một buffer account tạm, xong thì buffer đóng và SOL ký quỹ quay về ví. Đóng program thì nhận lại SOL ký quỹ của program.

Thực hành: lập bảng cho System Program, Voting Program, Poll PDA và wallet account.

## 3.5 Built-in và token programs

System Program tạo/fund accounts; Token Program quản lý mint/token accounts; Associated Token Program tạo ATA chuẩn. Application program gọi chúng qua CPI thay vì tự sửa token balance. Mỗi loại token có một mint account (tổng cung, số chữ số thập phân, mint authority). Số token của một người nằm trong token account riêng cho loại token đó, không nằm trong ví. ATA là địa chỉ chuẩn của token account, một PDA tính từ ví, Token Program và mint, nên ai cũng tự tính được.

Video 3.2 còn điểm qua các core program khác (Vote, Stake, Address Lookup Table, Compute Budget), precompiled program như Ed25519 để kiểm tra chữ ký ngay trên chain, và syscall như `sol_log` đứng sau `msg!`.

Thực hành: vẽ program map cho thao tác mint và transfer token.

## 3.6 Signer, writable, read-only

Signer chứng minh quyền từ private key; writable cho phép state change; read-only chỉ đọc. Program phải kiểm tra authority semantics, không chỉ tin client đánh dấu account. Ví dụ Counter của An: `initialize` cần ví An (signer, writable vì trả phí và ký quỹ), account Counter mới (writable) và System Program (read-only); `increment` cần Counter (writable) và ví An (signer). Cờ signer/writable do client đặt, nên program phải tự kiểm tra người ký có đúng là chủ lưu trong Counter; nếu không, Bình tăng được counter của An.

Thực hành: đánh dấu account metas cho initialize counter và increment counter.

## 3.7 Rent, space, serialization

Account cần lamports và allocated bytes. Anchor account thường có discriminator 8 bytes cộng serialized fields; string/vector cần giới hạn kích thước rõ ràng. Field được ghi nối nhau theo thứ tự khai báo; `String` cần thêm 4 byte ghi độ dài.

Ký quỹ tối thiểu (docs gọi là rent) tính theo công thức `(số byte + 128) × lamport mỗi byte`; account giữ đủ số này thì tồn tại, đóng account thì nhận lại toàn bộ. Video tính với 6.960 lamport mỗi byte; mức này do mạng quy định và đã thay đổi, nên lấy số hiện hành bằng `solana rent <số byte>` hoặc RPC `getMinimumBalanceForRentExemption` (xem [Accounts](https://solana.com/docs/core/accounts)).

Thực hành: tính space cho account gồm authority `Pubkey`, `u64`, `bool`, string tối đa 64 bytes, rồi tính ký quỹ cho số byte đó. Video 3.6 giải bài này; tự làm trước khi đối chiếu.

## 3.8 Đọc Explorer

Đọc signature, slot, status, fee, programs, account list, logs và token balance changes. Luôn kiểm tra cluster.

Thực hành: chú thích một Devnet transfer và một Anchor instruction.

## 3.9 Giới hạn transaction và phí

Một transaction tối đa 1.232 byte, nên số instruction và account đưa vào có giới hạn. Mỗi chữ ký Ed25519 dài 64 byte. Transaction mang một recent blockhash chỉ có hiệu lực trong 150 slot; quá hạn thì phải lấy blockhash mới và ký lại. Durable nonce thay blockhash để ký trước, gửi sau (ví dụ giao dịch chờ nhiều bên ký); docs ghi tính năng này có thể bị bỏ trong tương lai.

Phí gồm base fee 5.000 lamport mỗi chữ ký và priority fee tùy chọn, bằng giá mỗi compute unit (micro-lamport) nhân giới hạn compute unit, đặt bằng `SetComputeUnitPrice` và `SetComputeUnitLimit` của Compute Budget Program. Trên Devnet hiếm khi cần priority fee; trên Mainnet cần tính khi nhiều người cùng ghi một account. Xem [Transactions](https://solana.com/docs/core/transactions) và [Fees](https://solana.com/docs/core/fees).

Thực hành: mở một transaction Devnet trên Explorer, tìm fee và compute units đã dùng.

## 3.10 PDA và CPI

PDA (Program Derived Address) là địa chỉ tính từ seeds và Program ID. Cùng seeds và Program ID luôn ra cùng địa chỉ. PDA nằm ngoài đường cong Ed25519 nên không có private key; chỉ program sinh ra nó mới ký thay được. Cách dùng phổ biến nhất là lưu dữ liệu theo từng người dùng: seeds `["user", user_pubkey]` cho mỗi ví một PDA riêng, không phải giữ thêm private key nào.

CPI (Cross Program Invocation) là một program gọi instruction của program khác. `invoke` dùng khi các signer đã ký transaction gốc; `invoke_signed` dùng khi PDA của program phải ký lời gọi. Program được gọi chỉ có quyền signer/writable mà program gọi chuyển cho nó. Stack sâu tối đa 5 tầng tính cả instruction gốc (docs ghi sẽ là 9 khi SIMD-0268 kích hoạt). Xem [PDA](https://solana.com/docs/core/pda) và [CPI](https://solana.com/docs/core/cpi).

Thực hành: viết seeds cho account Counter của từng người dùng và giải thích vì sao hai người không trùng địa chỉ.

## Mini project

Thiết kế Counter không Anchor: instruction enum, account layout, authority, serialization, error cases. Chưa cần code runtime hoàn chỉnh.
