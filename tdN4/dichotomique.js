// Recherche dichotomique (itératif)
 const dichotomique = (element, tableau) => {
    if (!(tableau.includes(element))) {
        return -1;
        
    }
    if (tableau.length == 0) {
        return false;
    }
    if (tableau.length == 1) {
        return tableau[0] === element;
    }

    let left = 0;
    let right = tableau.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (tableau[mid] === element) {
            return mid;
        } else if (tableau[mid] < element) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return false;
}
console.log(dichotomique(3,[1,2,5,7,9,11,13,15]));
console.log(dichotomique(9,[1,2,5,7,9,11,13,15]));
 console.log(dichotomique(1, [1,2,5,7,9,11,13,15])); 
console.log(dichotomique(15, [1,2,5,7,9,11,13,15]));
console.log(dichotomique(0, [1,2,5,7,9,11,13,15])); 
console.log(dichotomique(20, [1,2,5,7,9,11,13,15])); 
console.log(dichotomique(10, [2,4,6,8,10,12,14,16])); 
console.log(dichotomique(9, [1,3,5,7,9,11,13,15])); 
console.log(dichotomique(7, [0,1,2,5,7,7,9,11])); 
console.log(dichotomique(7, [1,2,5,7,7,9,11])); 
