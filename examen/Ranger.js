    /*
    Etape 1 : Analyse du problème
    Entrée : un tableau T
    Sortie :T trié croissant
    
    Etape 2 : Conception
    On va utiliser une structure itérative imbriqué 
    le premier boucle c'est d'affecter chaque itération à un variable pour passer au deuximème boucle
    la deuxième boucle  va trié par itération pour trouver le minimum 
    et enfin échanger la valeur en utilisant la function echanger qu'on a déjà crée.
    
    Etape 3 : Pseudo-code
    Début
    function Ranger(T)
        pour i de 0 à longueur(T) faire
            minimum = i
            pour j de i+1 à longueur(T) faire
                si T[j] < T[minimum] alors
                    minimum = j
                fin si
            fin pour
            echanger(T, i, minimum)
        fin pour
        retourner T
    Fin function
    
    
        Fin
    
    Etape 4 : Implémentation JS
    */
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

    console.log(ranger([0, 1, 3, 4, 2, 1]));
    