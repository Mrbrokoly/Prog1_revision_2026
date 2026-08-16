// Econdage d'image en base 64 et décodage


import fs from "fs";
import path from "path";

export const encodeImageToBase64 = (chemin) => {
  const buf = fs.readFileSync(chemin);
  return buf.toString("base64");
};

export const decodeBase64ToImage = (b64, dest) => {
  const buf = Buffer.from(b64, "base64");
  const dossier = path.dirname(dest);
  if (!fs.existsSync(dossier)) fs.mkdirSync(dossier, { recursive: true });
  fs.writeFileSync(dest, buf);
  console.log(`Image restaurée : ${dest}`);
};