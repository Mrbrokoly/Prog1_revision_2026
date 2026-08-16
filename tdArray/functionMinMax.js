let min = 0;
let max = 0;
let nombre = [];


function MinMax(nombre) {
    max = nombre[0];
    min = nombre[0];
    for (let i = 1; i <= nombre.length -1; i++) {
        if (min > nombre[i]) {
            min = nombre[i]
            
        }else if (min < nombre[i]){
            max = nombre[i]
        }
       
        
    }
        return{min,max}
    

}
console.log(MinMax([2,3,4,,5,6]));
