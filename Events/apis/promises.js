// fetch('https://something.com').then().catch().finally()

// //promise is a object repsrenting evntual completing

// const promiseone=new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log("task completed");
//         resolve() //attached to then now if not .then will not be executed 
        
//     },1000)
// })

// promiseone.then(function()
// {
//     console.log("promise consumed");
    
// })

// const p3=new Promise(function(resolve,reject) {
//     setTimeout(function(){
//         let error =true;
//         if(error)
//         {
//              resolve({
//             user:"Rahul",
//             mail:"r@gmial.com"
//             })
//         }
//         else
//         {
//             reject('error:Something went wrong')
//         }
//         //object or something which are defined in resolve can be used in .then as parameters there 
//     },1000)
// })
// p3
// .then((user)=>{
//     //console.log(user);
//     return user.mail
// })
// .then((usermail)=>{
    
//     console.log(usermail);
// })
// .catch((err)=>{
//     console.log(err);
// })
// .finally(()=>{
//     console.log("it is either resolved or rejected");
    
// })


// const p5=new Promise(function(resolve,reject) {
//     setTimeout(function(){
//         let error =false;
//         if(!error)
//         {
//              resolve({
//             user:"RahulHadpad",
//             mail:"rahulhadpad@gmial.com"
//             })
//         }
//         else
//         {
//             reject('error:Something went wrong')
//         }
//         //object or something which are defined in resolve can be used in .then as parameters there 
//     },1000)
// })

// async function consumep5(){
//     try
//     {
//         const res=await p5;
//         console.log(res);
//     }
//     catch(err)
//     {
//         console.log(err);
        
//     }
// }

// consumep5();

// async function getAlluser() {
//     try{
//         const res=await fetch("https://randomuser.me/api/")
//         const data=await res.json()
//         console.log(data.results[0].email);
//     }
//     catch(err)
//     {
//         console.log(err,"something went wrong");
//     }
// }
// getAlluser();

fetch("https://randomuser.me/api/")
.then((res)=>{
    return res.json();
    //fetch promise does not reject http erros and they will be in resolve 
})
.then((data)=>{
    console.log(data.results[0].email);
    
})
.catch((err)=>{
    console.log(err);
})

console.log(this);


//js basically have prototypal bheaviour
//prototypal bheaviour in javascript
//a fallback object where JavaScript looks for properties if it doesn’t find them on the original object.
//Prototype in JavaScript is an object from which other objects inherit properties and methods, enabling code reuse and inheritance.

//In JavaScript, a prototype is an object that other objects can inherit properties and methods from.
//Uses of Prototype in JavaScript
//1. Memory Optimization
//2.Inheritance
//Adding features later 

//This will have current execution context..
// in window this == window object 
// but in node js enviorment ---> {} intially empty object 
