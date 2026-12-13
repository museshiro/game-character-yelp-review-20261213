// Entry: Your Game Character's One-Line Yelp Review of How You Play
// Review bintang dua dari karakter yang lelah ditabrakkan ke dinding:
// program ini menulis line tersebut (137 karakter) ke /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ He walks me into every wall to check if it's secretly a door, then blames my hitbox — I've survived dragons, but not his curiosity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
