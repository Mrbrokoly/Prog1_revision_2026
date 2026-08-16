/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : plusieur notes
sorties : moyennes

Etape 2: Conception
on va utiliser un boucle tant que pour les choix avec un valeur boolean 
et des structures conditionneles simples 

Etape 3: Pseudo code 
Debut
Déclarer note : nombre = 0
Déclarer running : boolean 
Déclarer moyenne : nombre = 0
Déclarer totalNote : nombre = 0
Déclarer nombreNote : nombre = 0

Lire note 
lire running 
lire moyenne 
lire totalNote
lire nombreNote


tant que running est vrai Faire
déclarer note : nombre 
Si note n'est pas un nombre Alors 
arrêter
Sinon ALors
afficher 'Note ajouter !'
affecter totalNote = totalNote + note
Incrementer nombreNote
Déclarer réponse : chaine de caractère
Si réponse est égale à == 'n' Alors
affecter running = false 

FinSi
Fin Tant que


Si nombreNote est supérieur à 0 Alors
affecter moyenne = totalNote / NombreNote
afficher 'Votre moyenne est de '+ moyenne
Sinon ALors
afficher 'Aucune note ajouter'
FinSi   




Fin

*/
//Etape 4: implementer
const prompt = require('prompt-sync')();
let moyenne = 0;
let running = true ;
let nombreNote = 0;
let totalNote = 0;

while (running) {
    let note = Number(prompt("Veuiller ajouter votre note == "));
 
    if (isNaN(note)) {
            console.log("ce n'est pas un nombre");
            break;
    
        } else {
        console.log("Note ajouter !");
        
        totalNote = totalNote + note; 
        nombreNote++;
        
        let reponse = prompt("Vous voulez continuer o/n ? == ");
            
        
         if (reponse.toLocaleLowerCase() === 'n' ){
            running = false;
        
      }
     

}
  
}
if (nombreNote > 0) {
    moyenne = totalNote / nombreNote;
    console.log(totalNote);
    
    console.log("Votre moyenne est de "+ moyenne);
    
    
}else{
    console.log("aucune note saisie");
    
}
  




    



