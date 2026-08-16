/*
Analyse du problème:
entrée : un tableau de nombre
sortie : la somme des élements du tableau ou 0
conception
On va utiliser une structure itérative Pour
On initialise Somme avec 0 
Durant le parcours à chaque itération on fait le plus de la valeur à Somme et on met à jour sa valeur et ainsi de suite 
On utilise une structure conditionnelle simple pour verifier si le tableau et vide ou non 

Pseudo code
Début 


Function Sum (tableau :Nombre) 
Déclarer somme
Si tableau est = à [] alors
return 0
Sinon 
Pour chaque i allant de 0 à la longueur du tableau 
Somme = Somme + tableau[i];
Fin Pour
Fin SI  
return Somme 
Fin fonction


*/ 
// Etape 4: Implementation 

function Sum(tableau = [Number]) {
    let somme = 0;
    if (tableau == []) {

        return 0;
        
    }
    else{
        for (let i = 0; i < tableau.length; i++) {
            somme = somme + tableau[i];
            
            
        }
    
        
    }
    return somme;

 
    
}
console.log(Sum([1,2,3,4,5,6]));
console.log(Sum([]));
console.log(Sum([1,2,3,-4]));


