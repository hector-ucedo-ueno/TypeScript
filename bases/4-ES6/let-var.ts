(() => {

    //console.log(a); //? Block-scoped variable 'a' used before its declaration.ts

    //var a = 'Hector'; //? ya no se debe utilizar en TypeScript
    let a = 'Hector';
    const NOMBRE = "Joy";

    const heroe = {
        a: 1,
        b: 2
    }

    heroe.a = 100; //? Es permitido.

    const getName = () => {
        console.log('viejo getName');
    }

    // getName = () => {
    //     console.log('Nuevo getName')
    // };
    // getName()


}
)()