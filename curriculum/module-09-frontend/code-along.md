# Escrow Frontend — Code-along từng bước

Bài này viết [Escrow Frontend](../../projects/escrow/frontend/README.md) từ một thư mục trống, theo đúng thứ tự video Module 9. Cách làm lấy từ docs Vite, Tailwind CSS, Solana và Anchor. Bước cuối ra đúng code [`final`](../../projects/escrow/frontend/final/README.md): 4 file code, 1 file CSS và `index.html`. Có thêm bốn mốc để đối chiếu khi bị kẹt: [`starter`](../../projects/escrow/frontend/starter/README.md) (hết Bước 0), [`checkpoint-1`](../../projects/escrow/frontend/checkpoint-1/README.md) (hết Bước 1), [`checkpoint-2`](../../projects/escrow/frontend/checkpoint-2/README.md) (hết Bước 2) và [`checkpoint-3`](../../projects/escrow/frontend/checkpoint-3/README.md) (hết Bước 3).

Cần chuẩn bị:

- [Escrow Module 8](../module-08-escrow/code-along.md) tại `~/code/bootcamp-labs/escrow`, đã `anchor build`. Toolchain theo [docs/setup.md](../../docs/setup.md): Solana CLI 4.1.2, Anchor 1.2.1, Node 24, pnpm.
- Ví `~/.config/solana/bootcamp-devnet.json` có từ 2 Devnet SOL (deploy cần khoảng 1,5). CLI phải trỏ Devnet và đúng keypair này.
- Phantom bật Testnet Mode, chọn Solana Devnet, có 2 account và ít Devnet SOL ở account 1. Chỉ dùng ví học tập.

<a id="fe-0"></a>
## Bước 0 — Tạo project

