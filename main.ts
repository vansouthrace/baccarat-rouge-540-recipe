import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `An inspired-by Baccarat Rouge 540 for home blending, 10 mL at 20%. Source from a fragrance supplier: saffron absolute, jasmine absolute, amberwood, ambergris accord, fir balsam absolute, cedarwood Virginia, sugar-cane absolute (or ethyl maltol 10% for the spun-sugar sweetness), ambroxan 10%, low-atranol oakmoss absolute, perfumer's alcohol. Blend, base first: oakmoss 2 drops, fir balsam 4, cedarwood 6, amberwood 6, ambergris 3, ambroxan 10% 8, sugar cane 3; then heart and top: jasmine 6, saffron 2. 40 drops, about 2 mL. Add alcohol to 10 mL in an amber glass bottle, shake, macerate 4-6 weeks dark and cool, shaking weekly. Judge on skin, not paper: it should open bright saffron-jasmine and settle into warm amberwood-balsam. 2 sprays, pulse points. Store dark and cool, 12 months.`;

const MAX_CHARS = 1000;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
