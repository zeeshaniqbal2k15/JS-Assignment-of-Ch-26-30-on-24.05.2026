// 1. Write a program that takes a positive integer from user & display the following in your browser. a. number 
// b. round off value of the number 
// c. floor value of the number 
// d. ceil value of the number.

// var userInput= +prompt("Plz Enter Positive Intiger Number")
// document.write("Positive Intiger Number : "+userInput+"<br/>")
// document.write("Round off number : "+Math.round(userInput)+"<br/>") //44 (5 or greater round up)
// document.write("Floor number : "+Math.floor(userInput)+"<br/>")
// document.write("Ceil number : "+Math.ceil(userInput)+"<br/>")


// 2. Write a program that takes a negative floating point number from user & display the following in your browser. a. number b. round off value of the number c. floor value of the number d. ceil value of the number.

// var userInput= +prompt("Plz Enter Negative Floating Point Number")
// document.write("Negative Floating Point Number : "+userInput+"<br/>")
// document.write("Round off number : "+Math.round(userInput)+"<br/>") //44 (5 or greater round up)
// document.write("Floor number : "+Math.floor(userInput)+"<br/>")
// document.write("Ceil number : "+Math.ceil(userInput)+"<br/>")


// 3. Write a program that displays the absolute value of a number. E.g. absolute value of -4 is 4 & absolute value of 5 is 5.

// var num= +prompt("Plz type any positive or negative absolute number")
// document.write("The absolute value of "+num+" is "+Math.abs(num))


// 4. Write a program that simulates a dice using random() method of JS Math class. Display the value of dice in your browser.

// var diceValue = Math.floor(Math.random() * 6) + 1;
// document.write("Random dice value is : "+diceValue)


// 5. Write a program that simulates a coin toss using random() method of JS Math class. Display the value of coin in your browser.

// var diceValue = Math.floor(Math.random() * 2) + 1;
// var a = diceValue
// if(a == 1){
//     document.write("Random coin value is : Head")
// }
// else if(a == 2){
//     document.write("Random coin value is : Tail")
// }


// 6. Write a program that shows a random number between 1 and 100 in your browser.

var diceValue = Math.floor(Math.random() * 100)
document.write("Random number between 1 to 100 is : "+diceValue)