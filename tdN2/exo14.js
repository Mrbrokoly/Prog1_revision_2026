/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : un chiffre entre 1 à 4
sorties : Versement , retrait , consulter solde ou quitter 

Etape 2: Conception 
On va utiliser une structure swicht et case pour les options 
et des structures conditionnelles simples


Etape 3: Pseudo code 
Debut 
Déclarer solde : nombre
Déclarer running : boolean 
lire solde 
lire running 
Tant que running est vrai Faire 
Déclarer choix : nombre 1- versement 
         2- retrait 
         3- afficher Solde 
         4- Quitter


Si choix n'est pas un nombre Alors 
afficher "choix invalide" 
Sinon alors 

Selon Vrai faire 
cas 1  
Déclarer versement : nombre 'Combien vous voulez versé == '
Si versement n'est pas un nombre ou versement est inferieur ou égale à 0 Alors
afficher "montant invalide"
Sinon 
solde = solde + versement  
afficher '"versement reussi de "+versement'
cas 2  
Déclarer retrait : nombre 'Combien vous voulez retirer'
Si retrait  n'est pas un nombre ou retirement est inferieur ou égale à 0 Alors
afficher "montant invalide"
Sinon Si retrait est supérieur à solde  Alors
afficher 'Votre solde est insuffisant'
Sinon ALors
solde = solde - retrait
afficher 'Retrait reussi'
Fin Si

cas 3   
afficher "votre solde est : " solde ;

cas 4
affecter running = false

Fin selon 



Fin

*/
// Etape 4: implementer 

const prompt = require('prompt-sync')();
let solde = 0;
let running = true;
while (running) {
    
    let choix = Number(prompt(
        `
========DAB=======
      1- Versement
      2- Retrait
      3- Consuler le solde 
      4- Quitter
      
      votre choix : `


    ));
    if (isNaN(choix)) {
        console.log("choix invalide!");
        running = false;
        
        
    }else{
        
    switch (choix) {
        case 1:
            let versement = Number(prompt("Combien vous voullez verser == "));
            if (isNaN(versement) || versement <= 0) {
                console.log("Montant invalide");
            }else{
                solde += versement;
                console.log("versement reussi de "+versement);

            }
            break;
        case 2:
            let retrait = Number(prompt("Combien vous voullez retirer == "));
            if (isNaN(retrait) || retrait <= 0 ) {
                console.log("Montant invalide");

            } else if (solde < retrait){
                console.log("Solde insuffisant veuiller récharger votre compte");
                
            } else {
                solde -= retrait;
                console.log("Retrait effectué de "+ retrait);
                
            }
            break;

        case  3:
            console.log("votre solde est de : "+ solde);
            break;
        
        case 4:
            running = false;
            
    
}


    }


}

