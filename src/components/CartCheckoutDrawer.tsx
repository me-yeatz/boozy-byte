import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Download,
  Lock,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatPrice, type ComicIssue } from '../data/comicData';

export type DrawerTab = 'cart' | 'checkout' | 'vault';

export interface DownloadedItemLink {
  id: string;
  issueNumber: string;
  title: string;
  quantity: number;
  unitPriceCents: number;
  maxDownloads: number;
  downloadsRemaining: number;
  downloadUrl: string;
}

export interface CompletedOrder {
  orderId: string;
  buyerName: string;
  buyerEmail: string;
  paymentMethod?: 'card' | 'pass';
  createdAt: string;
  expiresAt: string;
  totalCents: number;
  downloads: DownloadedItemLink[];
}

interface CartCheckoutDrawerProps {
  open: boolean;
  initialView: DrawerTab;
  catalog: ComicIssue[];
  cartQuantities: Record<string, number>;
  completedOrders: CompletedOrder[];
  onClose: () => void;
  onRemoveItem: (issueId: string) => void;
  onOrderComplete: (order: CompletedOrder) => void;
  onDownloadUsed: (orderId: string, itemId: string) => void;
  onClearCart: () => void;
}

export default function CartCheckoutDrawer({
  open,
  initialView,
  catalog,
  cartQuantities,
  completedOrders,
  onClose,
  onRemoveItem,
  onOrderComplete,
  onDownloadUsed,
  onClearCart,
}: CartCheckoutDrawerProps) {
  const [drawerTab, setDrawerTab] = useState<DrawerTab>(initialView);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'pass'>('card');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setDrawerTab(initialView);
      setErrorMsg(null);
    }
  }, [open, initialView]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const cartItems = catalog
    .map((issue) => ({
      issue,
      quantity: cartQuantities[issue.id] ? 1 : 0,
    }))
    .filter((entry) => entry.quantity > 0);

  const subtotalCents = cartItems.reduce(
    (sum, entry) => sum + entry.issue.priceCents * entry.quantity,
    0
  );

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (cartItems.length === 0) {
      setErrorMsg('Your cart is empty. Add a PDF issue first.');
      return;
    }

    const trimmedName = buyerName.trim();
    const trimmedEmail = buyerEmail.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name for the PDF license watermark.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerName: trimmedName,
          buyerEmail: trimmedEmail,
          paymentMethod,
          items: cartItems.map((entry) => ({
            id: entry.issue.id,
            quantity: entry.quantity,
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || 'Checkout could not be completed. Please try again.');
        return;
      }

      onOrderComplete(data as CompletedOrder);
      onClearCart();
      setDrawerTab('vault');
    } catch {
      setErrorMsg('Network error reaching checkout service. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSecureDownload = async (orderId: string, item: DownloadedItemLink) => {
    setErrorMsg(null);
    if (item.downloadsRemaining <= 0) {
      setErrorMsg('Maximum secure download limit reached for this edition.');
      return;
    }

    const key = `${orderId}-${item.id}`;
    setDownloadingId(key);
    try {
      const response = await fetch(item.downloadUrl);
      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        setErrorMsg(errBody.error || 'Download token expired or unavailable.');
        return;
      }
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = `Boozy-and-Byte-${item.id}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      onDownloadUsed(orderId, item.id);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
    } catch {
      setErrorMsg('Could not download PDF file. Please retry.');
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart, checkout, and secure PDF download vault"
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#0a1120]/95 shadow-2xl backdrop-blur-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-extrabold text-white">
              {drawerTab === 'vault'
                ? 'Secure Download Vault'
                : drawerTab === 'checkout'
                  ? 'Encrypted Checkout'
                  : 'Comic Cart'}
            </h2>
            <p className="text-xs text-slate-400">
              Boozy &amp; Byte Press · Instant PDF Delivery
            </p>
          </div>

          <button
            type="button"
            aria-label="Close checkout drawer"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="flex gap-2 border-b border-white/10 bg-white/[0.02] px-5 py-2.5">
          <button
            type="button"
            onClick={() => setDrawerTab('cart')}
            className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              drawerTab === 'cart' || drawerTab === 'checkout'
                ? 'bg-gradient-to-r from-[#22e1ff] to-[#16b6ff] text-[#04121a] shadow-[0_8px_20px_-10px_rgba(34,225,255,0.9)]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Cart ({cartItems.length})
          </button>
          <button
            type="button"
            onClick={() => setDrawerTab('vault')}
            className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              drawerTab === 'vault'
                ? 'bg-gradient-to-r from-[#a3ff57] to-[#5fd41f] text-[#06140a] shadow-[0_8px_20px_-10px_rgba(139,240,60,0.9)]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Download Vault ({completedOrders.length})
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {errorMsg && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-rose-500/60 bg-rose-950/50 px-4 py-3 text-xs font-medium text-rose-200"
            >
              {errorMsg}
            </div>
          )}

          {/* TAB 1: CART */}
          {drawerTab === 'cart' && (
            <>
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.03] px-6 py-12 text-center">
                  <ShoppingBag className="h-8 w-8 text-slate-500" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-bold text-white">
                    Your comic bag is empty
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Select any PDF edition from the Store to begin checkout.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map(({ issue }) => (
                    <div
                      key={issue.id}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p
                            className="font-mono text-[11px] font-bold"
                            style={{ color: issue.coverAccentHex }}
                          >
                            {issue.issueNumber}
                          </p>
                          <h3 className="font-display text-sm font-bold text-white">
                            {issue.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {issue.pages} Pages · {issue.fileSizeMb} PDF
                          </p>
                        </div>

                        <button
                          type="button"
                          aria-label={`Remove ${issue.title}`}
                          onClick={() => onRemoveItem(issue.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="font-mono text-xs text-slate-400">
                          DRM-Free Digital License · Qty 1
                        </span>

                        <span className="font-mono text-sm font-bold tabular-nums text-white">
                          {formatPrice(issue.priceCents)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* TAB 2: CHECKOUT FORM */}
          {drawerTab === 'checkout' && (
            <>
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.03] px-6 py-12 text-center">
                  <ShoppingBag className="h-8 w-8 text-slate-500" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-bold text-white">
                    No items selected for checkout
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Add a PDF comic edition from the Store before completing your purchase.
                  </p>
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="font-mono text-xs text-[#00D4FF]">Order Summary</p>
                    <div className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                      {cartItems.map(({ issue }) => (
                        <div key={issue.id} className="flex justify-between">
                          <span>{issue.title}</span>
                          <span className="font-mono tabular-nums text-white">
                            {formatPrice(issue.priceCents)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex justify-between border-t border-white/10 pt-2.5 text-sm font-bold text-white">
                      <span>Total Due</span>
                      <span className="font-mono tabular-nums text-[#4ADE00]">
                        {formatPrice(subtotalCents)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="buyer-name"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Full Name (Stamped on PDF License)
                    </label>
                    <input
                      id="buyer-name"
                      type="text"
                      required
                      maxLength={120}
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00D4FF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="buyer-email"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Email Address (Bound to Signed Download Token)
                    </label>
                    <input
                      id="buyer-email"
                      type="email"
                      required
                      maxLength={160}
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00D4FF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-200">
                      Digital Delivery Payment Method
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                          paymentMethod === 'card'
                            ? 'border-[#00D4FF] bg-[#00D4FF]/10 text-white'
                            : 'border-white/15 bg-white/[0.03] text-slate-400'
                        }`}
                      >
                        <CreditCard className="h-4 w-4" aria-hidden="true" />
                        <span>Digital Card</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('pass')}
                        className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                          paymentMethod === 'pass'
                            ? 'border-[#4ADE00] bg-[#4ADE00]/10 text-white'
                            : 'border-white/15 bg-white/[0.03] text-slate-400'
                        }`}
                      >
                        <Lock className="h-4 w-4" aria-hidden="true" />
                        <span>Reader Pass</span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-400">
                    Checkout runs directly against our server catalog and issues HMAC-SHA256 signed
                    download tokens valid for 24 hours. Your browser immediately unlocks the PDF
                    Vault upon confirmation.
                  </div>
                </form>
              )}
            </>
          )}

          {/* TAB 3: SECURE DOWNLOAD VAULT */}
          {drawerTab === 'vault' && (
            <>
              {completedOrders.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.03] px-6 py-12 text-center">
                  <Lock className="h-8 w-8 text-slate-500" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-bold text-white">
                    No active PDF downloads yet
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Complete a checkout to generate your cryptographically signed PDF comic links.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {completedOrders.map((order) => (
                    <div
                      key={order.orderId}
                      className="rounded-xl border border-[#4ADE00]/40 bg-white/[0.04] p-4"
                    >
                      <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#4ADE00]">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Order {order.orderId} Confirmed</span>
                          </div>
                          <p className="mt-1 text-xs text-slate-300">
                            Licensed to {order.buyerName} ({order.buyerEmail})
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                            Method: {order.paymentMethod === 'pass' ? 'Reader Pass' : 'Digital Card'}
                          </p>
                        </div>
                        <span className="font-mono text-sm font-bold tabular-nums text-white">
                          {formatPrice(order.totalCents)}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2.5">
                        {order.downloads.map((item) => {
                          const isDownloading = downloadingId === `${order.orderId}-${item.id}`;
                          const limitReached = item.downloadsRemaining <= 0;
                          return (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-3"
                            >
                              <div className="min-w-0">
                                <p className="font-mono text-[11px] text-[#00D4FF]">
                                  {item.issueNumber}
                                </p>
                                <p className="truncate text-xs font-bold text-white">
                                  {item.title}
                                </p>
                                <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                                  {item.downloadsRemaining} of {item.maxDownloads} downloads left
                                </p>
                              </div>

                              <button
                                type="button"
                                disabled={isDownloading || limitReached}
                                onClick={() => handleSecureDownload(order.orderId, item)}
                                className="comic-cta-green inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>
                                  {limitReached
                                    ? 'Limit Reached'
                                    : isDownloading
                                      ? 'Downloading...'
                                      : 'Download PDF'}
                                </span>
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      <p className="mt-3 font-mono text-[11px] text-slate-500">
                        Signed token expires {new Date(order.expiresAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Actions */}
        {drawerTab === 'cart' && cartItems.length > 0 && (
          <div className="border-t border-white/10 bg-white/[0.03] px-5 py-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-slate-300">Subtotal</span>
              <span className="font-mono text-lg font-bold tabular-nums text-white">
                {formatPrice(subtotalCents)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerTab('checkout')}
              className="comic-cta-green w-full min-h-[46px] rounded-lg px-5 py-3 text-sm font-bold cursor-pointer"
            >
              Proceed to Secure Checkout
            </button>
          </div>
        )}

        {drawerTab === 'checkout' && cartItems.length > 0 && (
          <div className="flex items-center gap-3 border-t border-white/10 bg-white/[0.03] px-5 py-4">
            <button
              type="button"
              onClick={() => setDrawerTab('cart')}
              className="min-h-[46px] rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              Back
            </button>
            <button
              type="submit"
              form="checkout-form"
              disabled={submitting}
              className="comic-cta-green flex-1 min-h-[46px] rounded-lg px-5 py-2.5 text-sm font-bold cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? 'Generating Signed PDF Links...'
                : `Complete Purchase (${formatPrice(subtotalCents)})`}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
