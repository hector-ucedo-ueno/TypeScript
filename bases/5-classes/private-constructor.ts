(()=>{

    class Apocalipsis {
        static instace: Apocalipsis;

        private constructor( public name: string ) {}

        static callApocalipsis(): Apocalipsis {
            if ( !Apocalipsis.instace ) {
                Apocalipsis.instace = new Apocalipsis('Soy apocalipsis el único');
            }

            return Apocalipsis.instace;

        }

        changeName( newName: string ):void {
            this.name = newName;
        }
    }

    const apocalipsis1 = Apocalipsis.callApocalipsis();
    const apocalipsis2 = Apocalipsis.callApocalipsis();
    const apocalipsis3 = Apocalipsis.callApocalipsis();

    apocalipsis1.changeName('Xavier');

    // const apocalipsis1 = new Apocalipsis('Soy Apocalipsis1... el único');
    // const apocalipsis2 = new Apocalipsis('Soy Apocalipsis2... el único');
    // const apocalipsis3 = new Apocalipsis('Soy Apocalipsis3... el único');

    //console.log(apocalipsis1, apocalipsis2, apocalipsis3);

})()