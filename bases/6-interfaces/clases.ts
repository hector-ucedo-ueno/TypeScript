(()=>{

    interface Xmen {
        name: string;
        realName: string;
        mutantPower( id: string): string;
    }

    interface Human {
        age: number;
    }

    class Mutant implements Xmen, Human {
        public age: number;
        public name: string;
        public realName: string;

        mutantPower(id: string): string {
            return this.name + ' ' + this.realName;
        }
    }

})()