function identify<T>(val:T):T{
    return val;
}
function getFirst<T>(arr:T[]):T|undefined{
    return arr[0];
}  
class repo{
    id:number;
    name:string;
    constructor(id:number,name:string){
        this.id=id;
        this.name=name;
    }
}
class Repository<T>{ 
    reps:repo[];
    constructor(){
        this.reps=[];
    }
    add(rep:repo):void{
        this.reps.push(rep);
    }
    remove(rep:repo):void{
        this.reps=this.reps.filter(r=>r.id!==rep.id);
    }
    getAll():repo[]{
        return this.reps;
    }
}
interface Apiresponse<T>{data:T,error?:string}
