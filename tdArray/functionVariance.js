/*
etape 1: analyse de problème 
entrée : tableau de nombre non vide
sortie : variance 

etape 2: conception

pour calculer la variance 
On va retuliser la fonction mean Sum et Squarre
On va calculer d'abord la moyenne 
Puis l'écart à la moyenne on pour chaque element - moyenne et on fait la racine carré 
Puis on calcul la somme des  écart en carré et on le divise par par la longueur du tableau  
etape 3: pseudo-code
Debut 
fonction variance (liste:tableau)
fonction mean (tableau)
Déclarer somme :entier 
Pour i allant de 0 à la longueur du tableau
somme + tableau [i]
return somme / la longueur du tableau
FIn Pour 
FIn Fonction
Déclarer moyenne = mean(liste)
fonction sommeOFSquarre (tab,moyenne)
Déclarer somme :entier
Pour i allant de 0 à la longueur de tab
somme += (tab[i] - moyenne)*(tab[i]-moyenne)
Fin Pour
retourner somme
FIn fonction someOFSquarre
Déclarer someOfSquarre = (liste,moyenne)
retourner someOfSquarre / liste.length

Fin fonction



*/ 
//etape 4:implementation

function variance(liste) {
     function mean(tableau) {
    let somme = 0;

    for (let i = 0; i < tableau.length; i++) {
        somme += tableau[i];
        
    }

    return  somme / tableau.length;
    
}
const moyenne = mean(liste)


function sommeSquarre(tab, moyenne) {
  let somme = 0;

    for (let i = 0; i < tab.length; i++) {
        somme += (tab[i] - moyenne)*(tab[i]-moyenne)
    }
    return somme;

}
const sommeOfSquare = sommeSquarre(liste,moyenne);

return sommeOfSquare /liste.length;

    




    

}
console.log(variance([1,9,7]));


