import { useEffect, useState } from "react";
import type { Wallet, WalletAccount } from "@wallet-standard/base";
import type { StandardConnectFeature, StandardDisconnectFeature, StandardEventsFeature } from "@wallet-standard/features";
import { LogOut, Wallet as WalletIcon, LoaderCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type SolanaWallet = Wallet & { features: StandardConnectFeature & StandardEventsFeature & Partial<StandardDisconnectFeature> };

function isSolanaWallet(wallet: Wallet): wallet is SolanaWallet {
  return wallet.chains.some((chain) => chain.startsWith("solana:")) &&
    "standard:connect" in wallet.features && "standard:events" in wallet.features;
}

export function ConnectWallet() {
  const [wallets, setWallets] = useState<SolanaWallet[]>([]);
  const [selected, setSelected] = useState<SolanaWallet | null>(null);
  const [account, setAccount] = useState<WalletAccount | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    void import("@wallet-standard/app").then(({ getWallets }) => {
      if (disposed) return;
      const registry = getWallets();
      const refresh = () => setWallets(registry.get().filter(isSolanaWallet));
      refresh();
      const offRegister = registry.on("register", refresh);
      const offUnregister = registry.on("unregister", refresh);
      cleanup = () => { offRegister(); offUnregister(); };
    }).catch(() => { if (!disposed) setError("Wallet discovery failed. Please refresh and try again."); });
    return () => { disposed = true; cleanup(); };
  }, []);

  useEffect(() => {
    if (!selected) return;
    return selected.features["standard:events"].on("change", ({ accounts }) => {
      if (!accounts) return;
      const next = accounts.find((item) => item.chains.some((chain) => chain.startsWith("solana:"))) ?? null;
      setAccount(next);
      if (!next) setSelected(null);
    });
  }, [selected]);

  const connect = async (wallet: SolanaWallet) => {
    setBusy(true);
    setError("");
    try {
      const result = await wallet.features["standard:connect"].connect();
      const next = result.accounts.find((item) => item.chains.some((chain) => chain.startsWith("solana:")));
      if (!next) throw new Error("No Solana account");
      setSelected(wallet);
      setAccount(next);
      setOpen(false);
    } catch {
      setError("Connection wasn’t approved. Unlock your wallet and try again.");
    } finally { setBusy(false); }
  };

  const disconnect = async () => {
    setBusy(true);
    setError("");
    try {
      await selected?.features["standard:disconnect"]?.disconnect();
      setSelected(null);
      setAccount(null);
      setOpen(false);
    } catch { setError("Couldn’t disconnect. Please try again."); }
    finally { setBusy(false); }
  };

  return (
    <Dialog open={open} onOpenChange={(value) => { if (!busy) { setOpen(value); setError(""); } }}>
      <Button variant="outline" className="h-10 shrink-0 rounded-full border-border/20 bg-accent px-3 text-sm font-medium text-accent-foreground hover:bg-accent/90" aria-label={account ? "Connected wallet" : "Connect Wallet"} title={account ? "Connected wallet" : "Connect Wallet"} onClick={() => setOpen(true)}>
        <WalletIcon />
        {account ? <span>{account.address.slice(0, 4)}…{account.address.slice(-4)}</span> : <span className="hidden min-[380px]:inline">Connect Wallet</span>}
      </Button>
      <DialogContent className="w-[calc(100%-2rem)] max-w-sm rounded-lg border-border/20 bg-card">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl">{account ? "Your wallet" : "Connect Wallet"}</DialogTitle>
          <DialogDescription>{account ? selected?.name : "Solana"}</DialogDescription>
        </DialogHeader>
        {account ? (
          <>
            <p className="break-all rounded-md border border-border bg-background p-3 font-mono text-sm">{account.address}</p>
            <Button variant="outline" disabled={busy} onClick={() => void disconnect()}><LogOut />{busy ? "Disconnecting…" : "Disconnect"}</Button>
          </>
        ) : wallets.length ? (
          <div className="grid gap-3">
            {wallets.map((wallet) => (
              <Button key={wallet.name} variant="outline" disabled={busy} className="h-14 justify-start gap-3 bg-background text-base" onClick={() => void connect(wallet)}>
                <img src={wallet.icon} alt="" className="h-8 w-8 rounded-md" />
                {wallet.name}{busy && <LoaderCircle className="ml-auto animate-spin motion-reduce:animate-none" />}
              </Button>
            ))}
          </div>
        ) : (
          <div className="grid gap-3">
            <p className="text-sm text-muted-foreground">No Solana wallet detected. Open this site in your wallet’s browser or install a wallet.</p>
            <Button asChild variant="outline"><a href="https://phantom.app/" target="_blank" rel="noreferrer">Get Phantom <ExternalLink /></a></Button>
            <Button asChild variant="outline"><a href="https://solflare.com/" target="_blank" rel="noreferrer">Get Solflare <ExternalLink /></a></Button>
          </div>
        )}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      </DialogContent>
    </Dialog>
  );
}