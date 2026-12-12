import { CheckCircle, ImageSquare, Printer, ShareNetwork } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import type { SoilRecord } from "../engine";
import { SharePoster } from "../components/SharePoster";
import { useI18n } from "../i18n";
import { shareOrCopy, shareOrDownloadImage } from "../lib/browser";
import { posterFontCSS } from "../lib/posterFonts";
import { pdfTitle } from "../lib/printModel";
import { adviceText } from "../lib/shareText";

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

/**
 * Print the full card, share it as text (for SMS later), or share a poster picture.
 * Nothing leaves the phone unless the clerk shares it.
 */
export function CardActions({ record }: { record: SoilRecord }) {
  const { t, name } = useI18n();
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [poster, setPoster] = useState(false);
  const posterRef = useRef<HTMLDivElement>(null);

  // The page title becomes the file name when the clerk chooses "Save as PDF".
  const print = () => {
    const old = document.title;
    document.title = pdfTitle(record);
    const restore = () => {
      document.title = old;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.print();
  };

  const shareText = async () => {
    setMsg("");
    const r = await shareOrCopy(t("cardTitle"), adviceText(record, t, name));
    setMsg(r === "copied" ? t("copiedText") : r === "failed" ? t("shareFailed") : "");
  };

  const shareImage = async () => {
    setMsg("");
    setBusy(true);
    try {
      // Loaded only when needed, to keep the app small.
      const [{ toBlob }, fontEmbedCSS] = await Promise.all([
        import("html-to-image"),
        posterFontCSS(),
      ]);
      flushSync(() => setPoster(true));
      await document.fonts.ready;
      await nextFrame();
      const node = posterRef.current;
      if (!node) throw new Error("poster not rendered");
      const blob = await toBlob(node, { width: 1080, height: 1350, pixelRatio: 1, fontEmbedCSS });
      if (!blob) throw new Error("no image");
      const safe = record.farmer.replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 30);
      const r = await shareOrDownloadImage(blob, `lemmeret-${safe}.png`, t("cardTitle"));
      setMsg(r === "downloaded" ? t("imageSaved") : "");
    } catch {
      setMsg(t("shareFailed"));
    } finally {
      setPoster(false);
      setBusy(false);
    }
  };

  return (
    <>
      <div className="cardactions" role="group" aria-label={t("cardActions")}>
        <button className="btn alt" type="button" onClick={print}>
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
      {poster &&
        createPortal(
          <div className="poster-stage" aria-hidden="true">
            <SharePoster record={record} posterRef={posterRef} />
          </div>,
          document.body,
        )}
    </>
  );
}
