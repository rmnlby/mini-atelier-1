function formatPrice (price) {
    return `${price} €`;
}

let prix = formatPrice(20);



console.log("-----3------");

function getTotal(price, quantity = 1 ) {
    return price*quantity;
}

let x = getTotal(15);

console.log(x);

x = getTotal(30,3);

console.log(x);

console.log("----4----");

function isFreeShipping(total) {
    return total >= 50;
}

// if(isFreeShipping(50)){
//     console.log("0€");
// } else {
//     console.log("5€");
// }

console.log("-----5-----");

function getShippingCost(total){
    if(isFreeShipping(total)){
    return 0;
} else {
    return 5;
}
}

let whole = getShippingCost(x);
console.log(whole);

console.log("-----6-----");

console.log(`Total: ${formatPrice(x)} Livraison: ${formatPrice(getShippingCost(x))}`);

console.log("---Atelier 2---");
console.log("---Ex 1---");


