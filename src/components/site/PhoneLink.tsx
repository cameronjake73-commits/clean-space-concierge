import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site-config";

/**
 * Phone number that opens a WhatsApp chat (desktop + mobile).
 * If WhatsApp doesn't take over the tab, we fall back to the phone dialler.
 */
export function PhoneLink({
  className = "",
  children,
  message = "Hi Clean Space UK, I'd like to ask about a clean.",
}: {
  className?: string;
  children?: React.ReactNode;
  message?: string;
}) {
  const href = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const opened = window.open(href, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = `tel:${PHONE_TEL}`;
      return;
    }
    // If WhatsApp isn't installed/available the new context closes straight away.
    window.setTimeout(() => {
      try {
        if (opened.closed) window.location.href = `tel:${PHONE_TEL}`;
      } catch {
        /* cross-origin — WhatsApp opened fine */
      }
    }, 1500);
  }

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={`Message Clean Space UK on WhatsApp at ${PHONE_DISPLAY}`}
      className={className}
    >
      {children ?? PHONE_DISPLAY}
    </a>
  );
}
