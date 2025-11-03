/**
 * https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#optional-properties
 */

(() => {

    const fullName = ( firstName:string, lastName?:string ):string => {
        return `${ firstName } ${ lastName || '----' }`;
    }

    const name = fullName( 'Tony' ); //Expected 2 arguments, but got 1.

    console.log( name );

})()