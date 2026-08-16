//Un string c'est un objet immutable 


let string = "MENU";
let lowercase = "you"
let number = 23;
/*
console.log(string[2]);


console.log(string.indexOf("m"));
console.log(string.split(""));
console.log(lowercase.toUpperCase());
console.log(string.toLowerCase());
console.log(typeof(number));
console.log(number.toString(23));

console.log(typeof(number.toString()));








let nom = "Tommy,Ross";
console.log(nom);
console.log(nom.split(" "));
console.log(nom.split(""));
console.log(nom.split(","));

*/

class etudiant {
    constructor(nom,prenom,adresse,email) {
        this.nom = nom;
        this.prenom = prenom;
        this.adresse = adresse;
        this.email = email;
        
    }
    sepresenter(){
        console.log(`je m'appelle ${this.nom} `);
        

    }
    
}
const tommy = new etudiant('Ross','tommy','leotgdsgfds','tommy@gmail.com')
tommy.sepresenter()













