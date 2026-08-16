// on veut veifier si une tableau d'entiers est bel est bien trié dans l'ordre croissant .Pour cela créez
// une fonction isSorted qui va retourner true si le tableau fourni en paramètre est trié dans un ordre croissant 

/*
etape 1 : analyse de problème
entrée : tableau de nombre
sotrie : true or false

etape 2 : conception 
Alors pour cela on va utiliser une structure itérative Pour qui va parcourir chaque élement d'un tableau 
et à chaque itération on va comprarer le premier élement au prochain élement et là on va utiler une structure
conditionnelle SI pour dire que si le premier élement est plus grand que la deuxième retoure false sinon  
return true.

etape 3: Pseudo-code
Debut 
function isSorted  (tableau : entier )
Déclarer result
Pour i allant de 0  à la longueur du tableau -1
Si  tableau[i]  est inferieur à tableau [i+1] alors
Affecter result = false
Sinon Si tableau[i]  est superieur à tableau [i+1] alors
Affecter result = true
fin Si 
retouner result 
FIn POur
FIn Function

Fin

Si element est inferieur à tableau [i] 
element = tableau[i]
Si elemetn est inferieur à tabeleau  

 

*/

function isSorted(tableau = [Number]) {

    for (let i = 0; i < tableau.length - 1; i++) {
        let result;
if (tableau [i] < tableau[i+1]) {
    result =  true;
 
} else if (tableau [i] > tableau[i+1]) {
    
    result = false;
}


        
     return result;   

}



}
console.log(isSorted([1,2,3]));




