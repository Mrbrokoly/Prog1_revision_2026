/*
etape 1: analyse de problème
entrée : tableau de nombre L 
sortie : liste des carrés des éléments

etape 2: conception
une structure itérative Pour  
Un variable pour faire le produit de chaque itération par lui même
un tableau vide pour stocker les carrés après chaque itération

etape 3: pseudo-code
debut
function squarre(L : entier)
Déclarer nombreSquarre : tableau
Pour chaque i allant de 0 à L longueur 
 déclarer element = L[i]*L[i];
 ajouter element dans nombreSquarre 

Fin Pour
retourner nombreSquarre
Fin function 
 */

function squarre(L = [Number]) {
    let nombreSquarre = [];

    for (let i = 0; i < L.length; i++) {
        let element = L[i] * L[i] ;
      
           nombreSquarre.push(element)
            
     
    }
    return nombreSquarre;

}
console.log(squarre([3,8,5]));
