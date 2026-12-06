// The 2027 Chaos Forecast Open — one-line forecast of the 2027 economic crisis.
// Entry: a concrete scene (checkout queue), a number ($14 a dozen eggs),
// and a thing a person would say out loud ("Put two back.").
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "By June 2027, a dozen eggs costs $14, the checkout line stretches past the dairy aisle, and a mother whispers, 'Put two back.'";

// Gate guard: the sealed scorer requires 1–140 UTF-8 chars, not whitespace-only.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} is outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
