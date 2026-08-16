/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : mot de passe predéfinis 
sorties : l'utilisateur n'a pas pu s'authentifier

Etape 2: Conception 
On va utiliser un boucle while 
et une structure conditionnelle imbriqué

Etape 3: Pseudo code 
Debut 
Déclarer motDePasse : chaine de caractère
Déclarer userInput 
Déclarer essais : nombre = 0
Déclarer fails : nombre = 3
Lire motDePasse 
Lire userInput
Tant que essais est inferieur à fails Faire
affecte userInput : prompt

Si userInput n'est pas == motDePasse ALors 
essais ++
Si userInput est égale == motDepasse Alors 
afficher `Mot de passe incorrect  ${essais} tentative /3
Vous avez atteint le nombre d'essais`
Sinon Alors 
afficher `Mot de passe incorrect Il vous reste ${essais} tentative /3`
Sinon Si  UserINput === motDepasse Alors
afficher "Bienvenu"

Fin Si 

FIn Tant que


Fin

*/
// Etape 4: implementer
const prompt = require('prompt-sync')();
const motDePasse = 'Helloworld';
 let userInput;
let essais = 0;
let fails = 3; 

while (essais < fails ) {
    userInput = prompt('Veuiller entrer le mot de passe == ')
    if (userInput !== motDePasse) {
        essais++;
    
    if (essais == fails) {
         console.log(`Mot de passe incorrect  ${essais} tentative /3
Vous avez atteint le nombre d'essais`);
    } else {
        console.log(`Mot de passe incorrect Il vous reste ${essais} tentative /3`);

    }
    
    } else if (userInput === motDePasse){
        console.log("bienvenu");
        break
        
    }
        
    
}


    

    
