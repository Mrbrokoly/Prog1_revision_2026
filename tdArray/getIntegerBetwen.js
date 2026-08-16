/*
etape 1 : analyse de problème 
entrée : deux nombres entiers 
sortie : tableau contenant tous les nombres entiers situés strictement entre ces bornes

etape 2: conception
on va initialiser le borne de départ et de fin et un tableau 
On va utiliser une structure itérative Pour qui va parcourir chaque nombre entre le borne de départ et de fin
et l'ajoutant tous dans le tableau 

etape 3: Pseudo code 
Debut 
function getIntegerBetwen (a,b)
déclarer begin = a
déclarer ending = b
déclarer tableau = []
Pour i allant de a+1 à ending 
pousher i dans tableau 
Fin pour
retouner tableau 
FIn Function 
Fin


 */
function getIntegerBetwen(a,b) {
    let begin = a;
    let ending = b;
    let tableau = [];

    for (let i = begin+1; i < ending; i++) {
       tableau.push([i])
       
        
    }
    return {tableau};
}
console.log(getIntegerBetwen(1,5));
