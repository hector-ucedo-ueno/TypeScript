define(["require", "exports", "../generics/generic"], function (require, exports, generic_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    // printObject( 123 );
    // printObject( new Date() );
    // printObject( 'Hola mundo' );
    // const name: string = 'Hector';
    // console.log( genericFunctionArrow(3.141618).toFixed(2) );
    // console.log( genericFunctionArrow( name ).toUpperCase() );
    // console.log( genericFunctionArrow( new Date() ).getDate() );
    const deadpool = {
        name: 'Deadpool',
        realName: 'Wade Winston Wilson',
        dangerLevel: 130
    };
    console.log((0, generic_1.genericFunctionArrow)(deadpool).dangerLevel);
});
