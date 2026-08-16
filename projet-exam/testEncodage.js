// test.js

import fs from "fs";
import path from "path";
import { encodeImageToBase64, decodeBase64ToImage } from "./imageUtils.js";

// on récupère tous les fichiers du dossier images
const fichiers = fs.readdirSync("./image");

for (let i = 0; i < fichiers.length; i++) {
  const nom = fichiers[i];
  const src = `./image/${nom}`;
  const dest = `./output/${nom}`;

  console.log(`\n--- Test : ${nom} ---`);

  const b64 = encodeImageToBase64(src);
  console.log("50 premiers caractères :", b64.substring(0, 50));
  console.log("Longueur :", b64.length);

  decodeBase64ToImage(b64, dest);

  const original = fs.readFileSync(src);
  const restaure = fs.readFileSync(dest);
  console.log("Fichiers identiques :", original.equals(restaure));
}