/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : Deux nombres 
sorties : Produit des deux nombres 

Etape 2: Conception 
On va utiliser une structure conditionnelle imbriqué pour verifier si a ou b ne sont pas nul
après passer au condition suivante si produit et positif ou null ou négatif. 

Etape 3: Pseudo code 
Debut 
Déclarer a : nombre
Déclarer b : nombre
Si a = 0 ou b = 0   Alors
afficfer 'Nul'
Sinon Alors 
Déclarer produit = a*b

Si produit < 0 Alors
afficher 'Negatif'
SinonSi produit > 0 Alors
afficher 'Positif'

FinSi


Fin

*/
//Etape 4 : Implementation
const prompt = require('prompt-sync')();
const a = prompt('Veuiller entrer un nombre == ')
const b = prompt('Veuiller entrer la deuxième nombre == ')
if (a == 0  || b == 0){
    console.log('nul');
} else {
    let produit = a*b;
if (produit > 0) {
    console.log('Positif');
    
    
}else if (produit < 0) {
    console.log('Negatif');
    
    
}

}
    
