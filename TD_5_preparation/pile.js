/*
analyse de problème :
entrée:
Chaîne de caractères.
sortie:
VRAI si équilibré, FAUX sinon.
conception:
Utiliser une pile (tableau). Pour chaque char : si ouvrant, push. Si fermant, pop et vérifier match. À la fin, pile vide.
Pseudo code:
Debut
pile = tableau vide
pour chaque char dans chaîne
si char est '(', '[', '{' alors
pile.push(char)
sinon si char est ')', ']', '}' alors
si pile vide ou non match (ex: pop != correspondant ouvrant)
retourner FAUX
retourner pile.length == 0
Fin
Implementation
*/
function estEquilibre(chaine) {
const pile = [];
for (let c of chaine) {
if (c === '(' || c === '[' || c === '{') {
pile.push(c);
} else if (c === ')' || c === ']' || c === '}') {
if (pile.length === 0) return false;
const top = pile.pop();
if ((c === ')' && top !== '(') || (c === ']' && top !== '[') || (c === '}' && top !== '{')) {
return false;
}
}
}
return pile.length === 0;
}
console.log(estEquilibre("()[()]"));
console.log(estEquilibre("{(})")); 