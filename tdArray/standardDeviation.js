
/*
etape 1: analyse de problème 
entrée : tableau de nombre non vide
sortie : variance 

etape 2: conception

pour calculer la variance 
On va retuliser la fonction mean Sum et SomeOfSquarre et variance
On va calculer d'abord la moyenne 
Puis l'écart à la moyenne on pour chaque element - moyenne et on fait la racine carré 
Puis on calcul la somme des  écart en carré et on le divise par la longueur du tableau 
Puis on fait le racine carré de la variance pour obtenir le standardDeviation
etape 3: pseudo-code
Debut 
fonction standardDeviation (liste:tableau)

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
Déclarer variance = someOfSquarre / liste.length
retourner variance
""


Fin fonction



*/ 
//etape 4:implementation
function standardDeviation(liste) {
    function mean(tableau) {
    let somme = 0;

    for (let i = 0; i < tableau.length; i++) {
        somme = somme + tableau[i];
        
    }
    if (tableau.length === 0) {
        console.log("tableau vide");
        
        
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

let variance =  sommeOfSquare /liste.length;
return Math.sqrt(variance);


    

    

}
console.log(standardDeviation([1,9,7]));
