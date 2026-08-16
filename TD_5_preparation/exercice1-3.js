/*

conception:
La somme idéale de 1 à n est n*(n+1)/2. La somme réelle est cette somme plus x (car x est ajouté une fois de plus).


B - 
analyse de problème :
Trouver l'élément en double avec un seul parcours.
entrée:
Tableau T de n+1 entiers de 1 à n, avec un duplicata.
sortie:
L'élément x en double.
conception:
Calculer la somme du tableau en un parcours, puis soustraire la somme idéale n*(n+1)/2.
Pseudo code:
Debut
n = longueur(T) - 1
somme = 0
pour chaque élément dans T
somme += élément
x = somme - (n*(n+1)/2)
retourner x
Fin
Implementation
*/
function trouverDuplicata(T) {
const n = T.length - 1;
let somme = 0;
for (let elem of T) {
somme += elem;
}
return somme - (n * (n + 1) / 2);
}
const T = [1, 2, 3, 4, 3]; 
console.log(trouverDuplicata(T));
