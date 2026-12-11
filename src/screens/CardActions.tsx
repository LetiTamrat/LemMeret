import { CheckCircle, ImageSquare, Printer, ShareNetwork } from "@phosphor-icons/react";
import { useState, type RefObject } from "react";
import type { SoilRecord } from "../engine";
import { useI18n } from "../i18n";
import { shareOrCopy, shareOrDownloadImage } from "../lib/browser";
import { adviceText } from "../lib/shareText";

/** Print, share as text (for SMS later) and share as a picture. Nothing leaves the phone unless the clerk shares it. */
export function CardActions({
  record,
  cardRef,
}: {
  record: SoilRecord;
  cardRef: RefObject<HTMLElement | null>;
}) {
  const { t, name } = useI18n();
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const shareText = async () => {
    setMsg("");
    const r = await shareOrCopy(t("cardTitle"), adviceText(record, t, name));
    setMsg(r === "copied" ? t("copiedText") : r === "failed" ? t("shareFailed") : "");
  };

  const shareImage = async () => {
    const node = cardRef.current;
    if (!node) return;
    setMsg("");
    setBusy(true);
    node.classList.add("paper");
    try {
      // Loaded only when needed, to keep the app small.
      const { toBlob } = await import("html-to-image");
      const blob = await toBlob(node, { pixelRatio: 2, backgroundColor: "#fffdf8" });
      if (!blob) throw new Error("no image");
      const safe = record.farmer.replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 30);
      const r = await shareOrDownloadImage(blob, `lemmeret-${safe}.png`, t("cardTitle"));
      setMsg(r === "downloaded" ? t("imageSaved") : "");
    } catch {
      setMsg(t("shareFailed"));
    } finally {
      node.classList.remove("paper");
      setBusy(false);
    }
  };

  return (
    <>
      <div className="cardactions" role="group" aria-label={t("cardActions")}>
        <button className="btn alt" type="button" onClick={() => window.print()}>
          <Printer size={20} aria-hidden="true" />
          {t("print")}
        </button>
        <button className="btn alt" type="button" onClick={shareText}>
          <ShareNetwork size={20} aria-hidden="true" />
          {t("shareText")}
        </button>
        <button className="btn alt" type="button" onClick={shareImage} disabled={busy}>
          <ImageSquare size={20} aria-hidden="true" />
          {t("shareImage")}
        </button>
      </div>
      <p className="ok-msg" aria-live="polite">
        {msg && <CheckCircle size={16} weight="fill" aria-hidden="true" className="ico" />}
        {msg}
      </p>
    </>
  );
}
