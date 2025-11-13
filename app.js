

// ex1
const foods = [];  

console.log('Exercise 1 result:', foods);

//ex2

foods.push("pizza","cheesebutger")
console.log('Exercise 2 result:', foods);

//ex3

foods.unshift('taco')
console.log('Exercise 3 result:', foods);

// ex 4 
const favFood =foods[1]

console.log('Exercise 4 result:', favFood);

//ex 5 

// the array is ("taco","pizza","cheeseburger")

foods.splice(2,0,"tofo") //you have to declare the delet counter even if you dont want to delet nothing 
console.log('Exercise 5 result:', foods);

//ex 6

// the array is ("taco","pizza","tofo","cheeseburger")
foods.splice(1,1,"sushi","cupcake")

console.log('Exercise 6 result:', foods);

//ex7 
// the array is ['taco', 'sushi', 'cupcake', 'tofo', 'cheesebutger']
const yummy =foods.slice(1,3)
console.log('Exercise 7 result:', yummy);

//ex8 

const soyIdx=foods.indexOf('tofo')
console.log('Exercise 8 result:', soyIdx);

//ex 9

// the array is ['taco', 'sushi', 'cupcake', 'tofo', 'cheesebutger']

let allFoods =foods.join(" -> ")
console.log('Exercise 9 result:', allFoods);

//ex10 

const hasSoup= foods.includes('soup')
console.log('Exercise 10 result:', hasSoup);

//ex11
const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
const odds=[]
for(let i=0;i<nums.length;i++){
    if(nums[i] %2 ==1){
       odds.push(nums[i])
    }

}
console.log('Exercise 11 result:', odds);

//ex 12
const fizz=[]
const buzz=[]
const fizzbuzz=[]
for(let i=0;i<nums.length;i++){

    if(nums[i]%3==0&& nums[i]%5==0){
        fizzbuzz.push(nums[i])
    }
    else if (nums[i]%3==0){
        fizz.push(nums[i])

    }
    else{
        buzz.push(nums[i])
    }

}
console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);


//ex 13
const numArrays = [
	[100, 5, 23],
	[15, 21, 72, 9],
	[45, 66],
	[7, 81, 90]
]
let numList= numArrays
console.log('Exercise 13 result:', numList);

//ex 14
let num = numList[2][1]

console.log('Exercise 14 result:', num);


// ex 15
total=0
for (let i = 0; i < numArrays.length; i++) {
  for (let j = 0; j < numArrays[i].length; j++) {
    
    (total+=numArrays[i][j]); // Accesses each individual element
      
  }
}
console.log('Exercise 15 result:\n', total);







