// One Pack, One Seriously Upgraded Bowl — make.fun program/v1 entry.
//
// The program writes one recipe text to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). The text is the whole entry: a complete
// upgrade of ONE single pack of instant noodles, with exact amounts for the
// broth boost, protein, vegetables, egg and toppings, timed cooking steps,
// two variation ideas and three tips. Deterministic: no clock, no random,
// no network, no input — two runs write byte-identical output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = [
  'ONE PACK, UPGRADED: TOM YUM LIME PRAWN NOODLES',
  'Broth: 1 pack tom yum noodles + seasoning, 1 tbsp lime juice, 1 tsp fish sauce, 1/2 tsp chilli flakes, 350ml water.',
  'Protein: 8 raw prawns (80g), peeled.',
  'Veg: 4 button mushrooms, sliced; 1 spring onion, sliced.',
  'Egg: 1 egg, soft-boiled 6 min.',
  'Top: 1 tbsp roasted peanuts, crushed; coriander leaves; 1 lime wedge.',
  'Cook: 1) Boil egg 6 min, cool, peel, halve. 2) Boil 350ml water on high; add seasoning and mushrooms; simmer 2 min on medium. 3) Add noodles; cook 2 min on high. 4) Add prawns; cook 2 min until pink. 5) Off heat; stir in lime juice, fish sauce, chilli. 6) Bowl it; top with egg, peanuts, coriander, spring onion, lime wedge.',
  'Variations: Swap prawns for 100g sliced chicken (cook 3 min); add 1 tsp coconut milk for a creamy bowl.',
  'Tips: 1) Lime goes in off the heat or it turns bitter. 2) Do not overcook prawns - pink means done. 3) Eat at once; noodles swell fast.',
].join('\n');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = RECIPE;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} is outside the 1-1000 gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
console.log(`wrote ${entry.length} characters to ${join(outDir, 'entry.txt')}`);
