/*
etape 1 : analyse du probleme
entrée : un tableau de nombre déjà trié
sortie : renvoie le nombre de 1

etape 2 : conception
on va utiliser une sturcture conditionnelle simble pour verifier chaque element du tableau
et un accumulateur pour compter le nombre de 1 à chaque itération si l'élément est égal à 1 on incrémente le compteur

etape 3 : pseudo-code 
Debut
function NombreUn(tab)
    déclarer compteur à 0
    pour chaque element dans tab faire 
        si element = 1 alors
            incrémenter compteur
        fin si
    fin pour
    retourner compteur
    Fin function
fin 
*/
//etape 4 : implémentation Js
function NombreUn(tab) {
    let compteur = 0;
    for (const element of tab) {
        if (element === 1) {
            compteur++;
        }   

}
return compteur;
}

console.log(NombreUn([1,0,1,1,1,1,1 ]));
