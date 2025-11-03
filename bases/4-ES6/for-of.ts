(() => {

    type Avenger = {
        name: string;
        weapon: string;
    }

    const ironman: Avenger = {
        name: 'Ironman',
        weapon: 'Armonsuit'
    }

    const captainAmerica: Avenger = {
        name: 'Capitán Americao',
        weapon: 'Escudo'
    }

    const thor: Avenger = {
        name: 'Thor',
        weapon: 'Mjolnir'
    }

    //const avengers = [ironman, thor, captainAmerica, 123, true];
    const avengers: Avenger[] = [ironman, thor, captainAmerica]; //? Type 'number' is not assignable to type 'Avenger'

    for (const cicloAvenger of avengers) {
        console.log(cicloAvenger)
    }

})()