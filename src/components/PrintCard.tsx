import { Plant } from "@phosphor-icons/react";
import { cropById, productById, type Lang, type Names, type ProductId } from "../data";
import { labCode, type Bought, type SoilRecord } from "../engine";
import { useI18n } from "../i18n";
import { fmtDate, fmtNum, fmtPh, fmtQty, fmtTime } from "../lib/format";
import { printRows } from "../lib/printModel";
import { REASONS, REASON_KEY, isReason } from "../lib/reasons";
import { useApp } from "../store/AppState";
import { PhScale } from "./PhScale";
import { ProductTile } from "./ProductTile";

const LANGS: Lang[] = ["en", "am", "om"];
const CHOICES: { v: Bought; key: "boughtFull" | "boughtPart" | "boughtNone" }[] = [
  { v: "full", key: "boughtFull" },
  { v: "part", key: "boughtPart" },
  { v: "none", key: "boughtNone" },
];

const Box = ({ on }: { on: boolean }) => (
  <span className={`pc-box${on ? " on" : ""}`} aria-hidden="true" />
);

/**
 * The printed advice card (A4), also used for "Save as PDF".
 * Hidden on screen. Built to be used at the counter: a clear result, a table of what to buy,
 * a purchase record that can be ticked by hand, a signature line and a cut-out lab label.
 */
