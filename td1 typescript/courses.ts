abstract class course{
    title:string
    constructor(title:string){
        this.title=title
    }
    abstract getDescription():string;
}
class VideoCourse extends course{
    duration:number;
    constructor(title:string,duration:number){
        super(title)
        this.duration=duration;
    }
    getDescription(): string {
        return `titre:${this.title},durée:${this.duration}`
    }
}
class LiveCourse extends course{
    date: Date;
    constructor(title:string,date: Date){
        super(title)
        this.date=date;
    }
    getDescription(): string {
        return `titre:${this.title},date:${this.date}`
    }
}