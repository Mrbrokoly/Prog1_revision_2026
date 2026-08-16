/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : Une moyenne saisie par l'utilisateur 
sorties : la mention adaptée à une moyenne choisie 

Etape 2: Conception 
On va utiliser la stucture swicth case pour varier le barème des mentions 


Etape 3: Pseudo code 
Debut 
Déclarer moyenne : entier 
Lire moyenne 
Selon Vrai faire 
cas 1  moyenne >= 10.12 ou moyenne < 12.14   
afficher 'Passable'
cas 2 moyenne >= 12.14 ou  moyenne < 14.16
afficher 'Assez Bien'
cas 3 moyenne >= 14.16 ou  moyenne < 16.18
afficher 'Bien'
cas 4 moyenne >= 16.18 ou  moyenne < 18.20
afficher 'Très Bien'
cas 5 
 moyenne >= 18.20 
afficher 'Honorable'
Fin selon 



Fin

*/
const prompt = require ('prompt-sync')();
let moyenne = parseFloat(prompt('Veuiller saisir votre moyenne == '));

switch (true) {
    case (moyenne >= 10.12 && moyenne < 12.14) :
        console.log('Passable');
    break;
    case (moyenne >= 12.14  && moyenne < 14.16):
        console.log('Assez bien');
    break;
    case (moyenne >= 14.16 && moyenne < 16.18) :
        console.log('Bien');
    break;
    case (moyenne >= 16.18 && moyenne < 18.20) :
        console.log('Très bien');
    break;
    case (moyenne >= 18.20) :
        console.log('Honorable');
    break;

}

