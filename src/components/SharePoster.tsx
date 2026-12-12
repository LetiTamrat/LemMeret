import { Plant } from "@phosphor-icons/react";
import type { Ref } from "react";
import { cropById } from "../data";
import type { SoilRecord } from "../engine";
import { useI18n } from "../i18n";
import { fmtDate, fmtPh, fmtQty } from "../lib/format";
import { DOT_COLS, posterModel } from "../lib/poster";
import { useApp } from "../store/AppState";

const W = 1080;
const PAD = 72;
const GAP = 32;
const ROWS = 4;

/** Font size that fits a number into its column. */
function fitSize(text: string, columns: number, max: number): number {
  const col = (W - PAD * 2 - GAP * (columns - 1)) / columns;
  return Math.min(max, Math.floor(col / (text.length * 0.6)));
}

/**
 * The picture a farmer gets on their phone. Built like a poster: a status colour,
 * one big reading, big quantities and as few words as possible.
 */
export function SharePoster({
  record,
  posterRef,
}: {
  record: SoilRecord;
  posterRef: Ref<HTMLDivElement>;
}) {
  const { t, name } = useI18n();
  const { settings } = useApp();
  const m = posterModel(record);
  const crop = cropById(record.crop);
  const unit = t(record.unit === "ha" ? "unitHa" : "unitTimad");
  const n = Math.max(1, m.items.length);
  const pct = (ph: number) => ((ph - 3) / 7) * 100;

  return (
    <div className="poster" data-status={m.status} ref={posterRef}>
      <div className="p-top">
        <span className="p-brand">
          <span className="p-mark">
            <Plant weight="fill" size={30} />
          </span>
          LemMeret
        </span>
        <span>{fmtDate(record.createdAt)}</span>
      </div>

      <div className="p-who">
        <b>{record.farmer}</b>
        <span>
          {record.kebele} · {crop ? name(crop.names) : record.crop} · {fmtQty(record.size)} {unit}
        </span>
      </div>

      <div className="p-status">
        <span>{t(m.statusKey)}</span>
        <div className="p-ph">
          <small>pH</small>
          {fmtPh(m.ph)}
        </div>
      </div>

      <div className="p-scale">
        <div className="p-dots">
          {Array.from({ length: ROWS }).flatMap((_, r) =>
            DOT_COLS.map((v) => (
              <i
                key={`${r}-${v}`}
                className={v <= m.ph ? "on" : v < settings.cutoffPh ? "acidzone" : undefined}
              />
            )),
          )}
        </div>
        <div className="p-ticks">
          <span style={{ left: "0%" }}>3</span>
          <span className="cut" style={{ left: `${pct(settings.cutoffPh)}%` }}>
            {t("posterCutoff", { cut: settings.cutoffPh.toFixed(1) })}
          </span>
          <span style={{ left: "100%" }}>10</span>
        </div>
      </div>

      {m.items.length > 0 && (
        <div className="p-items" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {m.items.map((it) => {
            const q = fmtQty(it.qty);
            return (
              <div key={it.product}>
                <span className="p-code">
                  {it.product === "lime" ? t("posterLimeLabel") : it.code}
                </span>
                <span className="p-qty" style={{ fontSize: fitSize(q, n, 160) }}>
                  {q}
                </span>
                <span className="p-unit">{t(it.unitKey)}</span>
              </div>
            );
          })}
        </div>
      )}

      <div className="p-notes">
        {m.notes.map((note) => (
          <span key={note.key} className={note.key === "posterSample" ? "outline" : undefined}>
            {t(note.key, note.vars)}
          </span>
        ))}
      </div>
    </div>
  );
}
