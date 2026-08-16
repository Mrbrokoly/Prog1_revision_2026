var value = "h" // portée global

const scope = function (){
    let value = "hello";
    return value;

}

console.log(scope(), value);
