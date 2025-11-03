(() => {

    //
    const error = ( message: string ):(never|number) => {

        if (false) {
            throw new Error(message);
        }

        return 1;

    }

    error('Auxilio!'); // Despues de esto va a rebentar, es decir, muere.

    console.log('Hola Mundo!')
    
})()