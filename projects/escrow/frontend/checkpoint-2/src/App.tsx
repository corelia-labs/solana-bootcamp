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
