function fibonacci(n = Number) {
    let F;
if (n === 0) {
    return 0;
    
}if (n === 1) {
    return 1;
    
}else{
    F = (n-1) + (n-2)
    console.log(F);
    
    
}

return F;
}
console.log(fibonacci(5));

