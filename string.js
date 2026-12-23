//string- collection of character are called string
//string is a primitive datatype in javascript
// hum string banate time arra ka use nahi krte pr iski madad se by using index index ke har charator ko print karva sakta  h
// data type aaya kyu-memory management ke ke liye dat type ko laya gya 
//primitive-- agr vo koi bhi copy baanay to vo real copy banata ha
//non primitive me jab bhi hum copy banaege to hamesha dta ka reference banega real photo nahi
//aur copy data me chsnge kre to real data me bhi change ho jaegi
//example glt hub me collaboration , canva ke templete ki sari 


let firstName="ritesh";
let lastname="das";
//template literals i() 
console.log(`${firstName}`);//template literal
console.log(firstName);
let strleng=firstName.length;
for(let i=0;i<strleng;i++){
    console.log(firstName.charAt(i));
}
let name=" Riya to   you ";
// console.log(name.toUpperCase());
// console.log(toString.Lowercase());
console.log(name.trim());
console.log(name.trimEnd());
