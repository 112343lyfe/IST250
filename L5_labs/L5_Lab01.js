/*

1. Write javascript code that prints any 3 continents (there are 7).

 */

// let continents = ["Asia", "Africa", "North America", "South America", "Antarctica", "Europe", "Australia"]

console.log("Asia", "Africa", "North America")

/*
2. Write javascript code that prints the four seasons on separate lines.
Use variables to store each season.
*/
function seasons(){
let spring = "Spring", summer = "Summer", fall = "Fall", winter = "Winter";
console.log(spring + "\n" + summer + "\n" + fall + "\n" + winter);
}

seasons()

/*
 3. Write javascript code that asks the user for their favorite class.  Print their favorite class.
*/

let favClass = prompt ("What is your favorite class?");

if (favClass === "") { // can't get the if statement to work with anything other than ""
   console.log("You did not enter a class.");
}
else {
   console.log(favClass + " is your favorite class!");
}

/*
4. Write javascript code that prompts the user for their first name and age.
Output the user's name and age on separate lines.


Example Output:
Your name is Bailey
Your age is 22
*/
let fName = prompt ("What is your first name?");
let age = prompt ("What is our age?")

if (fName === "" || age === "") {
   console.log("You did not answer both questions.");
/* Again, I could only get the if check to work with the "", 
but none of the other options like NaN or null */
}
else {
   console.log("Your name is " + fName + "\n" + "Your age is " + age);
}


/*
5. Write a program that prompts the user for two integers and then prints the sum,
difference, product, and average.
*/