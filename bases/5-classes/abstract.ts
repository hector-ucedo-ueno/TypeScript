(()=>{

    abstract class Mutante {
        constructor (
            public name: string,
            public realName: string
        ){}
    }

    //class Xmen {
    class Xmen extends Mutante {
        salvarMundo(){
            return 'Mundo a salvo!';
        }
    }
    class Villian extends Mutante {
        conquistarMundo(){
            return 'Mundo conquistado!'
        }
    }

    const wolverine = new Xmen('Wolvering', 'Logan'); //? Cannot create an instance of an abstract class.
    const magneto = new Villian('Magneto', 'Magnus');  //? xpected 0 arguments, but got 2

    //console.log(wolverine.salvarMundo());
    //console.log(magneto.conquistarMundo());

    const printName = ( character: Mutante ) => {
        console.log( character.realName );
    }

    //printName( magneto );

})()