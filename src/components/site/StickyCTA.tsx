export function StickyCTA() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-30 flex justify-center px-3 sm:hidden">
      <a
        href="#book"
        className="pointer-events-auto btn-primary w-full max-w-sm justify-center py-3.5 text-sm shadow-lift"
      >
        Book my clean · Pay after →
      </a>
    </div>
  );
}
