//? https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces

/**
 * Type aliases and interfaces are very similar, and in many cases you can choose between them freely.
 * Almost all features of an interface are available in type, the key distinction is that a type cannot be
 * re-opened to add new properties vs an interface which is always extendable.
 */

(()=> {
    interface Hero {
        name: string;
        age?: number;
        //powers: string[];
        powers: number[];
        getName?: () => string;
    }

    let flash: Hero = {
        name: 'Barry Allen',
        age: 24,
        powers: [1, 2]
    }

    let superman: Hero = {
        name: 'Clark Kent',
        age: 60,
        powers: [1],
        getName() {
            return this.name;
        },
    }


})()