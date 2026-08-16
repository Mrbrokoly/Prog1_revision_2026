let inventaire = [];

function ajouterAppareil(id,model){

    const nouveauProduits = {
        id:id,
        model:model,
        enstock:true
    }

    inventaire.push(nouveauProduits)

}

ajouterAppareil(13434,"iphone11");
ajouterAppareil(13434,"iphone15");
ajouterAppareil(13434,"iphone8");
console.log(inventaire);

function vendreAppareil(id) {
    let produitsTrouve = false;
    for (let i = 0; i < inventaire.length; i++) {
        if (inventaire[i].id === id) {
            produitsTrouve = true;
            
        } 

        
        
    }
    
}



