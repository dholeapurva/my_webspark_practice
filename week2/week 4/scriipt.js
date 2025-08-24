let cities= ["Delhi","Mumbai","pune","Nagpur"];
console.log(cities[2]);
//task 2


//task 3
let items = ["Pen","Pencil"];
items.push("Eraser");
console.log(items);
//task4
let fruits=["apple","banana","mango"];
fruits.forEach(function(fruit){
    console.log(fruit.toUpperCase);
})
//task5
document.getElementById("msg").textContent="Updated text";
//task 6
let colors =["red","blue","green","red","yellow","red"];
let count =0;
colors.forEach(color =>{
    if(color=="red")count++;
})
//task 7
let words = document.querySelectorAll(".info");
words[0].style.color =" purple";
words[1].style.color =" red";
words[2].style.color =" blue";
//task 8
document.getElementById("myImg").src =" /apu.jpg";
//task9
let numbers =[40,50,60,70];
let newnumbers = numbers.map(num => num + 10);
console.log(newnumbers);
//task10
let number = [5,12,8,20,3];
number.filter(>10)
