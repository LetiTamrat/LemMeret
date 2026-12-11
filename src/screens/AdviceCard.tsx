import { CheckCircle, Flask, Info, Signpost, Warning, WarningCircle } from "@phosphor-icons/react";
import type { Ref } from "react";
import { cropById, productById, type Lang, type Names } from "../data";
import { labCode, limeCostBirr, type AdviceItem, type SoilRecord } from "../engine";
import { Mark } from "../components/Chrome";
import { ProductTile } from "../components/ProductTile";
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
        <WarningCircle size={20} weight="fill" aria-hidden="true" className="ico" />
        {t("verdictAcid", { ph })}
      </div>
    ) : a.status === "alk" ? (
      <div className="verdict alk">
        <Info size={20} weight="fill" aria-hidden="true" className="ico" />
        {t("verdictAlk", { ph })}
      </div>
    ) : (
      <div className="verdict ok">
        <CheckCircle size={20} weight="fill" aria-hidden="true" className="ico" />
        {t("verdictOk", { ph })}
      </div>
    );

  const qtyText = (it: AdviceItem) =>
    it.product === "lime"
      ? t("quintals", { n: fmtQty(it.qty) })
      : t(it.qty === 1 ? "bagsOne" : "bagsOther", { n: it.qty });

  return (
    <article className="card" aria-label={t("cardTitle")} ref={cardRef}>
      <div className="card-hd">
        <span className="t">
          <Mark size={24} />
          {t("cardTitle")}
        </span>
        {crop && <span className="et">{otherNames(crop.names, lang)}</span>}
      </div>
      <div className="who">
        <b>{r.farmer}</b>
        <span>
          {r.kebele} · {crop ? name(crop.names) : r.crop} · {fmtQty(r.size)}{" "}
          {t(r.unit === "ha" ? "unitHa" : "unitTimad")} ({a.ha.toFixed(2)} ha)
          <br />
          {fmtDate(r.createdAt)}, {fmtTime(r.createdAt)}
        </span>
      </div>
      {verdict}
      <div className="items">
        {a.items.map((it) => {
          const p = productById(it.product);
          const cost = it.product === "lime" ? limeCostBirr(it.qty, settings.limePriceBirr) : null;
          return (
            <div className="item" key={it.product}>
              <ProductTile id={it.product} />
              <div>
                <h3>{name(p.names)}</h3>
                <div className="q">{qtyText(it)}</div>
                <div className="lang et">{otherNames(p.names, lang)}</div>
                {it.product === "lime" ? (
                  <div className="detail">
                    <span>{t("limePerHa", { rate: it.perHa.toFixed(1) })}</span>
                    {cost != null && (
                      <span>
                        {t("limeCost", { cost: fmtNum(cost) })} <SampleTag />
                      </span>
                    )}
                    <span>{t("limeHow")}</span>
                  </div>
                ) : (
                  <div className="detail">
                    <span>{t("fertRate", { rate: it.rateKgHa })}</span>
                    <SampleTag />
                  </div>
                )}
                {!it.inStock && (
                  <div className="oos">
                    <Warning size={16} weight="fill" aria-hidden="true" className="ico" />
                    {t("notInStock")}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {a.referral === "advisor" && a.calcPh != null && (
        <div className="note warn">
          <Signpost size={18} aria-hidden="true" className="ico" />
          <span>{t("referAdvisor", { ph, calc: fmtPh(a.calcPh) })}</span>
        </div>
      )}
      {a.referral === "agent" && (
        <div className="note warn">
          <Signpost size={18} aria-hidden="true" className="ico" />
          <span>{t("referAgent")}</span>
        </div>
      )}
      {a.lab && (
        <div className="note">
          <Flask size={18} aria-hidden="true" className="ico" />
          <span>
            <b>{t("labTitle")}</b> {t("labText", { code: labCode(r.id) })}
          </span>
        </div>
      )}
      <p className="cardnote">
        <Info size={16} aria-hidden="true" className="ico" />
        <span>{t("cardSampleNote")}</span>
      </p>
    </article>
  );
}
