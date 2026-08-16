
import http from "http";
import path from "path";
import fs from "fs";

export const startServer = (port = 3000) => {
  const serveur = http.createServer((req, res) => {
    const fichier = req.url === "/" ? "/index.html" : req.url;
    const chemin = path.join(process.cwd(), "./dist", fichier);

    fs.readFile(chemin, (err, contenu) => {
      if (err) {
        res.writeHead(404);
        res.end("Erreur 404 : Page introuvable !");
        return;
      }
      const ext = path.extname(chemin);
      res.writeHead(200, { "Content-Type": ext === ".html" ? "text/html" : "text/plain" });
      res.end(contenu);
    });
  });

  serveur.listen(port, () => {
    console.log(`🌍 Serveur démarré sur http://localhost:${port}`);
    console.log(`💡 Appuyez sur Ctrl+C pour arrêter.`);
  });
};