/*

Etape 1: analyse de problème
entrée : tableau de nombre non vide 
sortie : la moyenne des élements de ce liste 


Etape 2: conception 
on va utiliser une structure itérative Pour
On va utiliser un accumulateur qui va compter le nombre d'élement à chaque itération
On va calculer la somme des élements 
On va diviser la somme par le nombre d'élement à fin d'obtenir la moyenne


Etape 3:Pseudo code
Debut 

function mean (tableau:entier)
Déclarer nombreElemant: entier
Déclarer somme: entier
Pour chaque i allant de 0 à la longueur du tableau 
Somme = Somme + tableau[i];
incrémenter nombreElement
Fin Pour

retourner moyenne 
Fin Fonction



*/
//etape 4: Implementation 

function mean(tableau = [Number]) {
    let somme = 0;

    for (let i = 0; i < tableau.length; i++) {
        somme = somme + tableau[i];
        
    }
    if (tableau.length === 0) {
        console.log("tableau vide");
        
        
    }
    return  somme / tableau.length;
    
}
console.log(mean([12,14,15]));




