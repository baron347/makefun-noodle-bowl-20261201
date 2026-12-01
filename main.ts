import { mkdirSync, writeFileSync } from "node:fs";

// One pack, one seriously upgraded bowl: tom yum lime prawn noodles.
// Every recipe line below is written fresh in this session.
const lines = [
  "One Pack, One Seriously Upgraded Bowl: Tom Yum Lime Prawn Noodles",
  "Start with one pack of instant noodles and turn it into a bright, restaurant-worthy bowl.",
  "You will need: 4 large prawns, 1 lime, 1 egg, 1 spring onion, 1 small chilli, a thumb of ginger, 1 tsp tom yum paste, and a handful of bean sprouts.",
  "Boil 400 ml water, stir in the tom yum paste and ginger, then add the noodles and cook for 2 minutes.",
  "Add the prawns and simmer 2 minutes more, until they curl pink and the broth turns fragrant and cloudy.",
  "Crack the egg straight into the broth, leave it 1 minute so the yolk stays soft and runny, then take the pan off the heat.",
  "Squeeze in the lime, scatter the spring onion, chilli and bean sprouts, and serve at once — hot, sour, and seriously upgraded.",
  "Tip: a spoon of chilli oil on top gives the broth a slow, smoky heat that lime alone cannot reach.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n"), "utf8");
