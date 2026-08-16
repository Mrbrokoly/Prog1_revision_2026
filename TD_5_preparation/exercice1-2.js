/*analyse de problème :
entrée:
Un tableau d'entiers ([1,2,3,4,5]).
sortie:
Les éléments affichés dans l'ordre alterné (3,4,2,5,1).
conception:
Trouver l'indice du milieu. Puis, utiliser deux pointeurs : un qui va à droite, un à gauche, en alternant l'ajout dans un tableau résultat.
Pseudo code:
Debut
mid = Math.floor(tableau.length / 2)
gauche = mid - 1
droite = mid + 1
resultat = tableau vide
ajouter tableau[mid] à resultat
alterner = true (pour droite d'abord)
tant que gauche >= 0 ou droite < longueur
si alterner et droite < longueur
ajouter tableau[droite]
droite +=1
sinon si gauche >=0
ajouter tableau[gauche]
gauche -=1
alterner = !alterner
afficher resultat
Fin
Implementation
*/
const tableau = [1, 2, 3, 4, 5];
const resultat = [];
const mid = Math.floor(tableau.length / 2);
let gauche = mid - 1;
let droite = mid + 1;
resultat.push(tableau[mid]);
let alterner = true; 
while (gauche >= 0 || droite < tableau.length) {
if (alterner && droite < tableau.length) {
resultat.push(tableau[droite]);
droite++;
} else if (gauche >= 0) {
resultat.push(tableau[gauche]);
gauche--;
}
alterner = !alterner;
}
console.log(resultat); 