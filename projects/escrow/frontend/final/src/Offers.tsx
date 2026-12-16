import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { AnchorProvider, BN, Program } from "@anchor-lang/core";
import type { IdlAccounts, ProgramAccount } from "@anchor-lang/core";
import {
  createAssociatedTokenAccountIdempotentInstruction,
  getAssociatedTokenAddressSync,
  TOKEN_PROGRAM_ID,
} from "@solana/spl-token";
import { useConnection } from "@solana/wallet-adapter-react";
import type { AnchorWallet } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import idl from "./idl/escrow.json";
import type { Escrow } from "./idl/escrow.ts";

type Offer = ProgramAccount<IdlAccounts<Escrow>["escrow"]>;
type Tx = { message: string; style: string; signature?: string };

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
  const [tx, setTx] = useState<Tx>();
  const [busy, setBusy] = useState(false);
  const mine = offers.filter((offer) => offer.account.maker.equals(wallet.publicKey));

  async function load() {
    setOffers(await program.account.escrow.all());
  }

  useEffect(() => {
    load();
  }, []);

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

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    run(() => make(form));
  }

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
            <span className={`pill ml-auto ${mine.includes(offer) ? "pill-purple" : "pill-green"}`}>
              {mine.includes(offer) ? "Offer của bạn" : "Đang mở"}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-line px-6 py-4">
            <code className="text-sm text-dim">maker {short(offer.account.maker)}</code>
            {mine.includes(offer) && (
              <button disabled={busy} onClick={() => run(() => refund(offer))} className="pill">
                Hoàn lại token A
              </button>
            )}
            {!mine.includes(offer) && (
              <button disabled={busy} onClick={() => run(() => take(offer))} className="pill pill-white">
                Nhận offer
              </button>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
