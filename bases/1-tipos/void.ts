(() => {

    // void debe retornar vacio.
    function callBatman(): void {

        //return 1; //Type 'number' is not assignable to type 'void'.
        return;

    }

    const callSuperman = (): void => {
        //return null; //Type 'null' is not assignable to type 'void'.
        return;

    }

    const a = callBatman(); //const a: void
    console.log( a );
    
})()