function add (a:number,b:number):number{
    return a+b;
}
function greet(name:string,age?:number):string{
    if(age){
        return `hello ${name}, you are ${age} years old`;
    }
    else{
        return `hello ${name}`;
    }
}   
function power (base:number,exp:number=2):number{
    return base**exp;

}
function combine (a:number,b:number):number;
function combine (a:string,b:string):string;
function combine (a:any,b:any):any{
    return a+b;
}

