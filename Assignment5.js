//loops
//for loop
for(let i=1;i<=10;i++)
{
    console.log(`5*${i}=${5*i}`)
}
//program to print even number
for(let i=2;i<=10;i++)
{
    if(i%2==0)
    {
        console.log(`${i}`)
    }
}
//prime numbers
for(let i=2;i<=10;i++)
{
    if(i%2==1)
    {
        console.log(`${i}`)
    }
}
//to print reverse numbers
for(let i=10;i>=1;i--)
{
     console.log(`${i}`)
}
//multiples of 5 between 1 to 100
for(let i=1;i<=100;i++)
{
    if(i%5==0)
    {
        console.log(`${i}`)
    }
}
//sum of all numbers between 1to100
let sum=0;
for(let i=1;i<=10;i++)
{
    sum=sum+i;
}
console.log(`sum=${sum}`)
//sum of multiples of 3 or 5 below
let sum_1=0;
for(let i=1;i<50;i++)
    {
        if(i%3==0|i%5==0)
        {
            sum_1=sum_1+i;
        }
    } 
    console.log(sum_1=`${sum_1}`)
    