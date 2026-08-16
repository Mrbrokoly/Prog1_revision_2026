/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : Demander un mot de passe 
sorties : 'Vous vous êtes authentifié,bienvenue' ou 'Mauvais mot de passe'

Etape 2: Conception 
On va utilisé une structure conditionelle simple pour verifier le mot de passe entrée 
par l'utilisateur si c'est la même que le mot de passe stocké en variable qui sera comme authentification 


Etape 3: Pseudo code 
Debut 
Déclarer motDePasse : chaine de caractères 
Déclarer authentification = 'tommy'
Lire motDePasse 
Lire authentification
Si motDePasse == authentification ALors
afficher 'Vous vous êtes authentifié,bienvenue'
Sinon 
afficher 'Mauvais mot de passe'
FinSI

Fin

*/
// Etape 4: Implementation
const prompt = require('prompt-sync')();
const motDePasse = prompt('Saisir un mot de passe == ');
let authentification = 'Tommy';
if (motDePasse === authentification) {
    console.log('Vous vous êtes authentifié,bienvenue');
} else{
    console.log('Mauvais mot de passe');
    
}