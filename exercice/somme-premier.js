function sommeNombreEntier (nombre){
    
    let resultat = 0;
    for (let i = 1; i < nombre; i++) {
        resultat = nombre*(1+nombre)/2;
        
    }
    return resultat;

    
}
console.log(sommeNombreEntier(5));



function sommeNombreEntierV2(nombre) {
    let resultat = 0;
    for (let i = 1; i <= nombre; i++) {
     
        resultat = resultat + i;
        
    }
    return resultat;

}
console.log(sommeNombreEntierV2(5));





