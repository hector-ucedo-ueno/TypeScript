
(() => {

    const fullName = ( fistName:string, ...restArgs: string[] ):string => {
        return `${ fistName } ${ restArgs.join(' ') }`;
    };

    const superman = fullName('Clark', 'Joseph', 'Kent', 'Ucedo');

    console.log({ superman }); // {superman: 'Clark Joseph Kent Ucedo'}

})()