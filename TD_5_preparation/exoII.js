/*
analyse de problème :
entrée:
Liste de commandes (["arrive Alice", "serve", ...]).
sortie:
Pour serve : afficher personne servie. Pour isEmpty : VRAI ou FAUX.
conception:
Utiliser un tableau comme queue (push pour enqueue, shift pour dequeue). Parcourir la liste de commandes et appliquer chaque opération.
Pseudo code:
Debut
file = tableau vide
pour chaque commande dans listeCommandes
si commande commence par "arrive"
extraire nom = commande.split(" ")[1]
file.push(nom)
sinon si commande == "serve"
si file non vide
personne = file.shift()
afficher personne
sinon
sinon si commande == "isEmpty"
si file.length == 0
afficher "VRAI"
sinon
afficher "FAUX"
Fin
Implementation
*/
function traiterFile(listeCommandes) {
const file = [];

for (let commande of listeCommandes) {
   if (commande.startsWith("arrive")) {
   const nom = commande.split(" ")[1];
   file.push(nom);
   } else if (commande === "serve") {
if (file.length > 0) {
const personne = file.shift();
console.log(personne);
}
   } else if (commande === "isEmpty") {
   console.log(file.length === 0 ? "VRAI" : "FAUX");
   }
 }
}
const commandes = ["arrive Alice", "arrive Bob", "serve", "isEmpty", "arrive Carol", "serve", "serve", "isEmpty"];
traiterFile(commandes);