interface Repository<T>{
    add(item:T ):void;
    remove(id:number):void;
    getAll():T[];
}
class UserRepository implements Repository<User>{
    users: User[] = []
    add(user: User): void {
        this.users.push(user);
    }    
    remove(id: number): void {
        this.users = this.users.filter(user => user.id != id);
    }   
    getAll(): User[] {
        return this.users;
    }  
}
function fetchUser(id:number):ApiResponse<User>{
    const repo=new UserRepository();
    const users:User[]=repo.getAll();
    const user=users.find(user=>user.id === id);
    if(user){
        return {data:user};
    }
    return {error:"User not found"};
}