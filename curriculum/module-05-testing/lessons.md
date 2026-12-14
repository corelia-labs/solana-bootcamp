# Nội dung bài học — Module 5: Testing Solana Program

## Mục tiêu module

Sau module này, bạn có thể:

- chọn đúng tầng test thay vì dùng `anchor test` cho mọi thứ;
- dựng fixture có thể tái sử dụng cho wallet, PDA, mint và token account;
- kiểm tra cả state trước/sau transaction, không chỉ kiểm tra signature;
- assert đúng custom error hoặc Anchor constraint;
- đọc simulation log để tìm instruction/CPI gây lỗi;
- biến một lỗ hổng thành regression test;
- thiết lập bộ lệnh kiểm tra tối thiểu cho CI.

## 5.1 Testing pyramid trên Solana

| Tầng | Chạy ở đâu | Phù hợp nhất | Không chứng minh được |
| --- | --- | --- | --- |
| Rust unit test | Trong process Rust | Toán học, serialize, validation thuần | Signer, owner, PDA, CPI |
| LiteSVM | SVM trong process | Account behavior và instruction nhanh | Deploy flow thực tế |
| Anchor TypeScript | Local validator | IDL, account resolver, client flow, CPI | Hành vi trên cluster thật |
| End-to-end | Devnet/test validator | Deploy, RPC, frontend và transaction UX | Test nhanh, deterministic |

Quy tắc chọn tầng thấp nhất có thể chứng minh yêu cầu. Ví dụ `checked_add` nên là Rust unit test; sai PDA phải chạy qua runtime; wallet confirmation cần frontend/E2E.

Để unit test được, logic phải tách khỏi account và Anchor context. Trong PDA Counter, phép cộng trừ nằm ở `programs/pda-counter/src/state.rs` (`checked_increment`, `checked_decrement`); handler chỉ gọi lại đúng các hàm này, nên unit test kiểm tra đúng thứ sẽ chạy onchain. Giá trị biên như `u64::MAX` chỉ unit test đặt thẳng được (`c.value = u64::MAX`); trên runtime phải gọi `increment` đủ số lần đó. Chạy bằng `pnpm run test:unit` trong `projects/pda-counter/final`.

Một instruction tối thiểu cần bốn nhóm test:

1. happy path;
2. sai hoặc thiếu authority;
3. sai quan hệ account như mint/owner/PDA;
4. boundary: 0, max value, thời gian bắt đầu/kết thúc hoặc duplicate call.

## 5.2 Cấu trúc thư mục và cách đặt tên

```text
programs/voting/src/
├── lib.rs
├── state.rs
└── instructions/
    └── vote.rs
tests/
├── fixtures/
│   ├── wallets.ts
│   └── voting.ts
├── initialize-poll.ts
└── vote.ts
```

PDA Counter của module này dùng đúng cách chia đó: unit test trong `programs/pda-counter/src/state.rs`, `tests/litesvm/` (kèm `setup.ts`), `tests/anchor/` và `tests/fixtures/pda.ts` dùng chung cho cả hai tầng TypeScript.

Tên test nên mô tả business invariant: `rejects duplicate vote receipt` tốt hơn `vote error 2`. Mỗi test theo Arrange → Act → Assert và không phụ thuộc thứ tự chạy của test khác.

## 5.3 Anchor TypeScript integration test

Luồng chuẩn gồm provider, PDA deterministic, gọi instruction, fetch state và assert:

```ts
anchor.setProvider(anchor.AnchorProvider.env());
const provider = anchor.getProvider() as anchor.AnchorProvider;
const program = anchor.workspace.PdaCounter;

const [counter] = PublicKey.findProgramAddressSync(
  [Buffer.from("counter"), provider.publicKey.toBuffer()],
  program.programId,
);

await program.methods.initialize().accounts({ counter }).rpc();
const state = await program.account.counter.fetch(counter);
expect(state.owner.equals(provider.publicKey)).to.equal(true);
expect(state.value.toNumber()).to.equal(0);
```

Không dùng “transaction không throw” làm assertion duy nhất. Với instruction thay đổi balance, hãy đọc balance trước/sau. Với instruction đóng account, assert `getAccountInfo(address) === null`.

