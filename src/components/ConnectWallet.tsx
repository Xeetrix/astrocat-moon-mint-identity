import { useEffect, useState } from "react";
import type { Wallet, WalletAccount } from "@wallet-standard/base";
import type {
  StandardConnectFeature,
  StandardDisconnectFeature,
  StandardEventsFeature,
} from "@wallet-standard/features";
import {
  Check,
  Copy,
  ExternalLink,
  LoaderCircle,
  LogOut,
  ShieldCheck,
  Wallet as WalletIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCopy } from "@/hooks/use-copy";
import { PHANTOM_URL, SOLFLARE_URL } from "@/lib/project";

type SolanaWallet = Wallet & {
  features: StandardConnectFeature & StandardEventsFeature & Partial<StandardDisconnectFeature>;
};

function isSolanaWallet(wallet: Wallet): wallet is SolanaWallet {
  return (
    wallet.chains.some((chain) => chain.startsWith("solana:")) &&
    "standard:connect" in wallet.features &&
    "standard:events" in wallet.features
  );
}

export function ConnectWallet({ className = "" }: { className?: string }) {
  const [wallets, setWallets] = useState<SolanaWallet[]>([]);
  const [selected, setSelected] = useState<SolanaWallet | null>(null);
  const [account, setAccount] = useState<WalletAccount | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { copied, error: copyError, copy } = useCopy();

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    void import("@wallet-standard/app")
      .then(({ getWallets }) => {
        if (disposed) return;
        const registry = getWallets();
        const refresh = () => setWallets(registry.get().filter(isSolanaWallet));
        refresh();
        const offRegister = registry.on("register", refresh);
        const offUnregister = registry.on("unregister", refresh);
        cleanup = () => {
          offRegister();
          offUnregister();
        };
      })
      .catch(() => {
        if (!disposed) setError("Wallet discovery failed. Refresh the page and try again.");
      });
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  useEffect(() => {
    if (!selected) return;
    return selected.features["standard:events"].on("change", ({ accounts }) => {
      if (!accounts) return;
      const next =
        accounts.find((item) => item.chains.some((chain) => chain.startsWith("solana:"))) ?? null;
      setAccount(next);
      if (!next) setSelected(null);
    });
  }, [selected]);

  const connect = async (wallet: SolanaWallet) => {
    setBusy(true);
    setError("");
    try {
      const result = await wallet.features["standard:connect"].connect();
      const next = result.accounts.find((item) =>
        item.chains.some((chain) => chain.startsWith("solana:")),
      );
      if (!next) throw new Error("No Solana account");
      setSelected(wallet);
      setAccount(next);
      setOpen(false);
    } catch {
      setError("Connection was not approved. Unlock your wallet and try again.");
    } finally {
      setBusy(false);
    }
  };

  const disconnect = async () => {
    setBusy(true);
    setError("");
    try {
      await selected?.features["standard:disconnect"]?.disconnect();
      setSelected(null);
      setAccount(null);
      setOpen(false);
    } catch {
      setError("Could not disconnect cleanly. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!busy) {
          setOpen(value);
          setError("");
        }
      }}
    >
      <Button
        variant="outline"
        className={`h-11 shrink-0 whitespace-nowrap rounded-lg border-border bg-card/80 px-4 text-sm font-medium text-foreground hover:border-gold/50 hover:bg-accent hover:text-foreground ${className}`}
        aria-label={account ? "Connected Solana wallet" : "Connect Solana wallet"}
        onClick={() => setOpen(true)}
      >
        <WalletIcon className="h-4 w-4 text-gold" />
        {account ? (
          <span className="font-mono-tabular">
            {account.address.slice(0, 4)}…{account.address.slice(-4)}
          </span>
        ) : (
          <span>Connect Wallet</span>
        )}
      </Button>

      <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl border border-border bg-card text-foreground">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-bold">
            {account ? "Connected Solana Wallet" : "Connect a Solana Wallet"}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {account
              ? `${selected?.name ?? "Solana wallet"} · Read-only address view`
              : "Read-only connection via Wallet Standard. ASTROCAT never requests signatures or transactions here."}
          </DialogDescription>
        </DialogHeader>

        {account ? (
          <div className="space-y-4">
            <div className="rounded-lg border border-border bg-background p-3.5">
              <p className="text-xs text-muted-foreground">Public address</p>
              <p className="font-mono-tabular mt-1 break-all text-sm text-foreground">
                {account.address}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button
                variant="outline"
                onClick={() => void copy(account.address)}
                className="flex-1 rounded-lg border-border bg-background hover:bg-accent"
              >
                {copied ? <Check className="h-4 w-4 text-pump" /> : <Copy className="h-4 w-4" />}
                {copied ? "Address copied" : "Copy address"}
              </Button>
              <Button
                variant="outline"
                disabled={busy}
                onClick={() => void disconnect()}
                className="flex-1 rounded-lg border-border bg-background hover:border-destructive/50 hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
                {busy ? "Disconnecting…" : "Disconnect"}
              </Button>
            </div>
            {copyError && (
              <p role="alert" className="text-xs text-destructive">
                {copyError}
              </p>
            )}
          </div>
        ) : wallets.length ? (
          <div className="grid gap-2.5">
            {wallets.map((wallet) => (
              <Button
                key={wallet.name}
                variant="outline"
                disabled={busy}
                className="h-14 justify-start gap-3 rounded-lg border-border bg-background px-4 text-base text-foreground hover:border-gold/50 hover:bg-accent"
                onClick={() => void connect(wallet)}
              >
                <img
                  src={wallet.icon}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 rounded-md"
                />
                <span>{wallet.name}</span>
                {busy && (
                  <LoaderCircle className="ml-auto h-4 w-4 animate-spin text-gold motion-reduce:animate-none" />
                )}
              </Button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              No Solana browser wallet was detected. Open this site inside your wallet browser or
              install an official extension below.
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-lg border-border bg-background hover:border-gold/50 hover:bg-accent"
              >
                <a href={PHANTOM_URL} target="_blank" rel="noreferrer">
                  Get Phantom <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-lg border-border bg-background hover:border-gold/50 hover:bg-accent"
              >
                <a href={SOLFLARE_URL} target="_blank" rel="noreferrer">
                  Get Solflare <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </div>
        )}

        <div className="flex items-start gap-2.5 rounded-lg border border-border bg-background/70 p-3 text-xs text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <p>
            Safety note: You never need to connect a wallet to read AstroCat Academy, check the
            chart, or use the Meme Maker.
          </p>
        </div>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
