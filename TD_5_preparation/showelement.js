/*
Algorithme affichant les éléments d'un tableau de façon alternée en commençant par le premier élement ,puis
le dernier ,puis le second etc Par exemple  tableau [1,2,3,4,5] il affichera 1,5,2,4,3

Analyse du problème:
entrée: tableau 
sortie: tableau alterée en commençant par le premier élement 

Conception:
On va initialiser deux valeurs qui sera firstIndex et last index on va utiliser une structure tant que qui va nous 
parcourir chaque élement du tableau. On va ajouter à une nouvelle tableau firstIndex++ et  une condition
si pour dire que on ajouter lastIndex -- à la nouvelle tableau pour eviter les doublants jusqu'à la longueur du tableau 

Psuedo-code
Debut 

Déclarer firstIndex : entier
Déclarer lastIndex : entier
Déclare newTable : tableau 
functin (tableau)
Tant que firstIndex <= lastIndex faire
newTable.push(firstIndex ++)
Si firstIndex <= lastIndex Alors
newTable.push(lastIndex --)
FinSi
Fin tantque

retourner newTable.join("");




fin
 */
//Implementation
function showElement(table) {
    let firstIndex = 0;
    let lastIndex = table.length -1;
    let newTable = []
    while (firstIndex <= lastIndex) {
        newTable.push(table[firstIndex ++]);
       
        
        newTable.push(table[lastIndex --]);

    
  
        
    }
    return newTable;
    
}
let tab = [1,2,3,4,5,6,7,8];
console.log(showElement(tab));







