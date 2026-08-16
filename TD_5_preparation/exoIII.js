/*
analyse de problème :
entrée:
Tableau T, indice i, entier x.
sortie:
Indice de l'élément avec max |T[j] - x| pour j >= i.
conception:
Parcourir de i à fin, garder trace de la max distance et son indice.
Pseudo code:
Debut
max_dist = |T[i] - x|
indice_max = i
pour j de i+1 à fin T
dist = |T[j] - x|
si dist > max_dist
max_dist = dist
indice_max = j
retourner indice_max
Fin
Implementation
*/
function MaxDistance(T, i, x) {
let max_dist = Math.abs(T[i] - x);
let indice_max = i;
for (let j = i + 1; j < T.length; j++) {
const dist = Math.abs(T[j] - x);
if (dist > max_dist) {
max_dist = dist;
indice_max = j;
}
}
return indice_max;
}
const T2 = [3, 1, 5, 9, 4];
console.log(MaxDistance(T2, 0, 7)); 
console.log(MaxDistance(T2, 2, 7)); 



/*
analyse de problème :
entrée:
Tableau T, entier x.
sortie:
Tableau trié par décroissant de |elem - x|.
conception:
Utiliser sort avec comparateur personnalisé : comparer |a - x| vs |b - x|, en décroissant.
Pseudo code:
Debut
trier T avec comparator : (a,b) => Math.abs(b - x) - Math.abs(a - x)
retourner T trié
Fin
Implementation
*/
function TriDistance(T, x) {
T.sort((a, b) => Math.abs(b - x) - Math.abs(a - x));
}
const T3 = [3, 1, 5, 9, 4];
TriDistance(T3, 7);
console.log(T3); 