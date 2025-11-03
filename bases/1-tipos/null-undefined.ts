(()=> {

    // tsconfig.json >>>> strictNullChecks = true;
    //let isActive: boolean = undefined;
    let isActive: boolean = true;

    // true, false, undefined, null >> valores permitidos para un bool

    console.log(isActive);
    
    
    enum enumeracion {
  a=10,
  b,
  c=9,
  d
}

console.log(enumeracion.d);

})()