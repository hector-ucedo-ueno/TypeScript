(() => {

    //let avengers; // undefined
    let avengers: number = 10;
    console.log(avengers);

    const villians: number = 20;

    if ( avengers < villians) { // undefined < 20
        console.log('Estamos en problemas');
    } else {
        console.log('Nos salvamos');
    }

    avengers = Number('55A'); //NaN es consideirado un número en JS
    console.log({ avengers });

})()