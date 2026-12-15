//console.log('hello');
//console.log(`I like pizza`);

//window.alert(`This is and alert!`);
//window.alert(`I like a pizza!`);


// this is a comment for single line

/* this
is a comment for multiple lines
*/

// document.getElementById('myh1').textContent = 'Hello';
// document.getElementById('myp').textContent = 'i like pizza';

//////////// Chapter 1 - Variable ///////////////////////////

// First declare then assign the value

// let x = 123;
// console.log(x);          

// let age=25;
// console.log(`my age is ${age}`);

// let fullname="Bro";
// console.log(typeof name); 

// let online=true;
// console.log(`Bro is online : ${online}`);
// console.log(typeof online)

// document.getElementById('p1').textContent = `your name is : ${fullname}`;
// document.getElementById('p2').textContent = `your age is : ${age}`;
// document.getElementById('p3').textContent = online;


////////////// Chapter 2 - Arithmatic ///////////////////////

// let student = 30;

// student = student + 1;
// student = student - 1;
// student = student * 1;
// student = student / 2;
// student = student ** 2;
//student = student % 4;

// student += 1;                    //augmented
// student -= 1;
// student *= 2;

// student++;          // increamental
// student--;          //decremental

// console.log(student);

/////////////////////// Chapter 3 - input ////////////////////////

// let username;
// username = window.prompt(`what's your user name ?`);
// console.log(`your username is ${username}`)

// let username;

// document.getElementById('button').onclick = function(){
//    username = document.getElementById('username').value;
//     console.log(username);
// }



/////////////////////// Chapter 4 - Type coversion ////////////////////////

// let username, variable;

// username = 'uallas';

// variable = String(username);
// variable = Number(username);
// variable = Boolean(username);

// console.log(username, typeof (variable))



/////////////////////// Chapter 5 - Constants ////////////////////////

// const PI = 3.14159;
// let radius;
// let circumference;


// document.getElementById('button').onclick = function(){
//     radius = document.getElementById(`radius`).value;
//     radius = Number(radius)
//     circumference = 2*PI*radius;
//     console.log(circumference)   

//     }


/////////////////////// Chapter 6 - Counter program ////////////////////////

// const decrease = document.getElementById('decrease');
// const increase = document.getElementById('increase');
// const reset = document.getElementById('reset');
// const countlabel = document.getElementById('countlabel');

// let count = 0;

// increase.onclick = function() {
//     count++;
//     countlabel.textContent = count;
// }

// decrease.onclick = function() {
//     count--;
//     countlabel.textContent = count;
// }


// reset.onclick = function() {
//     count = 0;
//     countlabel.textContent = count;
// }


/////////////////////// Chapter 7 - Math object ////////////////////////

// let x = 3;
// let y = 2;
// let z = 1;

// z= Math.round(x);
// z = Math.floor(x);
// z = Math.ceil(x);
// z = Math.trunc(x);
// z = Math.pow(x, y);
// z = Math.sqrt(x);
// z= Math.log(x);
// z= Math.sin(x);
// z= Math.cos(x);
// z = Math.tan(x);
// z = Math.abs(x);
// z = Math.sign(x);
// let max = Math.max(x, y, z);
// let min = Math.min(x, y, z);

// console.log(min);

/////////////////////// Chapter 8 - Random number generator ////////////////////////

// const Button = document.getElementById("Button");
// const myLabel = document.getElementById("myLabel");
// const min = 1;
// const max = 6;
// let randomNum;

// Button.onclick = function(){
// randomNum = Math.floor(Math.random() * max) + min;
// myLabel.textContent = randomNum;
// }

/////////////////////// Chapter 9 - IF-else statements ////////////////////////

// let age = 5;

// if(age>=18) {
//     console.log(`you can enter the site`)
// }
// else if (age<0) {
//     console.log(`Your age cant be below 0`)
// }
// else {
//     console.log(`You arent allowed`)
// }

/////////////////////// Chapter 10 - Checkbox ////////////////////////

