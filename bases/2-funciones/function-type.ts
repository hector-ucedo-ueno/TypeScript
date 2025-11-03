
(() => {

    const addNumbers = ( a:number, b:number ) => a + b;
    const greet = ( name:string ) => `Hola ${ name }`;
    const saveTheWorld = () => `El mundo está salvado!`;

    //let myFunction;
    //let myFunction: Function;
    let myFunctionCaso1: (y: number, z:number) => number; //* Caso 1
    let myFunctionCaso2: (y: string) => string;          //* Caso 2
    let myFunctionCaso3: () => string;                  //* Caso 3

    //* myFunction = 10; //Type 'number' is not assignable to type 'Function'.
    //* console.log(myFunction);

    myFunctionCaso1 = addNumbers;
    console.log(myFunctionCaso1(1,2));

    myFunctionCaso2 = greet;
    console.log(myFunctionCaso2('Héctor'));

    myFunctionCaso3 = saveTheWorld;
    console.log(myFunctionCaso3());

})()