/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : Un nombre A et B 
sorties : A est diviseur de B 
entrées : Un nombre 
sorties : ce nombre est pair ou impair 

Etape 2: Conception 
On va utiliser modulo pour obtenir le reste de la division dans les deux cas 
et une structure conditionnelle simple.

Etape 3: Pseudo code 
Debut
Déclarer A : nombre
Déclarer B : nombre 
Déclarer nombre : nombre
LIre A 
LIre B 
LIre nombre

Si B modulo A == 0 Alors 
afficher 'A est diviseur de B'
Sinon Si B modulo A est différent de 0 Alors
afficher 'A n'est pas diviseur de B'
FinI
Si nombre modulo 2 == 0 Alors 
afficher ' le nombre est pair'
SinonSi nombre modulo 2 est different de O Alors 
afficher 'le nombre est impair' 


Fin

*/
// Etape 4: Implementer
const prompt = require('prompt-sync')();

const choix = prompt( `1-pour voir si A est diviseur de B 
2-pour voir si un nombre est impair ou pair 
== `);
if (choix == 1) {
let A = +prompt('veuiller entrer A == ');
let B = +prompt('veuiller entrer B == ');
    
if (B % A === 0) {
    console.log('A est diviseur de B');
}else if (B % A !== 0){
    console.log("A n'est pas diviseur de B");
    
}
} else if (choix == 2){
    let nombre = +prompt("Veuiller entrer un nombre == ")
if (nombre % 2 === 0) {
    console.log('le nombre pair');
}else if (nombre % 2 !== 0){
    console.log("le nombre est impair");
    
}
}


