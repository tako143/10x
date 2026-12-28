// This program calculates the delivery price and the total order price.

// Delivery rules:
// 1. Delivery is free for members.
// 2. Delivery is free for orders of 50 GEL or more.
// 3. In other cases, delivery costs 3 GEL plus 0.5 GEL per kilometer.

// data
let orderAmount = 20;
let distance = 15;
let isMember = false;

// calculation
let deliveryPrice = 3 + distance * 0.5;

//decision
if (orderAmount >= 50 || isMember === true) {
    deliveryPrice = 0;

} else {
    deliveryPrice = 3 + distance * 0.5;
}


//result
console.log(`Delivery Price: ${deliveryPrice} GEL`);