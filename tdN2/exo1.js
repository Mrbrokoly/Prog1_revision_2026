/*
verifier si un utilisateur 
/Exercice 1

/*
Analyse de problème : entrées et sorties
conception : ce qu'on doit utiliser
Pseudo code : Debut ...................... FINPr
*/

/*
 # Analyse de problème : Entré utilisateur (Oui ou Non) Sortie il y 3 conditions 
 si l'utilisateur dit qu'il a un compte on lui dit de ce connecté
 s'il n'a pas il on affiche qu'il doit en crée et si sa réponse n'est ni l'un li l'autre on retourne réponse invalide.
 
 # conception : on va utiliser promptsync pour que l'utilisateur peuvent intéragir 
 on va crée un variable verifier qui va utiliser comme prompt 'Est ce que vous avez un compte ?' 
 on indiquons O pour Oui et N pour Non O/N . Puis on va utiliser if pour la conditionné que si l'entré contient o 
 qui est indentique à O Oui on va retourner 'Veuiller crée un compte' on utilise également la function 
 toLowerCase pour mettre la réponse utilisateur on miniscule pour que ca soit indentique à la valeur comparé et ainsi de suite
 # Pseudo code 
 déclarer promptsync
 déclarer verifier avec prompt ('Est ce que vous avez un compte ? O/N = ')
 Si verifier toLowerCase est égale 'o'
 afficher ('Veuiller vous connecté')
 Sinon Si verifier toLowerCase est égale 'n'

 



 */

const prompt = require('prompt-sync')();
let verifier = prompt('Est ce que vous avez un compte ? O/N = ')

if (verifier.toLocaleLowerCase() === 'o') {
    console.log('Veuiller vous connecté');
    
    
}else if (verifier.toLocaleLowerCase() === 'n'){
    console.log('veuiller crée un compte');
    
}else{
    console.log('reponse invalide');
    
}






    