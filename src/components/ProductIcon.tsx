import type { ProductId } from "../data";

/** Picture icons from the prototype: a lime sack and fertiliser bags. */
export function ProductIcon({ id }: { id: ProductId }) {
  if (id === "lime") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M14 18h36l4 36H10z" fill="#f4f1e8" stroke="#5b3a21" strokeWidth="3" />
        <path d="M14 18c4-6 32-6 36 0" fill="#e9e2d0" stroke="#5b3a21" strokeWidth="3" />
        <circle cx="25" cy="36" r="3" fill="#c9c1ad" />
        <circle cx="36" cy="42" r="3" fill="#c9c1ad" />
        <circle cx="40" cy="31" r="2" fill="#c9c1ad" />
      </svg>
    );
  }
  const nps = id === "nps";
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect
        x="12"
        y="10"
        width="40"
        height="46"
        rx="6"
        fill={nps ? "#2f6b3a" : "#c98a1b"}
        stroke="#5b3a21"
        strokeWidth="3"
      />
      <rect x="18" y="22" width="28" height="16" rx="3" fill="#fffdf8" />
      <text
        x="32"
        y="34"
        textAnchor="middle"
        fontSize="10"
        fontWeight="800"
        fill="#2a1d12"
        fontFamily="Manrope,sans-serif"
      >
        {nps ? "NPS" : "UREA"}
      </text>
    </svg>
  );
}
