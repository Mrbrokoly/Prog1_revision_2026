/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : un nombre
sorties : Un nombre est premier ou non 

Etape 2: Conception 
on va utiliser une structure conditionnelle imbriqué et une boucle for pour parcourir
les diviseur

Etape 3: Pseudo code 
Debut 
Déclarer nombre: nombre
Lire
Si nombre n'est pas supérieur ou égale à 1 Alors
afficher "ce n'est pas un nombre premier"
Sinon 
Déclarer estPremier : boolean = true
Lire estPremier
Pour i allant de 2 à nombre 
 Si n modulo i == 0 ALors 
 Affecter estPremier : false
 arrêter;
 Si estPremier Alors 
 afficher "nombre + " est premier""
 Else 
 afficher "nombre + " n'est pas premier""
 Fin Pour


Fin SI

Fin

*/
//Etape 4: implementer
const prompt = require('prompt-sync')();
const nombre = prompt('Veuiller entrer un nombre == ');

if (nombre <= 1) {
console.log("ce n'est pas un nombre premier");

} else{
    let estPremier = true;
for (let i = 2; i < nombre; i++) {
    
    if (nombre % i === 0 ) {
        estPremier =  false;
        break;
    }
  
}
if (estPremier) {
    console.log(nombre + " est premier");
} else {
    console.log(nombre + " n'est pas premier");
    
}

}




