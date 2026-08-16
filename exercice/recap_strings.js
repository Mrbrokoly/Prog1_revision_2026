// Pourquoi un string ce comporte comme un array (car un string est aussi est un ensemble ordonnée)


/*
let string = 'TOP'
for (const lettre of string) {
    console.log(lettre);
    
    
}

// est mieux pour obtenir des index
for (let i = 0; i <string.length; i++) {
    console.log(`${string[i]} = ${ i}`);
}


*/

//Parcourir un string ... Pourquoi ???? #{le hachage
/*
-- comparaison 
-- calcul de hachage
-- chiffrement 
-- compression des données (RLE) ou chiffrement de césar
-- Vérification de contraintes 
-- Extraction d'information

*/
const prompt = require('prompt-sync')();


let mot = prompt("veuiller taper un lettre : ");
let conteur = {};
for (let element of mot) {
    element = element.toLowerCase();
    conteur[element] = (conteur[element]||0)+1;
    
    
    
    
    
}
console.log(conteur);



let table = [];
table.push('you')
console.log(table);
