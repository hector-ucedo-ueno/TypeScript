// (() => {

//     type Avengers = {
//         nick: string;
//         ironman: string;
//         vision: string;
//         activo: boolean;
//         poder: number;
//     }

//     const avengers: Avengers = {
//         nick: 'Samuel L, Jackson',
//         ironman: 'Robert Downey Jr.',
//         vision: 'Paul Bettany',
//         activo: true,
//         poder: 1500.123123
//     }

//     //const { poder, vision } = avengers
//     //console.log( poder.toFixed(2), vision.toUpperCase() )
//     // const printAvenger = ( avengers: Avengers) => {
//     //     console.log(avengers.ironman);
//     // }

//         //? Desestructuración>
//         const printAvenger = ( { ironman, ...resto }: Avengers) => {
//         //console.log( ironman, resto.activo );
//     }

//     //printAvenger( avengers );


// })()