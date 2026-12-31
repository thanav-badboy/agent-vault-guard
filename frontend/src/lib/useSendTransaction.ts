import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { Transaction } from "@solana/web3.js";
import { useCallback, useState } from "react";
import { describeError, explorerTx, isDeclined } from "./chain";

export type TxResult =
  | { kind: "success"; label: string; signature: string; url: string }
  /** Definitely didn't take effect: it was never sent, or it failed on-chain. */
  | { kind: "failed"; label: string; message: string; signature?: string; url?: string }
  /** Reached Phantom, but whether it went through couldn't be established. */
  | { kind: "unknown"; label: string; message: string; signature?: string; url?: string };

/** Opens Phantom for approval, then reports what actually happened on Devnet. */
export function useSendTransaction(onSettled: () => Promise<void> | void) {
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();
  const [pending, setPending] = useState<string | null>(null);
  const [result, setResult] = useState<TxResult | null>(null);

  const send = useCallback(
    async (label: string, build: () => Promise<Transaction>): Promise<boolean> => {
      if (!publicKey) return false;
      setPending(label);
      setResult(null);
      let signature: string | undefined;
      let handedToPhantom = false;
      let failedOnChain = false;
      try {
        const tx = await build();
        const latest = await connection.getLatestBlockhash("confirmed");
        tx.feePayer = publicKey;
        tx.recentBlockhash = latest.blockhash;

        handedToPhantom = true;
        signature = await sendTransaction(tx, connection);
        let onChainError: unknown = null;
        try {
          const { value } = await connection.confirmTransaction(
            { signature, ...latest },
            "confirmed"
          );
          onChainError = value.err;
        } catch (error) {
          // web3.js can reject with the transaction's own on-chain error object.
          if (typeof error !== "object" || error === null || error instanceof Error) throw error;
          onChainError = error;
        }
        if (onChainError) {
          failedOnChain = true;
          throw new Error(JSON.stringify(onChainError));
        }

        setResult({ kind: "success", label, signature, url: explorerTx(signature) });
        return true;
      } catch (error) {
        console.warn(`${label} failed:`, error);
        const declined = handedToPhantom && !signature && isDeclined(error);
        setResult({
          kind: !handedToPhantom || declined || failedOnChain ? "failed" : "unknown",
          label,
          message: declined ? "You declined the request in Phantom. Nothing was sent." : describeError(error),
          signature,
          url: signature ? explorerTx(signature) : undefined,
        });
        return false;
      } finally {
        setPending(null);
        await onSettled();
      }
    },
    [connection, publicKey, sendTransaction, onSettled]
  );

  return { send, pending, result };
}
