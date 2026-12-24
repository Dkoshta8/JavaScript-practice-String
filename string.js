//string- collection of character are called string
//string is a primitive datatype in javascript
// hum string banate time arra ka use nahi krte pr iski madad se by using index index ke har charator ko print karva sakta  h
// data type aaya kyu-memory management ke ke liye dat type ko laya gya 
//primitive-- agr vo koi bhi copy baanay to vo real copy banata ha
//non primitive me jab bhi hum copy banaege to hamesha dta ka reference banega real photo nahi aur copy data me chsnge kre to real data me bhi change ho jaegi
//example glt hub me collaboration , canva ke templete ki sari 
//Strings are for storing text

//Strings are written with quotes

let firstName="ritesh";
let lastname="das";
//------------------------------------------------------------------------------
//Template Strings
//Templates were introduced with ES6 (JavaScript 2015).

//Templates are strings enclosed in backticks (`This is a template string`).

//Templates allow single and double quotes inside a string:

//Example
let text = `He's often called "Johnny"`;


//template literals i() 
console.log(`${firstName}`);//template literal
console.log(firstName);
//--------------------------------------------------------------------------------------------
//String Length
//To find the length of a string, use the built-in length property:

//Example
let text1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let length = text1.length;
//---------------------------------------------------------------------------------------------------

let strleng=firstName.length;
for(let i=0;i<strleng;i++){
    console.log(firstName.charAt(i));
}
//----------------------------------------------------------------------------------------------
let name=" Riya to   you ";
// console.log(name.toUpperCase());
// console.log(toString.Lowercase());
console.log(name.trim());
console.log(name.trimEnd());
//-----------------------------------------------------------------------------------------------
//Escape Characters
//Because strings must be written within quotes, JavaScript will misunderstand this string:

//let text3 = "We are the so-called "Vikings" from the north.";
//The string will be chopped to "We are the so-called ".

//To solve this problem, you can use a backslash escape character.

//The backslash escape character (\) turns special characters into string characters:
//Code	Result	  Description
// \'       '	       Single quote
// \"	      "	       Double quote
// \\        \	     Backslash

// \" inserts a double quote in a string:
let text4 = "We are the so-called \"Vikings\" from the north.";

// \' inserts a single quote in a string:
let text5= 'It\'s alright.';

// \\ inserts a backslash in a string:
let text6 = "The character \\ is called backslash.";
//------------------------------------------------------------------------------------------------
//Template Strings
//Templates were introduced with ES6 (JavaScript 2015).

//Templates are strings enclosed in backticks (`This is a template string`).

//Templates allow multiline strings:

//Example
let text7 =
`The quick
brown fox
jumps over
the lazy dog`;
//----------------------------------------------------------------------
//When using the == operator, x and y are equal:

let x = "John";
let y = new String("John");
//give the outpu true

//When using the === operator, x and y are not equal:

let x1 = "John"; //x1 as a string
let y1 = new String("John");// but y as an object
//give the output false

//(x == y) true or false?
let x2 = new String("John");  // x2 is an object
let y2 = new String("John");  // y2 is an object2
//JavaScript objects cannot be compared.

//(x === y) true or false?
let x3 = new String("John");  // x is an object
let y3 = new String("John");  // y is an object3
//Comparing two different JavaScript objects always returns false.