**Khái niệm:** [HTML, React, TypeScript, Vite và Tailwind CSS](./lessons.md#91-công-cụ-của-trang-web)

### 0a. Tạo project bằng Vite

Lệnh lấy từ [Getting Started của Vite](https://vite.dev/guide/). Tạo project cạnh `escrow`; trên Windows dùng filesystem của WSL như `~/code`, không dùng `/mnt/c`.

```bash
cd ~/code/bootcamp-labs
pnpm create vite@latest escrow-frontend --template react-ts
```

Nếu được hỏi có cài và chạy luôn không thì chọn không. Rồi chạy:

```bash
cd escrow-frontend
pnpm install
pnpm dev
```

Mở `http://localhost:5173/`: thấy trang mặc định của template với nút **Count is 0**. Mọi lệnh còn lại chạy tại `~/code/bootcamp-labs/escrow-frontend`, trừ khi ghi khác.

### 0b. Template có gì

`index.html` là trang duy nhất và có ô `<div id="root">`. `src/main.tsx` tìm ô đó và đưa React vào. `src/App.tsx` là component đầu tiên. `pnpm dev` là dev server; `pnpm run build` kiểm tra kiểu bằng `tsc` rồi gom mọi thứ vào `dist/`. Template bật `noUnusedLocals`, nên khai báo mà chưa dùng thì build báo lỗi.

### 0c. Tra React ở đâu

[react.dev](https://react.dev/) có hai khu: **Learn** để học theo bài, **Reference** để tra từng hàm như `useState`, `useEffect`.

### 0d. Dọn phần demo

Dừng `pnpm dev` bằng `Ctrl+C`:

```bash
rm -r src/assets src/App.css public/icons.svg README.md
```

Thay toàn bộ `src/App.tsx`:

<!-- file: src/App.tsx; mode: replace -->
```tsx
function App() {
  return <h1>Solana Escrow</h1>;
}

export default App;
```

Trong `index.html`, đổi `<html lang="en">` thành `<html lang="vi">` và đổi dòng `<title>` thành:

```html
    <title>Solana Escrow</title>
```

```bash
pnpm run build
```

Kết thúc bằng `✓ built in …`. Chạy lại `pnpm dev`, trang chỉ còn chữ **Solana Escrow**.

### 0e. Tailwind CSS

Theo trang [Installing Tailwind CSS with Vite](https://tailwindcss.com/docs/installation/using-vite). Docs viết `npm install`, với pnpm thì dùng `pnpm add`:

```bash
pnpm add tailwindcss @tailwindcss/vite
```

Thay toàn bộ `vite.config.ts`:

<!-- file: vite.config.ts; mode: replace -->
```ts
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

Thay toàn bộ `src/index.css` bằng một dòng:

<!-- file: src/index.css; mode: replace -->
```css
@import "tailwindcss";
```

Trong `src/App.tsx`, đổi dòng `return` thành:

```tsx
  return <h1 className="text-3xl font-bold underline">Solana Escrow</h1>;
```

`pnpm dev`: chữ to, đậm, có gạch chân. Xóa class `underline` rồi lưu, gạch chân mất ngay mà trang không tải lại. Gõ lại `underline` thì project giống [`starter`](../../projects/escrow/frontend/starter/README.md).

<a id="fe-1"></a>
## Bước 1 — Kết nối ví Phantom

**Khái niệm:** [trang web làm việc với ví thế nào](./lessons.md#92-kết-nối-ví)

### 1a. Cài thư viện

Theo trang [How to Connect a Wallet with React](https://solana.com/developers/cookbook/wallets/connect-wallet-react) của docs Solana:

```bash
pnpm add @solana/web3.js@1 @solana/wallet-adapter-base @solana/wallet-adapter-react @solana/wallet-adapter-react-ui
```

Thêm phần để gọi program:

```bash
pnpm add @anchor-lang/core @solana/spl-token buffer
```

- Phải ghi `@solana/web3.js@1`. Không ghi số thì ra bản mới hơn và code bên dưới không chạy. Docs khuyên app mới dùng Kit; khóa học vẫn dùng bản 1 vì thư viện TypeScript của Anchor (`@anchor-lang/core`) cần nó.
- Các dòng `unmet peer` màu vàng bỏ qua được.

### 1b. `Buffer` cho trình duyệt

Thư viện Solana cần `Buffer`, thứ có trong Node mà trình duyệt không có. Tạo `src/polyfills.ts`:

<!-- file: src/polyfills.ts; mode: create -->
```ts
import { Buffer } from "buffer";

Object.assign(globalThis, { Buffer });
```

### 1c. Ba lớp provider

Thay toàn bộ `src/main.tsx`. Dòng `import "./polyfills.ts"` phải đứng đầu; thiếu nó thì trang trắng và console báo `Buffer is not defined`.

<!-- file: src/main.tsx; mode: replace -->
```tsx
import "./polyfills.ts";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConnectionProvider endpoint={clusterApiUrl("devnet")}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <App />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  </StrictMode>,
);
```

`ConnectionProvider` giữ kết nối tới Devnet, `WalletProvider` giữ ví, `WalletModalProvider` là bảng chọn ví. `wallets` để trống vì Phantom tự khai báo với trang qua Wallet Standard. Docs viết cho Next.js nên tách provider ra file riêng; với Vite đặt thẳng trong `main.tsx`.

### 1d. Giao diện và nút ví

Thay toàn bộ `index.html`:

<!-- file: index.html; mode: replace -->
```html
<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Solana Escrow</title>
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Thay toàn bộ `src/index.css`. File này chỉ có màu và kiểu dáng, chép cho nhanh:

<!-- file: src/index.css; mode: replace -->
```css
@import "tailwindcss";

@theme {
  --font-sans: Inter, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --color-line: rgb(236 228 253 / 0.12);
  --color-dim: #ababba;
  --color-panel: rgb(6 4 12 / 0.55);
  --color-sol-purple: #9945ff;
  --color-sol-green: #14f195;
  --color-danger: #ff5c7a;
}

body {
  min-height: 100vh;
  color: #ffffff;
  background: radial-gradient(ellipse 70% 40% at 50% 0%, rgb(153 69 255 / 0.16), transparent 70%) #000000;
}

@layer components {
  .card {
    @apply mb-6 overflow-hidden rounded-2xl border border-line bg-panel;
  }
  .tag {
    @apply block font-mono text-xs font-medium tracking-wider text-white/65 uppercase;
  }
  .stat {
    @apply mt-2 block text-4xl font-light tracking-tight;
  }
  .input {
    @apply mt-1.5 w-full rounded-xl border border-line bg-white/5 px-3.5 py-2.5 font-mono text-sm outline-none focus:border-sol-purple;
  }
  .pill {
    @apply shrink-0 rounded-full border border-white/20 px-3.5 py-1.5 text-sm disabled:opacity-45;
  }
  .pill-white {
    @apply border-white bg-white font-medium text-black;
  }
  .pill-green {
    @apply border-sol-green/50 bg-sol-green/10 text-sol-green;
  }
  .pill-purple {
    @apply border-sol-purple/60 bg-sol-purple/15 text-white;
  }
}

.wallet-adapter-button-trigger {
  height: 2.5rem;
  border-radius: 999px;
  background: #ffffff;
  color: #000000;
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 0.9rem;
}
.wallet-adapter-button-trigger:not([disabled]):hover {
  background: #e6e6ee;
}
```

Thay toàn bộ `src/App.tsx`:

<!-- file: src/App.tsx; mode: replace -->
```tsx
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

function App() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-20">
      <nav className="flex items-center gap-3 border-b border-line py-5">
        <span className="mr-auto font-medium">Solana Escrow</span>
        <span className="pill pill-green">devnet</span>
        <WalletMultiButton />
      </nav>
      <header className="pt-14 pb-8">
        <span className="tag">Escrow program · devnet</span>
        <h1 className="my-3 text-6xl font-medium tracking-tighter">
          Đổi token{" "}
          <span className="bg-linear-to-r from-sol-purple to-sol-green bg-clip-text text-transparent">
            không cần tin nhau
          </span>
        </h1>
        <p className="text-dim">
          Token A nằm trong vault của program cho tới khi có người trả đủ token B, hoặc maker lấy lại.
        </p>
      </header>
    </div>
  );
}

export default App;
```

```bash
pnpm dev
```

Trang nền đen, tiêu đề chuyển màu, nút **Select Wallet** ở góc phải. Bấm nút, chọn Phantom, duyệt kết nối: nút đổi thành địa chỉ ví rút gọn. Trang chỉ biết địa chỉ này; private key vẫn nằm trong Phantom.

Project giờ giống [`checkpoint-1`](../../projects/escrow/frontend/checkpoint-1/README.md).

<a id="fe-2"></a>
## Bước 2 — Đưa Escrow lên Devnet và đọc offer

**Khái niệm:** [từ IDL tới `Program`](./lessons.md#93-idl-và-đọc-offer)

### 2a. Deploy Escrow

Mở terminal thứ 2, trong thư mục `escrow` của Module 8:

```bash
anchor build
anchor program deploy --provider.cluster devnet --provider.wallet ~/.config/solana/bootcamp-devnet.json
```

Lệnh cuối in `Program ID: …`. `escrow` ở đây dùng Program ID có sẵn từ Module 8; deploy lại vẫn giữ địa chỉ đó.

### 2b. Hai token để thử

Tạo 2 mint, đều 6 decimals:

```bash
spl-token create-token --decimals 6
spl-token create-token --decimals 6
```

Mỗi lệnh in một dòng `Address:`. Địa chỉ của lệnh đầu là `MINT_A`, của lệnh sau là `MINT_B`. `MAKER` và `TAKER` là địa chỉ account 1 và account 2 trong Phantom. Điền 4 địa chỉ rồi chạy:

```bash
MINT_A=ĐỊA_CHỈ_MINT_1
MINT_B=ĐỊA_CHỈ_MINT_2
MAKER=ĐỊA_CHỈ_PHANTOM_1
TAKER=ĐỊA_CHỈ_PHANTOM_2
PAYER=~/.config/solana/bootcamp-devnet.json

spl-token create-account $MINT_A --owner $MAKER --fee-payer $PAYER
spl-token mint $MINT_A 1000 --recipient-owner $MAKER
spl-token create-account $MINT_B --owner $TAKER --fee-payer $PAYER
spl-token mint $MINT_B 10 --recipient-owner $TAKER
solana transfer $TAKER 0.1 --allow-unfunded-recipient
```

Account 1 (maker) có 1000 token A. Account 2 (taker) có 10 token B và 0,1 SOL để trả phí. Giữ terminal này mở vì bước 5c dùng lại các biến.

### 2c. Chép IDL và tạo `Program`

Theo trang [TypeScript client](https://www.anchor-lang.com/docs/clients/typescript) của Anchor. Về terminal của `escrow-frontend`:

```bash
mkdir -p src/idl
cp ../escrow/target/idl/escrow.json ../escrow/target/types/escrow.ts src/idl/
```

Tạo `src/Offers.tsx`:

<!-- file: src/Offers.tsx; mode: create -->
```tsx
import { AnchorProvider, Program } from "@anchor-lang/core";
import { useConnection } from "@solana/wallet-adapter-react";
import type { AnchorWallet } from "@solana/wallet-adapter-react";
import idl from "./idl/escrow.json";
import type { Escrow } from "./idl/escrow.ts";

export function Offers({ wallet }: { wallet: AnchorWallet }) {
  const { connection } = useConnection();
  const provider = new AnchorProvider(connection, wallet, { commitment: "confirmed" });
  const program = new Program<Escrow>(idl as Escrow, provider);

  return <p className="mt-8 break-all">Program: {program.programId.toBase58()}</p>;
}
```

Mỗi lần build lại hoặc đổi Program ID của Escrow thì chép lại 2 file này.

### 2d. Gắn `Offers` vào trang

Thay toàn bộ `src/App.tsx` (thêm 2 import, dòng `const wallet` và khối `{wallet ? … : …}`):

<!-- file: src/App.tsx; mode: replace -->
```tsx
import { useAnchorWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Offers } from "./Offers.tsx";

function App() {
  const wallet = useAnchorWallet();

  return (
    <div className="mx-auto max-w-4xl px-6 pb-20">
      <nav className="flex items-center gap-3 border-b border-line py-5">
        <span className="mr-auto font-medium">Solana Escrow</span>
        <span className="pill pill-green">devnet</span>
        <WalletMultiButton />
      </nav>
      <header className="pt-14 pb-8">
        <span className="tag">Escrow program · devnet</span>
        <h1 className="my-3 text-6xl font-medium tracking-tighter">
          Đổi token{" "}
          <span className="bg-linear-to-r from-sol-purple to-sol-green bg-clip-text text-transparent">
            không cần tin nhau
          </span>
        </h1>
        <p className="text-dim">
          Token A nằm trong vault của program cho tới khi có người trả đủ token B, hoặc maker lấy lại.
        </p>
      </header>
      {wallet ? (
        <Offers key={wallet.publicKey.toBase58()} wallet={wallet} />
      ) : (
        <p className="card p-6">Kết nối ví để bắt đầu</p>
      )}
    </div>
  );
}

export default App;
```

Chưa nối ví thì hiện **Kết nối ví để bắt đầu**. Nối xong hiện `Program:` và đúng Program ID vừa deploy. `key` là địa chỉ ví, nên đổi ví thì phần này dựng lại từ đầu.

### 2e. Đọc danh sách offer

Trong `src/Offers.tsx`, thay dòng import đầu tiên bằng 3 dòng:

```tsx
import { useEffect, useState } from "react";
import { AnchorProvider, Program } from "@anchor-lang/core";
import type { IdlAccounts, ProgramAccount } from "@anchor-lang/core";
```

Thêm ngay dưới các dòng import:

```tsx
type Offer = ProgramAccount<IdlAccounts<Escrow>["escrow"]>;

// Cả 2 mint của bài đều có 6 decimals
const UNIT = 1_000_000;

function short(key: { toBase58(): string }) {
  const text = key.toBase58();
  return `${text.slice(0, 4)}…${text.slice(-4)}`;
}
```

Xóa dòng `return <p …>` và gõ vào chỗ đó:

```tsx
  const [offers, setOffers] = useState<Offer[]>([]);
  const mine = offers.filter((offer) => offer.account.maker.equals(wallet.publicKey));

  async function load() {
    setOffers(await program.account.escrow.all());
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <div className="card grid grid-cols-3 divide-x divide-line">
        <div className="px-6 py-5">
          <span className="tag">Offer đang mở</span>
          <strong className="stat">{offers.length}</strong>
        </div>
        <div className="px-6 py-5">
          <span className="tag">Của bạn</span>
          <strong className="stat">{mine.length}</strong>
        </div>
        <div className="px-6 py-5">
          <span className="tag">Ví</span>
          <code className="mt-4 block text-dim">{short(wallet.publicKey)}</code>
        </div>
      </div>
      {offers.length === 0 && <p className="card p-6 text-dim">Chưa có offer nào đang mở.</p>}
      {offers.map((offer) => (
        <section key={offer.publicKey.toBase58()} className="card">
          <div className="flex items-center gap-6 p-6">
            <div>
              <span className="tag">Maker gửi · {short(offer.account.mintA)}</span>
              <strong className="stat">{offer.account.offeredAmount.toNumber() / UNIT}</strong>
            </div>
            <span className="text-2xl text-sol-purple">→</span>
            <div>
              <span className="tag">Maker nhận · {short(offer.account.mintB)}</span>
              <strong className="stat">{offer.account.wantedAmount.toNumber() / UNIT}</strong>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-line px-6 py-4">
            <code className="text-sm text-dim">maker {short(offer.account.maker)}</code>
          </div>
        </section>
      ))}
    </>
  );
```

Trang hiện 3 ô **Offer đang mở**, **Của bạn**, **Ví** và khung **Chưa có offer nào đang mở.** Số trên chain là đơn vị nhỏ nhất nên phải chia cho `UNIT`. Hằng số này chỉ đúng khi cả 2 mint có 6 decimals.

Project giờ giống [`checkpoint-2`](../../projects/escrow/frontend/checkpoint-2/README.md).

<a id="fe-3"></a>
## Bước 3 — Tạo offer

**Khái niệm:** [vòng đời của một giao dịch](./lessons.md#94-gửi-giao-dịch)

### 3a. Thêm import

Trong `src/Offers.tsx`, thêm `BN` vào import của Anchor:

```tsx
import { AnchorProvider, BN, Program } from "@anchor-lang/core";
```

Thêm 2 import:

```tsx
import { getAssociatedTokenAddressSync, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { PublicKey } from "@solana/web3.js";
```

### 3b. Hàm `make`

Thêm ngay trước `return (` cuối component:

```tsx
  function make(form: FormData) {
    const mintA = new PublicKey(String(form.get("mintA")));
    const mintB = new PublicKey(String(form.get("mintB")));

    return program.methods
      .make(
        new BN(Date.now()),
        new BN(Math.round(Number(form.get("offered")) * UNIT)),
        new BN(Math.round(Number(form.get("wanted")) * UNIT)),
      )
      .accountsPartial({
        maker: wallet.publicKey,
        mintA,
        mintB,
        makerAtaA: getAssociatedTokenAddressSync(mintA, wallet.publicKey),
        tokenProgram: TOKEN_PROGRAM_ID,
      })
      .rpc();
  }
```

`seed` lấy giờ hiện tại cho khỏi trùng. Escrow PDA và vault không cần điền vì Anchor tự tính từ IDL. Lúc này `pnpm run build` báo `'make' is declared but its value is never read`; hết lỗi sau bước 3d.

### 3c. Hàm `run`

Thêm ngay dưới dòng import đầu tiên:

```tsx
import type { FormEvent } from "react";
```

Thêm dưới dòng `type Offer = …`:

```tsx
type Tx = { message: string; style: string; signature?: string };
```

Thêm dưới dòng `const [offers, …]`:

```tsx
  const [tx, setTx] = useState<Tx>();
  const [busy, setBusy] = useState(false);
```

Thêm ngay trước `function make`:

```tsx
  async function run(send: () => Promise<string>) {
    setBusy(true);
    setTx({ message: "Đang chờ ví ký và mạng xác nhận", style: "border-sol-purple/80" });
    try {
      const signature = await send();
      await load();
      setTx({ message: "Giao dịch đã được xác nhận", style: "border-sol-green/50", signature });
    } catch (error) {
      setTx({ message: String(error), style: "border-danger/50 text-danger" });
    }
    setBusy(false);
  }
```

`run` dùng chung cho cả 3 nút: báo đang chờ, gửi, đọc lại danh sách sau khi mạng xác nhận, rồi báo kết quả. `busy` khóa nút để không gửi 2 lần.

### 3d. Form và thẻ giao dịch

Thêm ngay trước `return (` cuối component:

```tsx
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    run(() => make(form));
  }
```

Trong `return`, thêm ngay trước dòng `{offers.length === 0 && …}`:

```tsx
      {tx && (
        <div className={`card flex items-center justify-between gap-4 p-6 ${tx.style}`}>
          <div>
            <span className="tag">Giao dịch</span>
            <p className="mt-2">{tx.message}</p>
          </div>
          {tx.signature && (
            <a
              href={`https://explorer.solana.com/tx/${tx.signature}?cluster=devnet`}
              target="_blank"
              className="pill font-mono"
            >
              {tx.signature.slice(0, 4)}…{tx.signature.slice(-4)} · Explorer ↗
            </a>
          )}
        </div>
      )}
      <form onSubmit={submit} className="card p-6">
        <span className="tag">Tạo offer</span>
        <div className="my-4 grid grid-cols-[2fr_1fr] gap-4">
          <label className="tag">
            Mint A (bạn gửi)
            <input name="mintA" placeholder="Địa chỉ mint" required className="input" />
          </label>
          <label className="tag">
            Số lượng A
            <input name="offered" placeholder="100" required className="input" />
          </label>
          <label className="tag">
            Mint B (bạn muốn nhận)
            <input name="mintB" placeholder="Địa chỉ mint" required className="input" />
          </label>
          <label className="tag">
            Số lượng B
            <input name="wanted" placeholder="250" required className="input" />
          </label>
        </div>
        <button disabled={busy} className="pill pill-white">
          Khóa token A và tạo offer
        </button>
      </form>
```

`pnpm run build` hết lỗi. Thử trên trang:

1. Điền `MINT_A`, số lượng `0`, `MINT_B`, số lượng `2.5` rồi bấm **Khóa token A và tạo offer**. Thẻ viền đỏ hiện `Error Message: Số lượng offer và wanted phải lớn hơn 0.`, đúng dòng chữ bạn viết trong program ở Module 8.
2. Sửa `0` thành `100`, bấm lại và duyệt trong Phantom. Thẻ viền xanh **Giao dịch đã được xác nhận**, danh sách có offer `100 → 2.5`. Bấm **Explorer ↗** để xem giao dịch trên Devnet.

Project giờ giống [`checkpoint-3`](../../projects/escrow/frontend/checkpoint-3/README.md).

<a id="fe-4"></a>
## Bước 4 — Hoàn lại

**Khái niệm:** [hoàn lại và nhận offer](./lessons.md#95-hoàn-lại-và-nhận-offer)

Trong `src/Offers.tsx`, thêm ngay trước `return (` cuối component:

```tsx
  function refund(offer: Offer) {
    const { mintA } = offer.account;

    return program.methods
      .refund()
      .accountsPartial({
        maker: wallet.publicKey,
        escrow: offer.publicKey,
        mintA,
        makerAtaA: getAssociatedTokenAddressSync(mintA, wallet.publicKey),
        tokenProgram: TOKEN_PROGRAM_ID,
      })
      .rpc();
  }
```

Nhãn của offer: trong khung offer, thêm sau ô **Maker nhận**, ngay trước `</div>` đóng hàng trên:

```tsx
            <span className={`pill ml-auto ${mine.includes(offer) ? "pill-purple" : "pill-green"}`}>
              {mine.includes(offer) ? "Offer của bạn" : "Đang mở"}
            </span>
```

Nút hoàn lại: thêm ngay dưới dòng `<code …>maker …</code>`:

```tsx
            {mine.includes(offer) && (
              <button disabled={busy} onClick={() => run(() => refund(offer))} className="pill">
                Hoàn lại token A
              </button>
            )}
```

Offer của bạn có nhãn tím và nút **Hoàn lại token A**. Bấm rồi duyệt: offer biến mất, 100 token A về lại ví.

<a id="fe-5"></a>
## Bước 5 — Nhận offer

**Khái niệm:** [hoàn lại và nhận offer](./lessons.md#95-hoàn-lại-và-nhận-offer)

### 5a. Hàm `take`

Thay dòng import của `@solana/spl-token`:

```tsx
import {
  createAssociatedTokenAccountIdempotentInstruction,
  getAssociatedTokenAddressSync,
  TOKEN_PROGRAM_ID,
} from "@solana/spl-token";
```

Thêm ngay trước `return (` cuối component:

```tsx
  function take(offer: Offer) {
    const { maker, mintA, mintB } = offer.account;
    const taker = wallet.publicKey;
    const takerAtaA = getAssociatedTokenAddressSync(mintA, taker);
    const takerAtaB = getAssociatedTokenAddressSync(mintB, taker);
    const makerAtaB = getAssociatedTokenAddressSync(mintB, maker);

    return program.methods
      .take()
      .accountsPartial({
        taker,
        maker,
        escrow: offer.publicKey,
        mintA,
        mintB,
        takerAtaA,
        takerAtaB,
        makerAtaB,
        tokenProgram: TOKEN_PROGRAM_ID,
      })
      .preInstructions([
        createAssociatedTokenAccountIdempotentInstruction(taker, takerAtaA, taker, mintA),
        createAssociatedTokenAccountIdempotentInstruction(taker, makerAtaB, maker, mintB),
      ])
      .rpc();
  }
```

Người nhận có thể chưa có token account A, người tạo có thể chưa có token account B. Hai instruction chạy trước sẽ tạo chúng, có rồi thì bỏ qua. Tất cả nằm trong một giao dịch, ký một lần.

### 5b. Nút nhận

Thêm ngay dưới khối nút **Hoàn lại token A**:

```tsx
            {!mine.includes(offer) && (
              <button disabled={busy} onClick={() => run(() => take(offer))} className="pill pill-white">
                Nhận offer
              </button>
            )}
```

`pnpm run build` không lỗi. `src/Offers.tsx` giờ giống bản `final`.

### 5c. Hai ví đổi token cho nhau

1. Với account 1, tạo lại offer `100` đổi `2.5`.
2. Đổi Phantom sang account 2. Trên trang bấm nút ví, chọn **Disconnect** rồi kết nối lại.
3. Offer giờ có nhãn xanh **Đang mở** và nút **Nhận offer**. Bấm rồi duyệt: offer biến mất.

Kiểm tra số dư ở terminal của `escrow`:

```bash
spl-token balance $MINT_A --owner $TAKER
spl-token balance $MINT_B --owner $MAKER
```

Kết quả là `100` và `2.5`.

## Khi gặp lỗi

| Hiện tượng | Nguyên nhân và cách sửa |
| --- | --- |
| Trang trắng, console báo `Buffer is not defined` | `import "./polyfills.ts"` chưa phải dòng đầu tiên của `src/main.tsx` |
| Build báo không tìm thấy `./idl/escrow.json` | Chưa chép IDL, làm lại bước 2c |
| Số dư của mint là 0 trong khi vừa mint | Phantom đang ở mạng khác, hoặc mint cho sai địa chỉ; kiểm tra Testnet Mode và biến `MAKER`, `TAKER` |
| Thẻ đỏ báo `This program may not be used for executing instructions` hoặc program không tồn tại | IDL có Program ID khác bản đã deploy; chép lại IDL sau khi deploy |
| Thẻ đỏ báo người dùng từ chối | Bạn bấm từ chối trong Phantom; bấm lại nút là được |
| Danh sách đứng ở 0, console báo lỗi `429` | RPC công khai của Devnet đang giới hạn số lần gọi; chờ một lát rồi tải lại trang |
