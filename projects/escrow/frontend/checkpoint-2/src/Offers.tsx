import { useEffect, useState } from "react";
import { AnchorProvider, Program } from "@anchor-lang/core";
import type { IdlAccounts, ProgramAccount } from "@anchor-lang/core";
import { useConnection } from "@solana/wallet-adapter-react";
import type { AnchorWallet } from "@solana/wallet-adapter-react";
import idl from "./idl/escrow.json";
import type { Escrow } from "./idl/escrow.ts";

type Offer = ProgramAccount<IdlAccounts<Escrow>["escrow"]>;

// Cả 2 mint của bài đều có 6 decimals
const UNIT = 1_000_000;

function short(key: { toBase58(): string }) {
  const text = key.toBase58();
  return `${text.slice(0, 4)}…${text.slice(-4)}`;
}

export function Offers({ wallet }: { wallet: AnchorWallet }) {
  const { connection } = useConnection();
  const provider = new AnchorProvider(connection, wallet, { commitment: "confirmed" });
  const program = new Program<Escrow>(idl as Escrow, provider);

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
}
