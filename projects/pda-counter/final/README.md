# PDA Counter — Final

## Mục tiêu state

Reference hoàn chỉnh sau khi học viên đã nộp bài. Từ Module 5, project này cũng là lab kiểm thử: cùng một program được test ở ba tầng.

## Phần đã có

Initialize, checked mutation, reset và authority/error tests.

```
projects/pda-counter/final/
├── Anchor.toml               # anchor test chỉ chạy tests/anchor/**
├── package.json              # scripts: test:unit, test:litesvm, test:anchor, test:all
├── programs/pda-counter/src/
│   ├── lib.rs                # #[program] handlers + Accounts structs
│   └── state.rs              # Counter + logic thuần + #[cfg(test)] unit tests
├── scripts/test-anchor.sh    # tạo ví test tạm rồi chạy anchor test
└── tests/
    ├── fixtures/pda.ts       # deriveCounter + expectFailure (dùng chung)
    ├── anchor/pda-counter.ts # chạy trên local validator
    └── litesvm/
        ├── setup.ts          # nạp .so + IDL vào LiteSVM, send/expectFailure
        └── pda-counter.ts    # chạy in-process, có mini-benchmark
```

## Học viên cần làm

Đối chiếu diff với bài làm và giải thích từng constraint trước khi xem source final.

## Chạy và kiểm tra

Toolchain theo [docs/setup.md](../../../docs/setup.md): Rust 1.89.0, Anchor 1.2.1, Node 24, pnpm 9.

```shell
pnpm install

# tầng 1: Rust unit test, không cần build .so
pnpm run test:unit

# tầng 2: LiteSVM in-process (tự build .so trước khi chạy)
pnpm run test:litesvm

# tầng 3: Anchor TypeScript trên local validator
pnpm run test:anchor      # `pnpm test` chạy cùng lệnh này

# cả ba tầng
pnpm run test:all
```

Chạy riêng một test:

```shell
NODE_OPTIONS=--no-experimental-strip-types pnpm exec ts-mocha -p ./tsconfig.json -t 60000 tests/litesvm/**/*.ts -g "underflow"
```

Lưu ý với baseline Anchor 1.x (khác video Module 5, quay trên Anchor 0.31.1):

- `test:litesvm` build bằng `anchor build --arch v0 --ignore-keys`. Anchor 1.x mặc định build SBPF v3, bản LiteSVM cho TypeScript (`litesvm` 0.8, web3.js v1) chưa nạp được. LiteSVM lấy Program ID từ IDL nên không cần `anchor keys sync`.
- `test:anchor` chạy `anchor keys sync` (ghi Program ID của keypair trong `target/deploy` vào `declare_id!` và `Anchor.toml`; Anchor 1.x không build khi hai giá trị lệch nhau), rồi `anchor test --validator legacy`: Surfpool không cấp SOL cho ví test tạm trong `target/`. Đừng commit Program ID mà lệnh này ghi lại.
- Test import `@anchor-lang/core` thay cho `@coral-xyz/anchor` trong video.
- Node 24 tự chạy file `.ts`, làm `ts-mocha` không resolve được import tương đối; các script đã tắt bằng `NODE_OPTIONS=--no-experimental-strip-types`.
