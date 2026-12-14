# Nội dung bài học — Module 10

## 10.1 Admin/config model

Tách protocol configuration khỏi wallet admin. Mọi privileged instruction đọc authority từ config onchain.

## 10.2 Config account

Lưu admin, mint, paused, cap và bump. Initialize một lần và tạo mint ngay trong instruction đó, với Config PDA làm mint authority. Nếu nhận mint có sẵn rồi kiểm tra authority, giữa transaction chuyển authority và transaction initialize có một khoảng hở: bất kỳ ai gọi initialize trước sẽ thành admin.

## 10.3 Minter allowance

Allowance PDA theo config + minter giới hạn quyền mint. Grant/revoke chỉ admin; mint trừ allowance bằng checked arithmetic.

## 10.4 Pause/unpause

Pause là emergency control, không phải cơ chế che lỗi. Định nghĩa rõ instruction nào bị chặn và ai có quyền unpause. Ở project này pause chỉ chặn `authorized_mint`; `burn`, `set_minter` và `set_paused` vẫn chạy, và chỉ admin unpause được.

## 10.5 Authorized mint

Validate minter, allowance, cap, mint và destination ATA; program/PDA làm mint authority nếu thiết kế yêu cầu.

## 10.6 Burn

Holder burn token của chính mình; cập nhật supply tự động qua Token Program. Không cần admin cho normal burn. Lưu ý: `burn` không trừ `minted_by_protocol`, nên `total_cap` là giới hạn tổng lượng mint trọn đời qua protocol, không phải giới hạn supply đang lưu hành. Muốn cap theo supply thì so sánh với `mint.supply` thay vì counter.

## 10.7 Freeze/force-transfer

Thảo luận trade-off kiểm soát/composability và disclosure. Không triển khai force-transfer như default “stablecoin feature”. Project tạo mint với freeze authority `None`; với SPL Token, quyền đã trống thì không gán lại được, nên không ai đóng băng được token account của holder. Dự án nào bật freeze/force-transfer phải công bố ai giữ quyền, dùng khi nào và quy trình kiểm soát.

## 10.8 Token-2022

Giới thiệu extension-enabled mint/account, program ID khác (`TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb`) và nhu cầu kiểm tra extension compatibility. Các extension gần bài này nhất: permanent delegate (một dạng force-transfer) và default account state (account mới mặc định bị đóng băng); ngoài ra có transfer fee, transfer hook, metadata. Program dùng `Interface<TokenInterface>` nên nhận cả hai token program, nhưng mint có extension cần nhiều hơn 82 byte và phải khởi tạo extension trước `initialize_mint2`. Xem [Extension Guide](https://www.solana-program.com/docs/token-2022/extensions) và [Extensions trong Anchor](https://www.anchor-lang.com/docs/tokens/extensions).

## 10.9 Tests

Admin/minter roles, pause, revoke, allowance/cap boundary, wrong mint, overflow và state after failure.

## 10.10 Thiết kế admin client

Lập contract cho client hiển thị admin, paused, supply/cap và minters; mô tả transaction confirmation cùng error catalogue (lỗi 6000–6004 của program, cộng lỗi của Anchor và System Program đã gặp trong test). Danh sách minter là mọi account `MinterAllowance` có field `config` trùng Config; field này nằm ngay sau 8 byte discriminator nên client lọc được theo vị trí byte. Đây là bài thiết kế dựa trên IDL, không phải frontend được cung cấp sẵn trong project.

## Protocol contract

Config PDA theo mint lưu admin, paused, total cap và minted-through-protocol. MinterAllowance PDA theo config/minter lưu remaining allowance. Program không giữ private key; Config PDA làm mint authority bằng signer seeds.

## Instruction flow

`initialize_config` tạo mint mới (authority = Config PDA, không có freeze authority) và Config trong cùng một instruction; `set_minter` cấp/thu hồi allowance; `pause/unpause` chỉ admin; `mint` kiểm tra paused, allowance và cap trước CPI; `burn` yêu cầu holder ký. Freeze/force-transfer chỉ là thảo luận rủi ro, mặc định không triển khai.

## Security và tests

Test wrong admin/minter/mint, paused behavior, allowance exhaustion, cap boundary, checked arithmetic, revoked role và holder burn. Failure phải giữ nguyên allowance, protocol total và token balances. Phân biệt supply thật của mint với lượng được mint qua protocol.

## Hoàn thành module khi

Bốn trạng thái dùng cùng instruction schema, final có tests quyền hạn/boundary, bản thiết kế admin client chỉ gọi interface đã học và README nêu rõ đây không phải hạ tầng stablecoin production.