// const visa = document.getElementById('visa');
// const mastercard = document.getElementById('mastercard');
// const paypal = document.getElementById('paypal');
// const mysubmit = document.getElementById('mysubmit');
// const subresult = document.getElementById('subresult');
// const paymentresults = document.getElementById('paymentresults');

// mysubmit.onclick = function(){

//     if(myCheckBox.checked) {
//         subResult.textContent = 'You are subscribed!';
//     }
//     else{
//         subResult.textContent = 'You are NOT subscribed!';
//     }
//     if(visaBtn.checked){
//         paymentResult.textContent = 'You are paying with Visa';
//     }
//     else if(masterCardBtn.checked) {
//     paymentResult.textContent = 'You are paying with MasterCard';
//     }
//     else if(payPalBtn.checked) {
//         paymentResult.textContent = 'You are paying with PayPal';
//     }
//     else {
//         paymentResult.textContent = 'You must select a payment type';
//     }
// }

/////////////////////////////////// Chapter 11 - Ternery operator ///////////////////////////////////////

// let age = 2;
// let message = age >= 18 ? 'you are adult' : 'You are minor';
// console.log(message)

////////////////////////////////// Chapter 12 - Switch ////////////////////////////////////////////

// let day = 5;

// switch(day) {
//     case 1:
//         console.log('It is monday');
//         break;
//     case 2:
//         console.log('It is Tuesday');+
//         break;
//     case 3:
//         console.log('It is Wednesday');
//         break;
//     case 4:
//         console.log('It is Thursday');
//         break;
//     case 5:
//         console.log('It is Friday');
//         break;
//     case 6:
//         console.log('It is Saturday');
//         break;
//     case 7:
//         console.log('It is Sunday');
//         break;
//     default:
//         console.log(`It is not a day`)
//     }

// let testScore = 90;
// let letterGrade

//     switch(true){
//         case testScore >= 90:
//             letterGrade = "A";
//             break;
//     case testScore >= 80:
//             letterGrade = "B";
//             break;
//     case testScore >= 70:
//             letterGrade = "C";
//             break
//     case testScore >= 60:
//             letterGrade = "D";
//             break;
//     default:
//         letterGrade = "F";
//     }

// console.log(letterGrade)


///////////////////////////////////// Chapter 13 - String methods ////////////////////////////////////

// let userName = "     BroCode";
// console.log(userName.charAt(0));
// console.log(userName.indexOf(`o`));
// console.log(userName.length);            
// console.log(userName.trim());         // to remove extra spaces
// console.log(userName.startswith(' '));
// console.log(userName.endsWith(' '));

// replaceAll('-', '/')
// padStart(15, 0)

/////////////////////////////////////// Chapter  14 - String slicing /////////////////////////////////

// const Name = 'uallas reddy'
// let fname = Name.slice(0,7)
// console.log(fname)
// document.getElementById('test').textContent = fname ;

// const firstname = Name.slice(0,Name.indexOf(' '));
// const lastname = Name.slice(Name.indexOf(' '));

// console.log(firstname);
// console.log(lastname);

///////////////////////////////////////// Chapter 15 - method chaining ////////////////////////////////////

// ----------- No method of chaining --------- //

// let username = window.prompt("Enter your username: ");

// username = username.trim();
// let letter = username.charAt(0);
// letter = letter.toUpperCase();

// let extraChars = username. slice(1);
// extraChars = extraChars. toLowerCase();
// username = letter + extraChars;

// console. log(username);


// --------- Method Chaining -----//

// username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();

// console.log(username);


//////////////////////////////// Chapter 16 : Logical operator /////////////////////////////

const temp = 30;

if(temp >0 && temp <=30)  {
    console.log(`The weather is GOOD`);
} 
else { 
    console.log('The weather is BAD');
}


//////////////////////////////// Chapter 17 : Strict equality /////////////////////////////

// const PI = "3.14";

// if(PI !== "3.14"){
//     console.log("That is NOT Pi");
// }
// else{
//     console.log("That is Pi");
// }