Xem code hoàn chỉnh tại [PDA Counter final tests](../../projects/pda-counter/final/tests/anchor/pda-counter.ts). Chạy bằng `pnpm run test:anchor` trong `projects/pda-counter/final`: script chạy `anchor keys sync` rồi `anchor test --validator legacy` (`solana-test-validator`), nơi ví test được cấp SOL sẵn. Tầng này chậm hơn LiteSVM nhiều lần, nên chạy sau cùng để chắc IDL và client khớp program trước khi deploy.

## 5.4 LiteSVM test đầu tiên

LiteSVM hữu ích khi muốn thực thi instruction nhanh mà không khởi động validator. Test cần:

1. tạo `LiteSVM`;
2. nạp program bytes hoặc processor;
3. tạo/fund payer và accounts;
4. xây instruction cùng account metas;
5. ký transaction và gọi `send_transaction`;
6. đọc account/log để assert.

Pseudo-flow:

```rust
let mut svm = LiteSVM::new();
svm.add_program(PROGRAM_ID, PROGRAM_BYTES);
svm.airdrop(&payer.pubkey(), 1_000_000_000).unwrap();

let tx = Transaction::new_signed_with_payer(
    &[instruction],
    Some(&payer.pubkey()),
    &[&payer],
    svm.latest_blockhash(),
);
svm.send_transaction(tx).unwrap();
```

Các CTF trong [Security CTF](../../exercises/security-ctf/README.md) cung cấp test LiteSVM thật. Với toolchain khóa học, build SBF trước để test có program binary.

