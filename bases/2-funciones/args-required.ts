(() => {

    const fullName = ( firstName:string, lastName:string ):string => {
        return `${ firstName } ${ lastName }`;
    }


    //let noName: any; // No recomendado
    //let noName: string; // Por lo menos cumple el tipo de dato.

    //const name = fullName('Tony', ); //Expected 2 arguments, but got 1.
    const name = fullName('Tony', 'Stark');

    console.log( name );

})()