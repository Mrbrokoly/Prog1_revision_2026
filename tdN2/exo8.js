/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées : heure et minute
sorties : Dans une minute de l'heure d'entrée

Etape 2: Conception
on va utiliser une structure conditionnelle simple
et des operateur logiques

Etape 3: Pseudo code 
Debut 
déclarer heure: nombre
déclarer minute: nombre
Lire heure
Lire minute

Si heure (est pas égale à 23h et minute 59) ALors
afficher ("Dans une minute il sera heure = 00h et minute = 00mn")
Sinon Si (minute est égale à 59) ALors
afficher ("Dans une minute il sera heure = heure+1 et minute = 00mn")
Sinon Alors
afficher("Dans une minute il sera heure et minute + 1")

Fin

*/
//Etape 4: Implementation 
const prompt = require ('prompt-sync')();
let heure = +prompt("Veuiller entrer l'heure == ");
let minute = +prompt("Veuiller entrer la minute == ");
if (heure == '23' && minute =='59') {
    console.log(`Dans une minute il sera 00h et 00mn`);
    
    
} else if (minute == '59'){
    console.log(`Dans une minute il sera ${heure+1}h et 00mn`);

} else {
    console.log(`afficher Dans une minute il sera ${heure}h et ${minute+1}mn ")`);
    
}