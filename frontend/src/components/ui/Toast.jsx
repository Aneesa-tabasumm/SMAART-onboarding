import { useEffect } from 'react';

// Minimal toast — auto-dismisses after 3s. Used for save confirmations/errors.
export function Toast({ message, tone = 'success', onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  if (!message) return null;

  return <div className={`toast ${tone === 'error' ? 'error' : ''}`}>{message}</div>;
}
