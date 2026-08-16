/*
analyse du probleme
entrée : un tableau à deux dimensions
sortie : un tableau trié par ligne
etape 2 : conception
on va utiliser une boucle pour parcourir chaque ligne du tableau 
et pour chaque ligne on va utiliser une fonction de tri comme la fonction ranger pour trier les éléments de cette ligne
etape 3 : pseudo-code 
Debut
function TriLignes(tab)
    pour i de 0 à longueur(tab) faire
        tab[i] = ranger(tab[i])
    fin pour    
    retourner tab
Fin function
fin
 */
function TriLignes(tab){
function echanger(tab, a, b) {
    let temp = tab[a];
    tab[a] = tab[b];
    tab[b] = temp;
}


    function ranger(T) {
        for (let i = 0; i < T.length; i++) {
            let minimum = i;
            for (let j = i+1; j < T.length; j++) {
              if (T[j] < T[minimum]) {
                minimum = j
                
              }
                
            }
            echanger(T,i,minimum)
  
        }
        return T;


    }


    for(let i=0;i<tab.length;i++){
        tab[i]=ranger (tab[i]);
    }
    return tab;




}

console.log(TriLignes([1,0,0,1,1],[0,1,0,1,1]));

