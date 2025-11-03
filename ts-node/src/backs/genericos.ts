import { printObject, genericFunction, genericFunctionArrow } from "../generics/generic";
import { Villain } from '../interfaces';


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
}

console.log( genericFunctionArrow<Villain>(deadpool).dangerLevel )
