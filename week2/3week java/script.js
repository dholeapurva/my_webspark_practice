//task One
/*let text= "JavaScript is cool with JavaScript";
console.log("original string:",text);
console.log("Original Length:",text.length);
//trim the string
let trimmed = text.trim();
console.log(" Trimmed string:",trimmed);
console.log("Trimmed length",trimmed.length);
//convert to uppercase and lovercase
console.log("Uppercase:",trimmed.toUpperCase());
console.log("Lowercase:",trimmed.toLowerCase());
//print first and last character
console.log("First character:",trimmed.charAt[0]);
console.log("Last character:",trimmed.charAT[trimmed.length - 1]);
//Index of "js"
console.log("Index of js:",trimmed.indexOf("js"));
//first 10 characters
console.log("First 10 characters:",trimmed.slice(0,10));
//Replace "js"with "javascript"
let replaced = trimmed.replace("js","Javascript");
    console.log("Replaced string:",replaced);
//Concatenate
let finalStringt =replaced.concat("-Done");
console.log("Finalstring:",finalstring );

//task 2
//1. var- name
var myname ="APURVA DHOLE";
//2. let-age
let myage = 18;
//3. const- birthyear
const mybirthyear = 2007;
//print all
console.log("Name(var): " + myname);
console.log("Age(let): " + myage);
console.log("Birthyear(const): "+ mybirthyear);
//task 3
// 1. Declare variables
let myString = "Hello,Everyone!"; 
let myNumber = 18;                   
let myBoolean = true;                
let myNull = null;                   
let myUndefined = undefined;
//print all
console.log("String: " + myString,"|type:",typeof myString);
console.log("Number: " + myNumber,"|type:",typeof myNumber);
console.log("Boolean: " + myBoolean,"|type:",typeof myBoolean);
console.log("Null: " + myNull,"|type:",typeof myNull);
console.log("Undefined: " + myUndefined,"type:",typeof myUndefined);
//task4//
let numstr =Number("18");
console.log("Number:",numstr,"|type:",typeof numstr);
//99 to string//
let numstr2 = String(99);
console.log("String:",numstr2,"|type:",typeof numstr2);
//0 into boolean
let numbool = Boolean(0);
console.log("Boolean:",numbool,"|type:",typeof numbool);
//empty string into boolean//
let numbool2 = Boolean("");
console.log("Boolean:",numbool2,"|type:",typeof numbool2);
//task5
//1. let
let x =10;
console.log("x:",x);
console.log("x += 5:", x );
console.log("x -=3:", x);
console.log("x *= 2:", x);
console.log("x /=4:", x);
console.log("x %= 3:", x);
console.log("x++:", x);
console.log("--x:", x);

//task 6
//declare variables
let a = 5;
let b = "5";
let c = 0;
//print result
console.log("a==b", a==b);
console.log("a===b", a===b);
console.log("a!=b", a != b);
console.log("a!==b", a !== b);
console.log("a>3 && c:",a>3&&c);
console.log("a>3||c:",a>3||c);
console.log("!c:",!c);
//task 7
const score =73;
if(score>=90){
    console.log(" grade A");
    }else if(score>=80 )
        {console.log("grade B");
}else if (score>=70){
    console.log("grade C");
}else if (score>=60){
    console.log("grade D");
}else {
    console.log("grade F");
}
//task8
//for loop
for (let i = 1; i <= 5; i++) {
    console.log(i);}
    console.log("loop complete- for loop");
//while loop
let i = 1;
while (i <= 5) {
    console.log(i);i++;}
    console.log("loop complete- while loop");
    //Do....while loop
    let j = 1;
    do {console.log(j);j++;}
    while (j <= 5);

        //task9 even and odd
        /*for(let i = 1; i<=10 ; i++){
            if(i%2===0){
                console.log(i+"is even");}
                else{console.log(i +"is odd");}}
        console.log("loop complete");
    
    //task 10
    // Step 1: Declare variables
let name = "Apurva";
let items = 3;
let pricePerItem = 100;

console.log(`Hello ${name},
    You purchased ${items} items in your cart,
    price per item :Rs${pricePerItem}
    Total price :Rs${items*pricePerItem}`);
