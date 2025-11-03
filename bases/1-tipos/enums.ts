(() => {

    let audioLevel = 10; // 10 alto y 1 bajo

    enum AudioLevel {
        min,        // 0
        medium,     // 1
        max = 10         // 2
    }

    let currentAudio = AudioLevel.max;

    console.log( currentAudio );
    console.log( AudioLevel );
    
})()