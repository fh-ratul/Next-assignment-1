# Understanding `any`, `unknown` and `Type Narrowing` in Typescript

## Introduction
When working with unpredictable data, Typescript provides 'any' and 'unknown' special types. They can store any type of value but the behave differently in terms of safety.

### What is `any`?
The any type allows a variable holding any kind of value.

### Code Example
```ts
const value:any="Hi";

value=12;
value=false
value.toUpperCase();
```
In this example, Typescript allows the opertionof `toUppercase()` because it is declared as `any`. But the code will crash in runtime because `toUppercase()` is for `string` types. This is why `any` is called "type safety hole".

### What is `unknown`?
This type can also hold any type of value but it is much safer than `any`.
### Code Example

```ts
const value:unknown="Hello"
value.toUpperCase();
```
In this code Typescript gives error.Because it does not know the `value` is actually a string.

### What is type Narrowing?
It is the process to reduce the type into more specific type using different kinds of checks such as `typeOf` or conditional statements.
### Code Example

```ts
const printValue=(value:string|number)=>{
    if(typeof value === "string") console.log(value.toUpperCase())
    else console.log(value + 1);
}
```

## Conclusion
The `any` type disables type checking and can introduce runtime error, that is wjy it is called "type safety hole". `unknown` solves this problem. Type narrowing plays a big role in safety handling with multiple possiblr types. 