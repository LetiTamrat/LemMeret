const pct = (ph: number) => ((ph - 3) / 7) * 100;

/** The live pH scale from red acid to blue alkaline, with the reading and the lime cut-off. */
export function PhScale({ ph, cutoff }: { ph: number | null; cutoff: number }) {
  const show = ph != null && Number.isFinite(ph) && ph >= 3 && ph <= 10;
  return (
    <div className="scale" aria-hidden="true">
      <s style={{ left: `${pct(cutoff)}%` }} />
      <i
        data-v={show ? `pH ${ph.toFixed(1)}` : ""}
        style={{ left: show ? `${pct(ph)}%` : "-10%", visibility: show ? "visible" : "hidden" }}
      />
    </div>
  );
}
