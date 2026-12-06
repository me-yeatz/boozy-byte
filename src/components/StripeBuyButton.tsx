import { createElement, useEffect } from 'react';

const STRIPE_BUY_BUTTON_SCRIPT = 'https://js.stripe.com/v3/buy-button.js';

interface StripeBuyButtonProps {
  buyButtonId: string;
  publishableKey: string;
  className?: string;
}

function ensureStripeBuyButtonScript() {
  if (typeof document === 'undefined') return;
  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${STRIPE_BUY_BUTTON_SCRIPT}"]`
  );
  if (existing) return;
  const script = document.createElement('script');
  script.src = STRIPE_BUY_BUTTON_SCRIPT;
  script.async = true;
  document.body.appendChild(script);
}

export default function StripeBuyButton({
  buyButtonId,
  publishableKey,
  className,
}: StripeBuyButtonProps) {
  useEffect(() => {
    ensureStripeBuyButtonScript();
  }, []);

  return (
    <div className={className}>
      {createElement('stripe-buy-button', {
        'buy-button-id': buyButtonId,
        'publishable-key': publishableKey,
      })}
    </div>
  );
}
