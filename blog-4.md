# How do the four pillars of OOP help manage complexity in Typescript projects

## Introduction
Large scale projects become difficult to maintain because of growing code conplexity. OOP solves these problem by organizing code into reusable and manageable structures.

### Inheritance
Inheritancs allowa one class to acquire the properties and methods of another class. This helps reusing codes and reduces duplication.

### Code Example

```ts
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
}
```
In the above example `Student` class inherits the `name` and `age` property from `Person` class. This reduces duplicate code, improves reusablity and creates parent-child relationships

### Polymorphism
This allows different classes to use the same method name with different behaviors.

### Code Example

```ts
class Animal{
    sound():void{
        console.log("Some sound")
    }
}

class Dog extends Animal{
    sound():void{
        console.log("Bark")
    }
}
```
In the example code `Dog` class override the `sound()` method differently. This makes code flexible and easier to extend. Simplifies handling multiple object types.

### Abstraction
It hides unnecessary details and exposes only essential functionality.

### Code Example
```ts
abstract class Payment{
    abstract processPayment(amount:number):void;
}
class cardPayment extends Payment{
    processPayment(amount:number):void{
        console.log(`Payment of ${amount}`)
    }
}

```
In the example code the abstract class defines a contract, while subclass provide actual implementations.


### Encapsulation
It restricts direct access of object data using access modifiers like `private`, `protected` and `public`

### Code Example

```ts
class BankAccount{
    private balance:number=9;
    deposit(anount:number):void{
        if(amount > 0){
        this.balance+=amount;
        }
    }
    getBalance():number{
        return this.balance;
    }
}
```
Here, `balance` field cannot be changed directly from outside of the class. This protects sensitive data, improves security.

## Conclusion
The dours pillers of OOP help manage organizing code intu reusable, secure and flexible. Inheritance reduces duplication, Polymorphism enables flexibility, Abstraction hides unnecessary details, Encapsulation protects data. Using these pillars codes become more scalable.