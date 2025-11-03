(()=>{

    const hero: string = 'Flash';

    function returnName():string {
    //function returnName():number {
        return hero; //Type 'string' is not assignable to type 'number'.
    }

    const activateBatisignal = ():string => {
        return 'Batisenhal activada!';
    }

    console.log(typeof activateBatisignal); // tipo function

    const heroName = returnName();

})()