/*
Analyse du problème:
entrée: tableau d'entier 
sortie: un tableau d'entier rangé (les entiers négatifs ou nuls à gauche et les entiers positif à droite)

Conception:
ON prend le premier index du tableau et le dernier et à chaque itération on verifie d'abord 
le premier index qui va être nommé gauche et le dernier index droite ensuite si gauche est inférieur ou égale à 0
on va incrementer l'index de gauche. Si doite est supérieur à 0 on décremente l'index du droite et sinon on 
permute gauche et droite .

Pseudo-code
Debut
 Déclarer tab : tableau
 Déclarer gauche : entier
 Déclarer droite : entier
   Fonction negatifPositif (tab)
   gauche = 0
   loangueur de tab -1
   tant que gauche < droite faire 
     Si tab[gauche] <= 0
     gauche ++
     Sinon Si tab[droite] > 0 Aors
     droite --
     Sinon 
       temp = tab[gauche]
       tab[gauche] = tab[droite]
       tab[droite]= temp
    Fin SI 
    Fin Tantque
    retourner Tab
    Fin fonction 

Fin
*/
//implementation

function NegatifPositif(tableau = []) {
    let tab = tableau;
    let gauche = 0;
    let droite = tab.length - 1;
    let temp;

    
    while (gauche < droite) {
  
        if (tab[gauche] <= 0) {
            gauche++;
        } else if (tab[droite] > 0) {
            droite--;
            
        } else{
            temp = tab[gauche];
            tab[gauche] = tab[droite];
            tab[droite] = temp;
            
        }
        
    }
    return tab;
    
}

console.log(NegatifPositif([3,-1,0,4,-2,5,-3]));
