/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : les valeurs des coefficients 
sorties : Solution de fonction de second degré

Etape 2: Conception 
On va utiser une structure conditionnelle imbiqué et Math.sqrt(x) pour calculer
la raice carrée d'un nombre.D'abord pour verifier que 
a est different de 0 Si oui il y aura d'autres conditions simples qui verifira 
s'il y a deux solutions ou une ou qu'il n'y a pas de solution 

Etape 3: Pseudo code 
Debut 
Déclarer a : nombre 
Déclarer b : nombre
Déclarer c : nombre 
Lire a 
lire b
Lire c

Si a === 0 Alors 
Afficher 'ce n'est pas une equation de second degré'
Sinon Aors
Déclarer Delta = b*b -4(a*c)

Si Delta > 0 Alors
Déclarer x1 = -b + racine quarré(Delta) divisé par 2*a
Déclarer x2 = -b - racine quarré(Delta) divisé par 2*a
afficher 'il y a deux solutions x1 et x2'
Sinon Si Delta = 0 Alors
Déclarer x = -b divisé par 2*a
afficher 'il n'y a qu'une seule solution x '
Sinon Si Delta < 0 Aors 
afficher 'il n'y a pas de solution'

FinSi 



Fin

*/
//Etape 4 : Implementation 
const prompt = require('prompt-sync')();
const a = +prompt('Veuiller entré a == ');
const b = +prompt('Veuiller entré b == ');
const c = +prompt('Veuiller entré c == ');

if (a === 0 ) {
    console.log("Ce n'est pas une equation de second degré ");
} else{
    let Delta = b*b - 4*a*c;
    if (Delta  > 0) {
        let x1 = (-b + Math.sqrt(Delta))/(2*a);
        let x2 = (-b - Math.sqrt(Delta))/(2*a);
        console.log(`il y a deux solutions 
                     x1 (-b + racine quarré(Delta) divisé par 2*a) = ${x1}
                     x2 (-b - racine quarré(Delta) divisé par 2*a)= ${x2}`);
    } else if (Delta === 0){
        let x = -b /2*a;
        console.log(`Il n'y a qu'une solution x = ${x}` );
        
    } else if (Delta < 0 ){
        console.log(" IL n'y pas de solution réelle ");
        
    }
}




