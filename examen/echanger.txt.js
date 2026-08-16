/*
etape 1 : analyse du probleme
entrée : les valeurs permutées de deux éléments dans un tableau
sortie : un tableau avec les nombres negatif en ordre inverse suivi des nombres positifs dans l'ordre normal
etape 2 : conception
on va échanger les éléments aux positions donnée en utilisant une variable temporaire 
pour stocker l'une des valeurs pendant l'échange.
Etape 3 : pseudo - code 
Debut
function echanger(tab, indexA, indexB)
    si indexA < 0 ou indexA >= longueur de tab ou indexB < 0 ou indexB >= longueur de tab alors
        retourner tab 
fin 
déclarer temp = tab[indexA)]
    tab[indexA] = tab[indexB]
    tab[indexB] = temp 
    retourner tab 

Fin function
fin
*/
//etape 4 : implémentation Js

function echanger(tab, indexA, indexB) {
    if (indexA < 0 || indexA >= tab.length || indexB < 0 || indexB >= tab.length) {
        return tab;
    }
    let temp = tab[indexA];
    tab[indexA] = tab[indexB];
    tab[indexB] = temp;
    
    return tab;
}

console.log(echanger([1, 2, 3, 4], 1, 2)); 