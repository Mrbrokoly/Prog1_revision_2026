// Array ordonnée avec les indexes
// Sur chaque structure de données on a des calcules
// Array est un moyen de stoker et organiser les données 
// L'utilisation de splice et push 

/*
Déclaration
let data = ['Hello'];
let nom = 'Harrow';

let base = [1,2,4,nom,data] ;
console.log(base);



*/
let polynom = [5,2,4,6,7];
console.log(polynom);

polynom.splice(0,0,1)
console.log(polynom);
 // 1 = valeur de l'index .. 0 = insertion 1 = supprimer .. 1 = valeur 
polynom.unshift("yellow") 
polynom.push("banana")
console.log(polynom);
polynom.shift();
console.log(polynom);
polynom.pop()
console.log(polynom);


