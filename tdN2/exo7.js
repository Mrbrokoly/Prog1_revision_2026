/*
Analyse de problème : entrées et sorties
conception : comment on doit le faire quelle structure utilisé
Pseudo code : Debut ...................... FINPr


Etape 1 : Analyse de problème
entrées :Une année 
sorties : Une année est bissextile ou non 

Etape 2: Conception 
On va utilisé une structure conditionnelle simple
une opérateur logique ET ,OU 
 et une négation des condition c'est à dire qu'on va inverser la valeur 
 de vérité d'une condition exemple une année n'est pas bissextile si et ainsi de suite



Etape 3: Pseudo code 
Debut 
Declarer year : nombre
lire year
Si year n'est pas (divible par 4 et 100 et 400) ou par( 4 et 100 mais pas par 400) ou (ou pas par 4 et 400 mais avec 100)  Alors 
afficher "L'année n'est pas bissextile "
Sinon ALors
afficher "L'année est bissextile"
FinSi



Fin

*/
//Etape 4: Implementation 
const prompt = require('prompt-sync')();
const year = +prompt("Veuiller entrer l'année == ");
if ((year%4 && year%100 && year%400 !== 0)||(year%4 == 0 && year%100 == 0 && year%400 !==0)||(year%4 !== 0 && year%100 == 0 && year%400 !== 0)){
    console.log("L'année n'est pas bissextile ");
}else{
    console.log("L'année est bissextile ");
    
}