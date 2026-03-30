
const id=12345;
let name="Rahul";
let city="sedam";
let mail="Rahul@gmial.com";
// //var in js is discarded as it has issue with scopes 
// console.table([id,name,city,mail,state]);

// //typeof  null is an object 
// console.log(typeof(state));

// let num="22aa";

// let vinum=Number(num);
// console.log(typeof vinum); 
// console.log(vinum);

//"33" =>33 "33ac" => nan

// let isLoggedIn=1;
// let booleanIsLoggedIn=Boolean(isLoggedIn);

// console.log(booleanIsLoggedIn);

//1 => true , ""=> false

// let sn=23;

// let snum=String(sn);
// console.log(typeof snum);
// console.log(snum);
//number can be converted to string also

// console.log("10">2);
// console.log(10+2);

// console.log(2=="2");
// console.log(2==="2");

// const myname="Rahul";
// const myscore=10;

// console.log(`hello my name is ${myname} annd my score is ${myscore}`);



// let date=new Date();
// console.log(date.toLocaleDateString());
//unshift will add to start in arrays.
//.unshift(9)
//shift() will remove from the start no parameter is needed
//splice will manipuate the original array and aslo includes the lasr index mentioned



// let marvel_heroes=["ironman","captian amreica","hulk","thor"];
// marvel_heroes=[...marvel_heroes,"superman","batman","flash"];

// console.log(marvel_heroes);

//symbol
// const mysym=Symbol("key1")
// //in order to use symbol as a key in objects define it in square bracket [] and also use same for accesing without the double quotes 


// //object literal
// const user={
//     name:"Rahul",
//     address:"Sedam",
//     "full_NAME":"Rahul hadpad",//imp
//     //cant access the above line using the . operator
//     mail:"R@gmial.com",
//     lastloginDays:["sunday","monday"],
//     [mysym]:"my key1"
// };




//  

//you can freeze the object using Object.freeze so no one can change the object later . doesnt gives error but values doesnt propogates the changes ahead

//function can be treated as variables in js 

// user.greeting=function(){
//     console.log("Hello user");
    
// }

// user.greeting2=function(){
//     console.log(`Hello js user ${this.name}`);
    
// }
// user.greeting();
// user.greeting2();



//object assigning

// const obj1={1:'a',2:'b'};
// const obj2={3:'c',4:'d'};

//const obj3={obj1,obj2};
//const obj3=Object.assign(obj1,obj2);

// const obj3={...obj1,...obj2}

// console.log(obj3);


// const users=[
//         {
//             id:1,
//             name:2
//         },
//         {
//             id:2,
//             name:"Ram"
//         }
// ]

// console.log(users);

// console.log(Object.keys(users));
// console.log(Object.values(users));
// //console.log(Object.arguments(users));
// console.log(Object.entries(users));

// console.log(users[1].name);


// const course={
//     coursename:"js in hindi",
//     price:999,
//     ins:"hitesh"
// }

// const {ins,price}=course; 
// console.log(course);
// console.log(ins);
// console.log(price);



// const navbar=({company})=>{
//     console.log(company);  
// }

// navbar({company:"hitesh"})

//to create a private scope for avoiding the global variables we use iif --> immedeately invoked functions

// (function() {
//     let secret = 123;
//     console.log(secret);
// })();
//console.log(secret); // ❌ Error — secret is private and also we specifically need to end the code with a semicolon for iife.

// const myArray = [
//     1,2,3,4,5,6,7,89,10
// ];



// const newrr=myArray.filter((item)=>{
//         return item>4;   
// })
// console.log(newrr);



// const books = [
//     { title: 'Book One',  genre: 'Fiction',      publish: 1981, edition: 2004 },
//     { title: 'Book Two',  genre: 'Non-Fiction',  publish: 1992, edition: 2008 },
//     { title: 'Book Three', genre: 'History',     publish: 1999, edition: 2007 },
//     { title: 'Book Four', genre: 'Non-Fiction',  publish: 1989, edition: 2010 },
//     { title: 'Book Five', genre: 'Science',      publish: 2009, edition: 2014 },
//     { title: 'Book Six',  genre: 'Fiction',      publish: 1987, edition: 2010 },
//     { title: 'Book Seven', genre: 'History',     publish: 1986, edition: 1996 },
//     { title: 'Book Eight', genre: 'Science',     publish: 2011, edition: 2016 }
// ];
 

// let hbook=[];

// hbook=books.filter((bk)=>{
//     return bk.genre=="History"
// });
// hbook.forEach((item,index)=>[
//     console.log(item.title)
// ]);


const nums=[1,2,3,4,5,6,7,8,9,10];

const newnums=nums.map((item)=>item+10)
.map((item)=>item*10)
.filter((item)=>item>170)
// if use { } tis scope then return statement is mustr if noe it will not return and items will be undefined 
console.log(newnums);
// What AJAX does (in simple words):

// AJAX allows your webpage to request data from the server WITHOUT reloading the whole page.

// This makes websites behave like modern apps:
// ✔ No page refresh
// ✔ Faster
// ✔ Smooth user experience
// ✔ Only part of the page updates


