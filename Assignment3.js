//javascript basic assignment
//section1
//question1
console.log("9" > "100");//true because 9 is greater than 1
console.log(9 > "100");//false because 9 is not greater than 100
console.log("5" == 5 && "5" === 5);//false because in given condition one is true and other is false (in && t/f it takes false)
console.log(null == 0);//false because 0 is falsy value
console.log(undefined == null);//true both concludes same
//question2
//a=+b assigns positive b to a
//question3
let a = 5;
console.log(a == "5");//true because both are equal
//section2
//question1
console.log(0 && "hello");//0 because in && both condition should satisfy
console.log("world" || 0);//world because in ||atleast one condition is true it takes truthy value
console.log(null || undefined && "js");//undefined because it is undefined
console.log(" " && 55 && [] && "done");//done because all conditions are satisfied
//question2
console.log(true && false);//false because in && both conditions should satisfy
//section3
//question1
let x = 10;
x+=5;
x-=3;
x*=2;
console.log(x+=5);
console.log(x-=3);
console.log(x*=2);
//question3
let a1=4,b1="6",c1 = 2;
console.log(a1+b1*c1);//16
//question4
let a2=4,b2="6",c2=2;
console.log((a2+b2)*c2);//92
//question5
let p=4,q="6",r=2;
console.log(p++ + --r + q);//"56"