Video dùng LiteSVM bản TypeScript trên PDA Counter. [`tests/litesvm/setup.ts`](../../projects/pda-counter/final/tests/litesvm/setup.ts) làm đúng các bước trên: `new LiteSVM()`, `svm.addProgram(programId, bytes của file .so)`, `svm.airdrop(...)`, `svm.sendTransaction(tx)`; transaction thất bại thì helper ném lỗi kèm toàn bộ log của program. Chạy bằng `pnpm run test:litesvm`; lệnh này tự build file `.so` trước (`anchor build --arch v0 --ignore-keys`, vì `litesvm` 0.8 cho TypeScript chưa nạp được SBPF v3 mặc định của Anchor 1.x). Tài liệu: [LiteSVM trong Anchor docs](https://www.anchor-lang.com/docs/testing/litesvm), [LiteSVM docs](https://www.litesvm.com/).

## 5.5 Fixtures không che mất hành vi

Fixture nên lo phần lặp lại: airdrop, tạo mint, ATA, PDA và initial balances. Action đang được kiểm tra vẫn nên hiện rõ trong test.

```ts
type TokenFixture = {
  mint: PublicKey;
  alice: Keypair;
  aliceAta: PublicKey;
  initialAmount: bigint;
};
```

Ưu tiên deterministic seed khi có thể. Một fixture phải trả lại public keys và expected state để test có thể tự assert. Tránh helper kiểu `setupEverythingAndVote()` vì nó che mất instruction chính.

Trong PDA Counter, `setupCounter()` tạo một owner mới, cấp SOL, gửi `initialize` rồi trả `{ owner, counter }`; mỗi test có owner riêng nên không phụ thuộc thứ tự chạy. PDA chỉ được tính ở một chỗ, `deriveCounter` trong [`tests/fixtures/pda.ts`](../../projects/pda-counter/final/tests/fixtures/pda.ts). Instruction đang kiểm tra (`increment`, `decrement`) không nằm trong fixture.

## 5.6 Assert lỗi và state rollback

Test lỗi phải chứng minh ba điều:

- transaction thất bại vì đúng nguyên nhân;
- error code/constraint khớp kỳ vọng;
- state và balances không đổi.

```ts
const before = await program.account.counter.fetch(counter);

try {
  await program.methods.decrement().accounts({ counter }).rpc();
  expect.fail("decrement phải thất bại khi counter bằng 0");
} catch (error) {
  expect(String(error)).to.match(/Underflow|6001/);
}

const after = await program.account.counter.fetch(counter);
expect(after.value.eq(before.value)).to.equal(true);
```

Với Anchor, phân biệt custom program error (`InvalidAmount`) và account constraint (`ConstraintSeeds`, `ConstraintHasOne`). Không assert một substring chung như `failed`.

Đọc số lỗi để biết lỗi đến từ đâu. Lỗi 2xxx là constraint của Anchor, transaction bị chặn trước khi vào handler: ví khác ký trên counter của owner ra `ConstraintSeeds` (2006), log in cả hai địa chỉ `Left:`/`Right:` để so. Lỗi từ 6000 là lỗi của program: `Underflow` là 6001, trong log LiteSVM hiện dạng hex `custom program error: 0x1771`. Test wrong authority nên cấp SOL cho ví tấn công trước, để lỗi đến từ quyền chứ không phải vì thiếu phí.

## 5.7 Debug transaction logs

Khi test đỏ, đọc theo thứ tự:

1. instruction ngoài cùng nào được gọi;
2. account constraint nào chạy trước handler;
3. `Program log` cuối cùng của program;
4. CPI nào thất bại;
5. custom error hex/decimal;
6. compute units đã dùng.

Chạy riêng một test để giảm nhiễu:

```bash
pnpm run test:litesvm -g "underflow"
```

`-g` nhận một phần tên test (lệnh trên chạy trong `projects/pda-counter/final`). Trong log, dòng `Instruction: Decrement` cho biết instruction đang chạy, dòng `AnchorError` có tên và số lỗi, tiếp theo là compute units, dòng cuối cho biết program nào thất bại kèm mã hex.

Với transaction đã lên Devnet, mở signature trên [Solscan](https://solscan.io/?cluster=devnet) hoặc [Solana Explorer](https://explorer.solana.com/?cluster=devnet) (chọn đúng cluster) để đọc cùng những dòng log này. Video còn dùng công cụ Relay để mô phỏng transaction trước khi gửi.

Nếu RPC trả lỗi trước khi gửi transaction, dùng simulation logs trong error object. Nếu test phụ thuộc program binary cũ, xóa build artifact của đúng workspace rồi build lại; không xóa cả repository. Sửa code rồi mà kết quả không đổi thường là do test vẫn chạy file `.so` cũ.

## 5.8 CI tối thiểu

CI cần pin cùng toolchain với khóa học và chạy từ rẻ đến đắt:

```bash
cargo fmt --all --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
pnpm install --frozen-lockfile
anchor test
```

Không cache `target/deploy` như nguồn sự thật. CI phải có khả năng build lại program từ source. Khi test validator chạy song song, dùng port và ledger directory riêng cho từng job.

Với PDA Counter, thứ tự rẻ đến đắt là: `cargo fmt`/`cargo clippy`, `pnpm run test:unit` (dưới 1 giây), `pnpm run test:litesvm` (7 test, khoảng 0,3 giây), `pnpm run test:anchor` (7 test, khoảng 8 giây, cần validator). Workflow [`module-05-litesvm.yml`](../../.github/workflows/module-05-litesvm.yml) của repo chạy tầng LiteSVM trên [GitHub Actions](https://docs.github.com/en/actions) mỗi khi `projects/pda-counter/final/**` thay đổi: nhanh và không cần validator.

## Lab bắt buộc

Project mẫu của module là [PDA Counter Testing Lab](./lab/README.md), dùng lại program đã xây ở Module 4.

1. Bắt đầu từ [`lab/starter`](./lab/starter/pda-counter.ts), không bắt đầu từ solution.
2. Điền [test matrix](./test-matrix.md) cho PDA Counter.
3. Chạy test final của Module 4 để quan sát baseline xanh: `pnpm install` rồi `pnpm run test:all` trong `projects/pda-counter/final`.
4. Hoàn thiện từng TODO và bỏ `skip` theo thứ tự.
5. Thêm test wrong owner và chứng minh state không đổi sau lỗi.
6. Chọn một Security CTF, vá lỗi rồi giữ exploit cũ làm regression test.
7. Ghi lại lỗi khó nhất theo [debug worksheet](./debug-worksheet.md).

## Definition of done

- Không có test phụ thuộc thứ tự.
- Mỗi instruction có happy path và ít nhất một adversarial case.
- Error test kiểm tra state rollback.
- Test tên theo behavior, không theo implementation.
- Lệnh format, static check và test được ghi rõ trong README của project.
