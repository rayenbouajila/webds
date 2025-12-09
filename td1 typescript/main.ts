const user1:User={id:1,name:"Rayen",role:"student"}
const user2:User={id:1,name:"Mohamed",role:"teacher"}
var repo=new UserRepository();
repo.add(user1)
repo.add(user2)
const videocourse1=new VideoCourse("dev web",36)
const livecourse1=new LiveCourse("typescript",new Date(2025-11-28))
console.log(videocourse1.getDescription(),livecourse1.getDescription())
console.log(repo.getAll())