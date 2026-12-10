import type { Ref } from "react";
import { cropById, productById, type Lang, type Names } from "../data";
import { labCode, limeCostBirr, type AdviceItem, type SoilRecord } from "../engine";
import { ProductIcon } from "../components/ProductIcon";
import { SampleTag } from "../components/SampleTag";
import { useI18n } from "../i18n";
import { fmtDate, fmtNum, fmtPh, fmtQty, fmtTime } from "../lib/format";
import { useApp } from "../store/AppState";

const LANGS: Lang[] = ["en", "am", "om"];

/** The other two languages, shown under the main name so the farmer can read it. */
function otherNames(n: Names, lang: Lang) {
  return LANGS.filter((l) => l !== lang)
    .map((l) => n[l])
    .join(" · ");
}

/** The picture advice card the farmer keeps. */
export function AdviceCard({ r, cardRef }: { r: SoilRecord; cardRef?: Ref<HTMLElement> }) {
  const { t, lang, name } = useI18n();
  const { settings } = useApp();
  const crop = cropById(r.crop);
  const ph = fmtPh(r.ph);
  const a = r.advice;

  const verdict =
    a.status === "acid" ? (
      <div className="verdict acid">
        <span aria-hidden="true">▼</span>
        {t("verdictAcid", { ph })}
      </div>
    ) : a.status === "alk" ? (
      <div className="verdict">
        <span aria-hidden="true">▲</span>
        {t("verdictAlk", { ph })}
      </div>
    ) : (
      <div className="verdict ok">
        <span aria-hidden="true">✓</span>
        {t("verdictOk", { ph })}
      </div>
    );

  const qtyText = (it: AdviceItem) =>
    it.product === "lime"
      ? t("quintals", { n: fmtQty(it.qty) })
      : t(it.qty === 1 ? "bagsOne" : "bagsOther", { n: it.qty });

  return (
    <>
      <article className="card" aria-label={t("cardTitle")} ref={cardRef}>
        <div className="hd">
          <b>{t("cardTitle")}</b>
          {crop && <span className="et">{otherNames(crop.names, lang)}</span>}
        </div>
        <p className="who">
          <b>{r.farmer}</b>
          <br />
          {r.kebele} · {crop ? name(crop.names) : r.crop} · {fmtQty(r.size)}{" "}
          {t(r.unit === "ha" ? "unitHa" : "unitTimad")} ({a.ha.toFixed(2)} ha) ·{" "}
          {fmtDate(r.createdAt)} {fmtTime(r.createdAt)}
        </p>
        {verdict}
        <div className="items">
          {a.items.map((it) => {
            const p = productById(it.product);
            const cost =
              it.product === "lime" ? limeCostBirr(it.qty, settings.limePriceBirr) : null;
            return (
              <div className="item" key={it.product}>
                <ProductIcon id={it.product} />
                <div>
                  <h3>{name(p.names)}</h3>
                  <div className="q">{qtyText(it)}</div>
                  <div className="lang et">{otherNames(p.names, lang)}</div>
                  {it.product === "lime" ? (
                    <div className="small">
                      {t("limePerHa", { rate: it.perHa.toFixed(1) })}
                      {cost != null && (
                        <>
                          {" · "}
                          {t("limeCost", { cost: fmtNum(cost) })} <SampleTag />
                        </>
                      )}
                      {" · "}
                      {t("limeHow")}
                    </div>
                  ) : (
                    <div className="small">
                      {t("fertRate", { rate: it.rateKgHa })} <SampleTag />
                    </div>
                  )}
                  {!it.inStock && <div className="oos">{t("notInStock")}</div>}
                </div>
              </div>
            );
          })}
        </div>
        {a.referral === "advisor" && a.calcPh != null && (
          <div className="lab">{t("referAdvisor", { ph, calc: fmtPh(a.calcPh) })}</div>
        )}
        {a.referral === "agent" && <div className="lab">{t("referAgent")}</div>}
        {a.lab && (
          <div className="lab">
            <b>{t("labTitle")}</b> {t("labText", { code: labCode(r.id) })}
          </div>
        )}
        <p className="cardnote">{t("cardSampleNote")}</p>
      </article>
    </>
  );
}
