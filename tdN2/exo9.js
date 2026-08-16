/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : un nombre 
sorties : la table de multiplication du nombre choisi

Etape 2: Conception 
on va utiliser un boucle for pour faire la division du nombre jusqu'à 10

Etape 3: Pseudo code 
Debut 
Déclarer nombre : nombre
lire nombre
Pour i allant de 0 à 10 pas 1
afficher 'nombre *i = (nombre multiplié par i)'

Fin Pour


Fin

*/
//Etape 4: implementer
const prompt = require('prompt-sync')();
const nombre = +prompt("Veuiller entrer un nombre == ");
for (let i = 0; i <= 10; i++) {
    console.log(`${nombre} * ${i} = ${nombre*i}`);
    
} 