// bill.js - split the bill between friends
const billText = "67";
const friends = 4;
const wallet = 100;

//convert billText to a number
const bill = Number(billText);

//calculate the remainder when bill is divided by friends
const remainder = bill % friends;

//calculate the share for each friend
const share = (bill - remainder) / friends;

//check if the number of friends is even
isEven = friends % 2 === 0;

//check if the wallet has enough money to pay the share and if the bill is greater than 0
const canPay = wallet >= share && bill > 0;

const invalidNumber = Number("ten"); //NaN not a valid numeric representation

console.log("Total bill:", bill);
console.log("Wallet amount:", wallet);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Remaining amount:", remainder);
console.log("Is friends count even?", isEven);
console.log("Can pay?", canPay);
console.log('Number("ten"):', invalidNumber);

