(() => {

    const numbers: number[] = [1,2,3,4,5,6,7,8,9,10]; //const number: number[]
    const numbersString = ['1',2,3,4,5,6,7,8,9,10]; //const numberString: (string | number)[]
    
    const numberTest: (string | number | boolean)[] = [1,2,3,4,5,6,7,8,9,10]; //const number: number[]

    numberTest.push(true);

    console.log(numberTest);

    const villians = ['Omega Rojo', 'Dormammu', 'Duende Verde'];

    villians.forEach( v => console.log( v.toUpperCase() ));
    
})()