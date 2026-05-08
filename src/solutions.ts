//Problem:1
const filterEvenNumbers=(nums:number[]):number[]=>{
    return nums.filter(n=> n % 2===0)
}


//Problem:2
const reverseString=(input:string):string=>{
    let reversedString= input.split("").reverse().join("");
    return reversedString;
}


//Problem:3
const checkType=(input:string|number):string=>{
    if(typeof(input) === "string") return "String"
    else return "Number"
}


//Problem:4
const getProperty=<T>(object:T,key:keyof T)=>{
    return object[key];
}

//Problem:5
interface Book{
    title:string;
    author:string;
    publishedYear:number

}
const toggleReadStatus=(book:Book)=>{
    return{
        ...book,
        isRead:true,
    }
}
const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
const user = { id: 1, name: "John Doe", age: 21 };


//problem:6
class Person{
    name:string;
    age:number;
    constructor(name:string, age:number){
        this.name=name;
        this.age=age;
    }
}
class Student extends Person{
    grade:string;
    constructor(name:string, age:number, grade:string){
        super(name,age);
        this.grade=grade;
    }
    getDetails=():string=>{
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}
const student = new Student("Alice", 20, "A");


//Problem:7
const getIntersection=(arr1:number[], arr2:number[]):number[]=>{
    return arr1.filter(num=>arr2.includes(num))
}
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log(reverseString("typescript"))
console.log(checkType("Hello"))
console.log(checkType(42))
console.log(getProperty(user, "name"));
console.log(toggleReadStatus(myBook));
console.log(student.getDetails());
console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]))


