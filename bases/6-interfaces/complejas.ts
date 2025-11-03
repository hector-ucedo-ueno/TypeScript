(()=>{

    interface Client {
        name: string;
        age?: number;
        address: Address;
        getFullAddress( id: string ): string;
        
    }

    interface Address {
        id: number;
        zip: string;
        city: string;
    }

    const client: Client = {
        name: "Hector",
        age: 33,
        address: {
            id: 125,
            zip: 'ABCD',
            city: 'Ottawa',
        },
        getFullAddress( id: string ) {
            return this.address.city;
        }
    }

    const client2: Client = {
        name: "Joy",
        age: 32,
        address: {
            id: 126,
            zip: 'love',
            city: 'San Lo'
        },
        getFullAddress( id: string ) {
            return this.address.city;
        }
    }

    

})()