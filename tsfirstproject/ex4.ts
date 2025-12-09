interface user {id:number,name:string,email?:string,readonly isAdmin:boolean}
const user1={id:1,name:"John",isAdmin:true};
interface Admin extends user{permissions:string[]};
