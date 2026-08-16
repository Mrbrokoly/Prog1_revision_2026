/*
conception

On permute 


Pseudo-code 
Debut
déclarer temp : entier
déclarer tab : tableau
déclarer index1 : entier
déclarer index2 : enttier
fonction Echanger(tab,index1,index2)
temp = tab[index1]
index1 = tab[2]
index2 = temp
retourer tab
Fin fonction

Fin
*/
// implementer 

// tri par selection 
// différentes types de tris

function echanger(tableau,index1,index2) {
let temp = tableau[index1];
tableau[index1] = tableau[index2];
tableau[index2] = temp;


return tableau;

}
console.log(echanger([1, 2, 3, 4], 0, 2)); 




