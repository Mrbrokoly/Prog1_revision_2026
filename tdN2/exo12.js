/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : un entier
sorties : un entier parfait 

Etape 2: Conception 
On va utiliser un boucle for et une structure conditionnelle imbriqué  

Etape 3: Pseudo code 
Debut 
Déclarer N: nombre
Déclare somme:nombre = 0
Lire nombre 
Lire somme
Pour i allant de 1 à n-1
Si N modulo i == 0 Alors
affecter somme = somme +i
FIn SI 
FIn pour 

Si somme = nombre ALors
afficher'N est parfait'
Sinon Alors
afficher 'N n'est pas parfait'
Fin Si 




Fin

*/
// Etape 4: implementation 
const prompt = require('prompt-sync')();
const N = +prompt("N == ");
let somme = 0;
for (let i = 1; i < N; i++) {
    if (N % i === 0) {
        somme = somme +i;
        
}
    
}
 if (somme === N) {
       console.log('N est parfait');
        
        
} else{
    console.log("N n'est pas parfait");   

 

} 