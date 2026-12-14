# Nội dung bài học — Module 7

## 7.1 Mint account

Mint định nghĩa một token: decimals, supply, mint authority và freeze authority. Mint không lưu balance từng user.

## 7.2 Token account

Token account gắn với đúng một mint và một owner/authority, lưu amount. Wallet có thể sở hữu nhiều token accounts.

## 7.3 Associated Token Account

ATA là địa chỉ token account chuẩn derive từ owner, token program và mint. Client phải kiểm tra cluster và token program đúng.

## 7.4 Authorities

Mint authority tạo supply mới; freeze authority đóng băng token account. `None` là revoke không đảo ngược theo thiết kế chuẩn.

## 7.5 Create mint

Tạo mint với decimals có chủ ý, payer và authorities rõ ràng. Ghi lại address và Explorer link.

## 7.6 Mint token

Chỉ mint authority ký. Dùng raw amount theo decimals và kiểm tra destination ATA thuộc đúng mint.

## 7.7 Transfer

Transfer thay đổi hai token accounts; wallet lamports không phải token balance. Ưu tiên checked transfer với mint/decimals.

## 7.8 Burn

Burn giảm token account amount và total supply, yêu cầu owner/delegate phù hợp.

## 7.9 Token UI

UI format raw amount theo decimals, hiển thị mint rút gọn, loading/error/empty states và Explorer link.

## 7.10 Tests

Test đúng mint/owner/authority, wrong mint, unauthorized mint/burn, insufficient funds và supply conservation.

## Thực hành bằng `spl-token` CLI trên Devnet (theo video)

Video dạy bằng CLI trên Devnet trước khi viết code. Cần Devnet SOL trong ví của CLI (`solana config get` để xem RPC và keypair đang dùng; xin SOL ở [faucet](https://faucet.solana.com/)). Thay `<MINT>`, `<TOKEN_ACCOUNT>`, `<VÍ_NHẬN>` bằng địa chỉ của bạn.

```bash
# Tạo mint Token-2022 có metadata, 6 decimals
spl-token create-token --program-id TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb --enable-metadata --decimals 6
spl-token initialize-metadata <MINT> <TÊN> <SYMBOL> <URI>
spl-token supply <MINT>

# Tạo token account (ATA) cho ví của CLI rồi mint 100 token
spl-token create-account <MINT>
spl-token mint <MINT> 100
spl-token accounts

# Chuyển 50 token sang ví khác, đốt 10 token
spl-token transfer <MINT> 50 <VÍ_NHẬN> --fund-recipient --allow-unfunded-recipient
spl-token burn <TOKEN_ACCOUNT> 10

# Mint mới có freeze authority, đóng băng và mở lại một token account
spl-token create-token --program-id TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb --enable-freeze --decimals 6
spl-token freeze <TOKEN_ACCOUNT>
spl-token thaw <TOKEN_ACCOUNT>

# Thu hồi mint authority (không đảo ngược)
spl-token authorize <MINT> mint --disable
```

Các điểm dễ nhầm, video Recap nói lại cho đúng:

- Fungible nghĩa là mọi đơn vị giống nhau và đổi cho nhau được; chia nhỏ tới đâu là do decimals.
- Tạo mint xong chưa có token account nào. Phải chạy `create-account`, hoặc người gửi tạo giúp người nhận khi chuyển.
- Mint và token account là account thường do Token Program sở hữu; chỉ địa chỉ của ATA là PDA.
- Mint của Token Program cổ điển không có tên hay symbol. Token-2022 gắn metadata vào mint bằng extension, nên lệnh tạo token mới có `--enable-metadata`.
- `spl-token` mặc định dùng Token Program cổ điển (`Tokenkeg…`). Mint trong video thuộc Token-2022 vì lệnh có `--program-id TokenzQd…`. Token program nằm trong công thức ATA, nên code phải dùng đúng program của mint; lab TypeScript dùng Token Program cổ điển.
- `--fund-recipient`: bạn trả tiền tạo ATA cho người nhận nếu họ chưa có. `--allow-unfunded-recipient`: chỉ xác nhận vẫn gửi dù ví nhận chưa có SOL; cờ này không chuyển SOL cho ai.
- Freeze đóng băng từng token account, không phải cả ví: account bị đóng băng không gửi, không nhận, không đốt được token đó cho tới khi `thaw`.
- CLI tự đổi số lượng theo decimals (mint 100 token với 6 decimals ghi 100 000 000 đơn vị); khi viết code bạn tự đổi bằng `bigint`.
- Gặp token lạ, mở Explorer và xem Mint Authority, Freeze Authority trước tiên.

## Project

Làm [SPL Token Basics](../../projects/token-basics/README.md) và giải thích sơ đồ [SPL Token](../../notes/spl-token.md).

## Schema và authority

Mint lưu decimals, supply, mint authority và freeze authority. Token Account lưu mint, owner và amount; ATA chỉ là địa chỉ chuẩn hóa cho cặp owner/mint. “Owner của token” khác với owner program của account.

## Luồng client lab

1. Tạo mint 6 decimals và hai ATA của Alice/Bob.
2. Chuyển UI amount sang base units bằng `bigint`, không dùng float.
3. Mint 100 token cho Alice bằng `mintToChecked`.
4. Chuyển 25 token sang Bob bằng `transferChecked`.
5. Burn 5 token, đọc lại balances/supply và thu hồi mint authority.
6. Giải thích khi nào freeze authority nên là `null`.

## Invariant và test matrix

Mọi thao tác phải validate đúng mint, authority và decimals. Test amount precision vượt decimals, unauthorized mint/burn, wrong owner, wrong mint và supply bằng tổng balances. Client phải phân biệt lỗi RPC, lỗi chữ ký và lỗi Token Program.

## Hoàn thành module khi

Lab final cho kết quả Alice 75, Bob 20, supply 95; unit tests amount xanh; sáu test trên validator local (`pnpm run test:chain`) xanh; mint authority đã được thu hồi và không có UI requirement trước Module 9.
