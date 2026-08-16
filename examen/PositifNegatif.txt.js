/*
etape 1 : analyse du probleme
entrée : un tableau de nombre entier
sortie : un tableau avec les nombres negatif à gauche et postif à droite

etape 2 : conception
On va creer deux tableaux vides gauche et droite et un tableau resultat
puis parcourir le tableau d'entrée si le nombre est negatif on l'ajoute au tableau gauche 
sinon on  l'ajoute au tableau droite et enfin on va utilser des boucles pour pour arranger chaque itération 
de nombre d'abord celle de gauche en décroissant et on l'ajoutant à la resultat 
et pour celle de droite avec une itération croissant  


Etape 3 : pseudo - code 
Debut 
function NegatifPositif(tab)
    déclarer droite 
    déclarer gauche 
    déclarer result 
    pour chaque nombre dans tab faire
        si nombre > 0 alors
            ajouter nombre à droite 
        sinon
            ajouter nombre à gauche
        fin si
    fin pour
    pour chaque nombre dans gauche faire
        ajouter nombre à result 
    fin pour
    pour chaque nombre dans droite faire
        ajouter nombre à result 
    fin pour
    retourner result 
Fin function
fin 
*/
//etape 4 : implémentation Js


function NegatifPositif(tab) {
    let droite = [];
    let gauche = [];
    let result = [];
    
    for (const nombre of tab) {
        if (nombre > 0) {
            droite.push(nombre);
        } else {
            gauche.push(nombre);
        }
    }
    
    for (let i = gauche.length - 1; i >= 0; i--) {
        result.push(gauche[i]);
    }
    for (let i = 0; i < droite.length; i++) {
        result.push(droite[i]);
    }
 return result;
}

console.log(NegatifPositif([0, -1, 3, -2, 4, 5, -6]));