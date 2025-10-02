
// 1. Write javascript code that prints any 3 continents (there are 7).

//let continents = ["Asia", "Africa", "North America", "South America", "Antarctica", "Europe", "Australia"]
console.log("Asia", "Africa", "North America")


// 2. Write javascript code that prints the four seasons on separate lines. Use variables to store each season.

function seasons() {
   let spring = "Spring", summer = "Summer", fall = "Fall", winter = "Winter";
   console.log(spring + "\n" + summer + "\n" + fall + "\n" + winter);
}

seasons()


// 3. Write javascript code that asks the user for their favorite class.  Print their favorite class.

let favClass = prompt("What is your favorite class?");
if (favClass) {
   console.log(favClass + " is your favorite class!");
}
else {
   console.log("You did not enter a class.");
}


// 4. Write javascript code that prompts the user for their first name and age. Output the user's name and age on separate lines.

let fName = prompt("What is your first name?");
let age = parseInt(prompt("What is our age?"))
if (fName && age) {
  console.log("Your name is " + fName + "\n" + "and your age is " + age); 
}
else {
   console.log("You did not answer both questions.");
}


// 5. Write a program that prompts the user for two integers and then prints the sum, difference, product, and average.

let x = parseInt(prompt("Enter any number"));
let y = parseInt(prompt("Enter another number"));
let s = x + y, d = x - y, p = x * y, a = s / 2;
console.log("The sum is " + s);
console.log("The difference is " + d);
console.log("The product is " + p);
console.log("The average is " + a);

// which is preferred?

let x = parseInt(prompt("Enter any number"));
let y = parseInt(prompt("Enter another number"));
console.log("The sum is " + (x + y));
console.log("The difference is " + (x - y));
console.log("The product is " + (x * y));
console.log("The average is " + ((x + y) / 2));

