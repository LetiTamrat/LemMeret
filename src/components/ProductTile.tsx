import type { ProductId } from "../data";

const CODE: Record<ProductId, string> = { lime: "LIME", nps: "NPS", urea: "UREA" };

/**
 * Product tile with the code printed on the bag.
 * Replace with real product photos from EABC in the pilot.
 */
export function ProductTile({ id }: { id: ProductId }) {
  return (
    <span className={`ptile ${id}`} aria-hidden="true">
      {CODE[id]}
    </span>
  );
}
