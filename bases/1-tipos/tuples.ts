(() => {

    //const hero: [string, number] = ['Dr Strange', 100];
    const hero: [string, number, boolean] = ['Dr Strange', 100, true];

    //hero[1] = 'Ironman'; //Type 'string' is not assignable to type 'number'.
    //hero[0] = 5;         //Type 'number' is not assignable to type 'string'.
    //hero[2] = 5;         //Type 'number' is not assignable to type 'boolean'.
    
    hero[0] = 'Ironman';
    hero[1] = 5;
    hero[2] = false;
    
})()
