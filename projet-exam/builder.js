
import fs from "fs";
import { articles } from "./data.js";
import { layout } from "./layout.js";
import { slugify, truncate, countWords, escapeHTML } from "./stringUtils.js";

const dist = "./dist";
if (!fs.existsSync(dist)) fs.mkdirSync(dist);

// retourne l'auteur qui a le plus d'articles dans le tableau
function trouverTopAuteur(data) {
  const compteur = {};
  for (let i = 0; i < data.length; i++) {
    const nom = data[i].author;
    compteur[nom] = (compteur[nom] || 0) + 1;
  }
  let top = "";
  let max = 0;
  for (const nom in compteur) {
    if (compteur[nom] > max) { max = compteur[nom]; top = nom; }
  }
  return top;
}

function generateStatsPage(data) {
  const nb = data.length;
  let nbMots = 0;
  for (let i = 0; i < data.length; i++) nbMots += countWords(data[i].content);
  const moyenne = Math.round(nbMots / nb);

  const body = `
    <h1>Analyse du Blog</h1>
    <div class="stats-box">
      <div class="stat-item"><strong>${nb}</strong><br>Articles</div>
      <div class="stat-item"><strong>${nbMots}</strong><br>Mots au total</div>
      <div class="stat-item"><strong>${moyenne}</strong><br>Mots / article</div>
      <div class="stat-item"><strong>${trouverTopAuteur(data)}</strong><br>Auteur principal</div>
    </div>
  `;
  return layout("Statistiques", body);
}

function generateArchivesPage(data) {
  let html = "";
  for (let i = 0; i < data.length; i++) {
    const a = data[i];
    html += `
      <li>
        <strong>${a.date}</strong> :
        <a href="${slugify(a.title)}.html">${escapeHTML(a.title)}</a>
        (${countWords(a.content)} mots)
      </li>`;
  }
  return layout("Archives", `<h1>Tous les articles</h1><ul>${html}</ul>`);
}

export const build = () => {
  let cartes = "";
  for (let i = 0; i < articles.length; i++) {
    const a = articles[i];
    cartes += `
      <div class="card">
        <h2>${escapeHTML(a.title)}</h2>
        <p>${truncate(a.content, 100)}</p>
        <a href="${slugify(a.title)}.html">Lire l'article</a>
      </div>`;
  }
  fs.writeFileSync(`${dist}/index.html`, layout("Accueil", "<h1>Dernières publications</h1>" + cartes));
  fs.writeFileSync(`${dist}/archives.html`, generateArchivesPage(articles));
  fs.writeFileSync(`${dist}/stats.html`, generateStatsPage(articles));
  fs.writeFileSync(
    `${dist}/a-propos.html`,
    layout("À Propos", `<h1>À propos</h1><p>Ce projet démontre un des potentiels utilisation de Node.js. Finalement, la limite restera toujours votre créativité et imagination. Cela dit, il faut Penser, Travailler et Impacter !</p>`)
  );

  for (let i = 0; i < articles.length; i++) {
    const a = articles[i];
    const corps = `
      <img src="data:image/png;base64,${a.image}" style="width:100%; border-radius:8px;">
      <h1>${escapeHTML(a.title)}</h1>
      <p><em>Par ${a.author} le ${a.date}</em></p>
      <div style="background: white; padding: 20px; border-radius: 8px;">${a.content}</div>
    `;
    fs.writeFileSync(`${dist}/${slugify(a.title)}.html`, layout(a.title, corps));
  }

  console.log("✨ Site web statique généré avec succès dans le répertoire /dist !");
};