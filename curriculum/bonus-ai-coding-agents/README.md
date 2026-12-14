# Bonus: Làm việc với AI khi phát triển trên Solana

## Kết quả đầu ra

Sau module này, học viên có thể:

- phân biệt hai nghĩa của "AI và Solana": dùng coding agent để học và viết code (module này) và xây
  sản phẩm AI chạy trên Solana (Module 15, 16, 17);
- cài Solana MCP server và Solana skill cho coding agent, rồi kiểm tra bằng một câu hỏi cần tra docs;
- đặt câu hỏi kèm đủ bốn thứ: lệnh đã chạy, lỗi đầy đủ, phiên bản công cụ, cách đã thử;
- làm việc với agent theo vòng năm bước: đặc tả, test, code, `anchor test`, đọc diff;
- kiểm chứng code do AI viết qua bốn lớp trước khi tin;
- đặt giới hạn cho agent chạy lệnh trên máy và giữ bí mật ngoài khung chat;
- tự kiểm xem mình đang học hay chỉ đang chép.

Luận điểm của module: **AI viết, bạn chịu trách nhiệm.** Quy tắc của khóa không đổi: trong các module
chính, học viên vẫn tự tạo project và tự gõ code từ đầu. AI dùng để hỏi, kiểm và học, không để nộp
code mình không giải thích được.

## Bài học

1. **AI viết, bạn chịu trách nhiệm.** AI trong khóa dùng cho ba việc: hỏi, kiểm, học. Kiến thức
   của model về Solana thường cũ (quen Anchor 0.3x, web3.js bản 1, `solana-test-validator`), nên
   code cũ trông hợp lý nhưng không build được, hoặc build được mà sai.
2. **Cài Solana MCP và Solana skill.** MCP server tại `https://mcp.solana.com/mcp` không cần API key,
   có năm công cụ, trong đó `program_autofixer` soát code program Anchor và Pinocchio. Solana skill do
   Solana Foundation duy trì (bản 2.9.0, xem 4/12/2026). Ghi phiên bản của khóa vào `AGENTS.md` hoặc
   `CLAUDE.md` của project: Anchor 1.2.1, Solana CLI 4.1.2, Rust 1.89.0, Node 24.
3. **Hỏi cho đúng.** Gửi kèm bốn thứ đã học ở Module 0. Yêu cầu AI nêu nguồn và phiên bản; không có
   nguồn thì coi là phỏng đoán. Hỏi để hiểu trước, nhờ viết sau. Không đưa seed phrase, private key,
   file keypair, access token hay mật khẩu vào khung hỏi.
4. **Vòng làm việc với một program.** Bạn viết đặc tả, test được viết trước từ đặc tả, agent viết
   code cho test qua, máy chạy test, bạn đọc diff. Ví dụ là instruction `set_paused` của
   [Secure Treasury](../module-18-security/code-along.md): đổi `Signer` thành `UncheckedAccount` thì
   một test đỏ ngay.
5. **Kiểm chứng code AI viết.** Bốn lớp: `program_autofixer`, security checklist, test, giao dịch
   thật trên Devnet đọc trên Explorer. Lần chạy ngày 4/12/2026: `program_autofixer` báo 0 lỗi với
   bản thiếu chữ ký admin, còn test thì bắt được. Các nghiên cứu được dẫn đo trên chuỗi EVM, chưa
   có nguồn nào đo riêng code AI viết trên Solana.
6. **An toàn khi cho agent chạy lệnh.** Năm quy tắc: bí mật không vào khung chat; máy code chỉ giữ
   ví dev trên Devnet hoặc localnet; build và test cho chạy, deploy Devnet phải hỏi trước, mainnet
   và đổi cấu hình ví thì bạn tự làm; coi chừng prompt injection trong file agent đọc; chỉ cài skill
   và MCP từ nguồn bạn tin.
7. **Học với AI mà không mất kỹ năng.** Thử nghiệm của METR (bài 10/7/2025): lập trình viên giàu
   kinh nghiệm dự đoán nhanh hơn 24% nhưng đo được chậm hơn 19%, với công cụ đầu 2025. Bài cập nhật
   24/2/2026 cho số khác và chính METR gọi là tín hiệu không đáng tin. Kết luận dùng được: tự kiểm
   bằng cách giải thích lại code và dùng AI làm người hỏi vặn.

## Cài đặt

Làm theo mục [Công cụ AI hỗ trợ code](../../docs/setup.md#công-cụ-ai-hỗ-trợ-code-tùy-chọn) của setup
guide; đó là nguồn chuẩn của khóa. Video cài ở mức project: bỏ cờ `-g`, thêm `-a claude-code`, kết
quả là file `.mcp.json` và thư mục `.claude/skills/` nằm trong project. Setup guide cài cho cả máy
(`-g`, `--scope user`). Hai cách đều dùng được; chọn một và ghi lại trong project. Đọc skill trước
khi dùng, vì skill chạy với toàn quyền của agent.

Khi agent gợi ý khác code của khóa, ví dụ `@solana/kit` thay cho `@anchor-lang/core`, làm theo
code-along và bảng phiên bản của setup guide.

## Bài thực hành

- Cài MCP và skill, hỏi agent: "Từ Anchor 1.0, `anchor test` mặc định dùng validator nào?" Câu trả
  lời phải dẫn nguồn docs.
- Viết đặc tả một instruction của PDA Counter, nhờ agent viết test trước, rồi tự đọc diff.
- Đưa một struct accounts thiếu `Signer` qua bốn lớp kiểm của bài 5 và ghi lớp nào bắt được lỗi.

## Điều kiện tiên quyết

Hoàn thành [Module 5](../module-05-testing/README.md). Bài 4 và bài 5 dùng ví dụ của Module 18 dưới
dạng **Preview**; không cần học trước Module 18 để theo được. Không bắt buộc để hoàn thành khóa học.

## Tài liệu tham khảo

Các liên kết dưới đây đã mở được ngày 14/12/2026.

- [Solana Developer MCP](https://mcp.solana.com): endpoint, cách cài theo từng agent, năm công cụ.
- [solana-dev-skill](https://github.com/solana-foundation/solana-dev-skill): Solana skill của Solana Foundation.
- [Security checklist của Solana skill](https://github.com/solana-foundation/solana-dev-skill/blob/main/skills/solana-dev/references/security.md)
- [METR, bài 10/7/2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) và [bài báo arXiv 2507.09089](https://arxiv.org/abs/2507.09089)
- [METR, bài cập nhật 24/2/2026](https://metr.org/blog/2026-02-24-uplift-update/)
- [Anthropic, AI agent tìm exploit trong smart contract](https://www.anthropic.com/research/smart-contracts) (1/12/2025, chuỗi EVM, chạy mô phỏng)
- [Đánh giá lại EVMbench, arXiv 2603.10795](https://arxiv.org/html/2603.10795v1) (11/3/2026, chuỗi EVM)
- [EVMbench, bài của OpenAI](https://openai.com/index/introducing-evmbench/) và [bài của Paradigm](https://www.paradigm.xyz/writing/evmbench)
- [arXiv 2602.04039](https://arxiv.org/abs/2602.04039): lỗ hổng trong smart contract do LLM viết (Solidity)
- [Security checklist của khóa](../../docs/security-checklist.md) · [Module 17](../module-17-ai-agents/README.md) về prompt injection phía sản phẩm

## Điều hướng

Module trước: [Module 5](../module-05-testing/README.md) · Module tiếp theo:
[Module 6](../module-06-voting/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
