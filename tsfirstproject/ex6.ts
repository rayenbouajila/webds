class Person{
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }
    greet():string{
        return `hello my name is ${this.name} and I am ${this.age} years old`;
}
}
class Student extends Person{
    school:string;
    constructor(name:string,age:number,school:string){
        super(name,age);
        this.school=school;
    }
}
abstract class Shape{
    abstract area():number;
}
class Circle extends Shape{
    rayon:number;
    constructor(rayon:number){
        super();
        this.rayon=rayon;
    }
    area():number{
        return Math.PI*this.rayon**2;
    }  
}
class Rectange extends Shape{
    longueur:number;
    largeur:number;
    constructor(longuer :number,largeur:number){  
        super();
        this.longueur=longuer;
        this.largeur=largeur;
    }
    area():number{
        return this.longueur*this.largeur;
    }
}
interface Drivable {drive():void;}
class Car implements Drivable{
    drive():void{
        console.log("driving...");
    }
}