export function PrintCard({
  r,
  bought,
  reason,
}: {
  r: SoilRecord;
  bought: Partial<Record<ProductId, Bought>>;
  reason: string;
}) {
  const { t, lang, name } = useI18n();
  const { settings } = useApp();
  const a = r.advice;
  const crop = cropById(r.crop);
  const others = (n: Names) =>
    LANGS.filter((l) => l !== lang)
      .map((l) => n[l])
      .join(" · ");
  const rows = printRows(r, settings.limePriceBirr);
  const hasLime = rows.some((x) => x.product === "lime");
  const recorded = a.items.length > 0 && a.items.every((it) => bought[it.product]);
  const unit = t(r.unit === "ha" ? "unitHa" : "unitTimad");
  const statusKey =
    a.status === "acid" ? "posterAcid" : a.status === "alk" ? "posterAlk" : "posterOk";

  return (
    <section className="printcard" aria-hidden="true">
      <header className="pc-head">
        <div className="pc-brand">
          <span className="pc-mark">
            <Plant weight="fill" size={18} />
          </span>
          <div>
            <b>LemMeret</b>
            <span>{t("printTitle")}</span>
          </div>
        </div>
        <dl className="pc-meta">
          <div>
            <dt>{t("printDate")}</dt>
            <dd>
              {fmtDate(r.createdAt)}, {fmtTime(r.createdAt)}
            </dd>
          </div>
          <div>
            <dt>{t("printCounter")}</dt>
            <dd>{settings.counterName}</dd>
          </div>
          <div>
            <dt>{t("printRecordId", { id: "" }).trim()}</dt>
            <dd className="mono">{labCode(r.id).replace("LM-", "#")}</dd>
          </div>
        </dl>
      </header>

      <div className="pc-grid">
        <section className="pc-box-panel">
          <h2>{t("printFarmer")}</h2>
          <dl className="pc-dl">
            <dt>{t("farmerName")}</dt>
            <dd>
              <b>{r.farmer}</b>
            </dd>
            {r.phone && (
              <>
                <dt>{t("printPhone")}</dt>
                <dd>{r.phone}</dd>
              </>
            )}
            <dt>{t("kebele")}</dt>
            <dd>{r.kebele}</dd>
            <dt>{t("crop")}</dt>
            <dd>
              {crop ? name(crop.names) : r.crop}
              {crop && <span className="pc-sub"> {others(crop.names)}</span>}
            </dd>
            <dt>{t("plotSize")}</dt>
            <dd>
              {fmtQty(r.size)} {unit} ({a.ha.toFixed(2)} ha)
            </dd>
          </dl>
        </section>

        <section className={`pc-box-panel pc-result ${a.status}`}>
          <h2>{t("printResult")}</h2>
          <div className="pc-ph">
            <span>{t("printReading")}</span>
            <b>{fmtPh(r.ph)}</b>
          </div>
          <span className="pc-status">{t(statusKey)}</span>
          <div className="pc-scale">
            <PhScale ph={r.ph} cutoff={settings.cutoffPh} />
            <div className="pc-ticks">
              <span>3</span>
              <span>{t("posterCutoff", { cut: settings.cutoffPh.toFixed(1) })}</span>
              <span>10</span>
            </div>
          </div>
        </section>
      </div>

      {a.referral === "advisor" && a.calcPh != null && (
        <p className="pc-alert">{t("referAdvisor", { ph: fmtPh(r.ph), calc: fmtPh(a.calcPh) })}</p>
      )}
      {a.referral === "agent" && <p className="pc-alert">{t("referAgent")}</p>}

      <section>
        <h2 className="pc-h">{t("printAdvice")}</h2>
        <table className="pc-table">
          <thead>
            <tr>
              <th>{t("colProduct")}</th>
              <th className="num">{t("colAmount")}</th>
              <th className="num">{t("colRate")}</th>
              <th className="num">{t("colCost")}</th>
              <th>{t("colStock")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const p = productById(row.product);
              return (
                <tr key={row.product}>
                  <td>
                    <div className="pc-prod">
                      <ProductTile id={row.product} />
                      <div>
                        <b>{name(p.names)}</b>
                        <span className="pc-sub">{others(p.names)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="num pc-amount">
                    {row.product === "lime"
                      ? t("quintals", { n: fmtQty(row.qty) })
                      : t(row.qty === 1 ? "bagsOne" : "bagsOther", { n: row.qty })}
                  </td>
                  <td className="num">
                    {row.rateUnit === "qt"
                      ? t("limePerHa", { rate: row.rate.toFixed(1) })
                      : t("fertRate", { rate: row.rate })}
                    {row.rateUnit === "kg" && <span className="pc-tag">{t("sample")}</span>}
                  </td>
                  <td className="num">
                    {row.cost == null ? (
                      t("notAvailable")
                    ) : (
                      <>
                        {t("printBirr", { n: fmtNum(row.cost) })}
                        <span className="pc-tag">{t("sample")}</span>
                      </>
                    )}
                  </td>
                  <td>{t(row.inStock ? "yes" : "no")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {hasLime && (
        <section>
          <h2 className="pc-h">{t("printHowTitle")}</h2>
          <p className="pc-how">{t("limeHow")}.</p>
        </section>
      )}

      <section className="pc-purchase">
        <h2 className="pc-h">{t("printPurchase")}</h2>
        {!recorded && <p className="pc-hint">{t("printTick")}</p>}
        <table className="pc-table pc-ticks-table">
          <tbody>
            {a.items.map((it) => (
              <tr key={it.product}>
                <td>{name(productById(it.product).names)}</td>
                {CHOICES.map((c) => (
                  <td key={c.v}>
                    <span className="pc-choice">
                      <Box on={bought[it.product] === c.v} />
                      {t(c.key)}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {hasLime && (
          <div className="pc-reason">
            <span>{t("printReason")}</span>
            {recorded && reason ? (
              <b>{isReason(reason) ? t(REASON_KEY[reason]) : reason}</b>
            ) : recorded ? (
              <b>{t("notAvailable")}</b>
            ) : (
              <span className="pc-reasons">
                {REASONS.map((code) => (
                  <span key={code} className="pc-choice">
                    <Box on={false} />
                    {t(REASON_KEY[code])}
                  </span>
                ))}
              </span>
            )}
          </div>
        )}
        <div className="pc-sign">
          <span>{t("printSignature")}</span>
          <span className="pc-line" />
          <span>{t("printDate")}</span>
          <span className="pc-line short" />
        </div>
      </section>

      <footer className="pc-foot">
        <p>{t("printEquation", { cut: settings.cutoffPh.toFixed(1) })}</p>
        <p>
          <b>{t("sample")}:</b> {t("cardSampleNote")}
        </p>
      </footer>

      {a.lab && (
        <section className="pc-lab">
          <p className="pc-cut">{t("printLabCut")}</p>
          <div className="pc-label">
            <div>
              <span className="pc-sub">{t("printLabTitle")}</span>
              <b className="mono">{labCode(r.id)}</b>
            </div>
            <dl>
              <dt>{t("printFarmer")}</dt>
              <dd>{r.farmer}</dd>
              <dt>{t("kebele")}</dt>
              <dd>{r.kebele}</dd>
              <dt>{t("crop")}</dt>
              <dd>{crop ? name(crop.names) : r.crop}</dd>
              <dt>pH</dt>
              <dd>{fmtPh(r.ph)}</dd>
              <dt>{t("printDate")}</dt>
              <dd>{fmtDate(r.createdAt)}</dd>
            </dl>
          </div>
        </section>
      )}
    </section>
  );
}
