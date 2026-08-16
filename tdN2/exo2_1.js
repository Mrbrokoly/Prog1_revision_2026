/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


étape 1: Analyse de problème 
entrées : un mot de passe en chaine de caractère 
sorties : 'Le mot de passe est trop faible' si il ne dépasse pas 8 caractères 

Etape 2 : Conception
ALors pour le faire on va utilisé une structure conditionelle simple pour 
verifier la longueur de la chaine de caractère s'il dépasse 8 caractère 

Etape 3 : Pseudo-code
Debut 
 déclarer motDePasse: chaine de caractères 
  lire motDePasse 
   Si longueur de motDePasse <= 8 Alors 
     Afficher 'Le mot de passe est trop faible'
   FinSi
Fin 



*/
//Etape 4: Implementation JS
const prompt = require('prompt-sync')();
const motDePasse = prompt('Saisir un mot de passe == ');
if (motDePasse.length <= 8) {
    console.log('Le mot de passe est trop faible');
    
    
}